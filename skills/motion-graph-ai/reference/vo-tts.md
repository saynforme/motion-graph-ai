# VO with TTS (Google AI Studio / Gemini TTS)

## Style instructions (paste into the style box; adapt persona to the niche)
```
Kamu narator laki-laki Indonesia umur 20-an, [pemain/pecinta NICHE] yang lagi cerita ke temen. Bahasa Jakarta santai pakai "gua" dan "lu".
Nada: ngobrol, jujur, sedikit ngetawain diri sendiri. Bukan penyiar, bukan iklan, bukan motivator.
Tempo: sedang cenderung cepat. Tekan kata kunci, jangan semua kata sama keras.
Jeda: berhenti sekitar satu detik setiap ganti baris. Jangan sambung kalimat antar baris.
Istilah Inggris dibaca santai ala orang Indonesia, bukan logat bule.
Jangan baca tanda kurung atau catatan apa pun.
```

## Script format
- First paragraph = emotion arc per line ("baris 1 panik, baris 2 malu ngaku, ...").
- Then one line per screen, blank line between lines. The pause between lines is what the aligner snaps to.
- **No brackets** in the script (they cause odd breaths). No "...". Spell numbers and abbreviations as words
  ("delapan puluh", "satu dua").
- Pick the take with clear pauses between lines; takes that run lines together break the timing.

## Alignment
`python3 scripts/vo-align.py <id> public/vo/raw/<id>.wav <beats.json>` → `public/vo/<id>.wav` (normalised)
and `public/vo/<id>.timing.json` (`beats[].start`, `spokenStart/End`, `thenAt`). Uses faster-whisper `small`,
temperature 0, global text alignment, then snaps each boundary to the longest nearby pause.
