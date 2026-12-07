"""Word-level VO alignment with faster-whisper (runs in GitHub Actions, where the model can download).

Usage: python3 scripts/vo-align.py <story-id> <raw-audio> <beats.json>
  beats.json: [{"vo": "...", "then_vo": "..."|null}, ...] in beat order (written by scripts/ci.mjs)
Writes public/vo/<id>.wav (loudness-normalized) and public/vo/<id>.timing.json:
  {audio, end, words:[{w,start,end}], beats:[{start, spokenStart, spokenEnd, thenAt?}]}
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEAD = 0.12  # visual lands slightly before the voice


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


def tokens(text):
    return [t for t in (norm(x) for x in text.split()) if t]


def find(seq, words, start_idx):
    """Index in words where token sequence `seq` starts (monotonic, fuzzy). Returns (idx, score)."""
    best, best_i = 0.0, None
    n = min(len(seq), 4)
    head = " ".join(seq[:n])
    for i in range(start_idx, len(words)):
        cand = " ".join(w["n"] for w in words[i : i + n])
        score = difflib.SequenceMatcher(None, head, cand).ratio()
        if score > best:
            best, best_i = score, i
        if score > 0.92:
            break
    return best_i, best


def main():
    story_id, raw, beats_file = sys.argv[1], sys.argv[2], sys.argv[3]
    beats = json.loads(Path(beats_file).read_text())
    out_dir = ROOT / "public" / "vo"
    out_dir.mkdir(parents=True, exist_ok=True)
    wav = out_dir / f"{story_id}.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-ac", "1", "-ar", "44100",
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", str(wav)], check=True)
    duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                              "-of", "csv=p=0", str(wav)]).decode())

    from faster_whisper import WhisperModel
    model = WhisperModel("small", device="cpu", compute_type="int8")

    import numpy as np
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(wav), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
    segs, _ = model.transcribe(audio, language="id", word_timestamps=True, vad_filter=False,
                               temperature=0.0, beam_size=5, condition_on_previous_text=False)
    words = [{"w": w.word.strip(), "n": norm(w.word), "start": w.start, "end": w.end}
             for s in segs for w in (s.words or []) if norm(w.word)]
    if not words:
        sys.exit("Whisper tidak menemukan kata di audio.")

    # Align the whole script to the whole transcript at once (robust: one bad match can't derail the rest).
    script = [(bi, t) for bi, b in enumerate(beats) for t in tokens(b["vo"])]
    sm = difflib.SequenceMatcher(None, [t for _, t in script], [w["n"] for w in words], autojunk=False)
    mapped = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            mapped[blk.a + k] = blk.b + k
    report, starts = [], []
    pos = 0
    for bi, b in enumerate(beats):
        idxs = list(range(pos, pos + len(tokens(b["vo"]))))
        pos += len(idxs)
        hits = [(k - idxs[0], mapped[k]) for k in idxs if k in mapped]
        score = len(hits) / max(1, len(idxs))
        if not hits:
            sys.exit(f"Beat {bi+1}: kalimat VO tidak ketemu di audio. Transkrip: {' '.join(w['w'] for w in words)}")
        off, widx = hits[0]
        # first matched word may not be the first word of the line: step back `off` words if possible
        widx = max(0, widx - off)
        starts.append((widx, score))
        report.append(f"{bi+1:>2}. {words[widx]['start']:6.2f}s  match {score:.2f}  {b['vo'][:60]}")
    if any(starts[k][0] < starts[k - 1][0] for k in range(1, len(starts))):
        sys.exit("Urutan kalimat VO tidak konsisten dengan audio. Cek apakah VO dibaca sesuai urutan beat.")

    # Whisper finds WHICH words start a beat; its timestamps can drift ~1 s at the start of a phrase.
    # Snap each start to the real speech onset (end of the nearest preceding pause) from silencedetect.
    sd = subprocess.run(["ffmpeg", "-i", str(wav), "-af", "silencedetect=noise=-32dB:d=0.2", "-f", "null", "-"],
                        capture_output=True, text=True).stderr
    pauses = list(zip([float(m) for m in re.findall(r"silence_start: ([\d.]+)", sd)],
                      [float(m) for m in re.findall(r"silence_end: ([\d.]+)", sd)]))

    def snap(t, after):
        """Speech onset for a beat: among pauses ending near t, take the earliest of the longest ones.
        Pauses between sentences are longer than breaths inside a sentence."""
        cands = [(b - a, b) for a, b in pauses if t - 1.0 <= b <= t + 1.5 and b > after]
        if not cands:
            return t
        longest = max(d for d, _ in cands)
        return min(b for d, b in cands if d >= 0.8 * longest)

    out_beats = []
    prev_spoken = -1.0
    for i, (idx, score) in enumerate(starts):
        spoken_start = words[idx]["start"] if i == 0 else snap(words[idx]["start"], prev_spoken + 0.3)
        if spoken_start != words[idx]["start"]:
            report[i] += f"   (snap {words[idx]['start']:.2f} -> {spoken_start:.2f})"
        prev_spoken = spoken_start
        nxt = starts[i + 1][0] if i + 1 < len(starts) else len(words)
        spoken_end = words[nxt - 1]["end"] if nxt - 1 >= idx else spoken_start + 0.5
        start = 0.0 if i == 0 else max(out_beats[-1]["spokenEnd"], spoken_start - LEAD)
        beat = {"start": round(start, 3), "spokenStart": round(spoken_start, 3), "spokenEnd": round(spoken_end, 3), "match": round(score, 2)}
        then_vo = beats[i].get("then_vo")
        if then_vo:
            t_idx, t_score = find(tokens(then_vo), words[idx:nxt], 0)
            if t_idx is not None:
                beat["thenAt"] = round(snap(words[idx + t_idx]["start"], spoken_start + 0.3) - start, 3)
                report.append(f"    then @{beat['thenAt']:.2f}s (match {t_score:.2f})  {then_vo}")
        out_beats.append(beat)

    timing = {"audio": f"vo/{story_id}.wav", "end": duration, "aligner": "faster-whisper-small",
              "words": [{k: w[k] for k in ("w", "start", "end")} for w in words], "beats": out_beats}
    (out_dir / f"{story_id}.timing.json").write_text(json.dumps(timing, indent=2))
    print("\n".join(report))
    low = [i + 1 for i, (_, sc) in enumerate(starts) if sc < 0.6]
    if low:
        print(f"PERINGATAN: kecocokan rendah di beat {low}, cek manual.")


if __name__ == "__main__":
    main()
