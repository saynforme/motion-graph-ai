# Workflow (approval gates)

The owner is usually a marketer, not a coder: reply in their language and tone, show results, keep jargon out.

## "video selanjutnya" protocol
1. Pull fresh data first when a posting tool is connected (per-post views, watch time, saves, shares, comments,
   follows). Read the comments: viewers often write the next topic for you.
2. Take the next slot in `docs/content-calendar.md` (status `belum`) or, if data says so, the winning format.
3. Send the concept (gate 1). Stop.

## Gate 1: concept
Include: job (reach / share / save / follow / comment), hook mechanism, duration, VO yes/no, a scene table
(time, on-screen text, what happens), VO script ready to paste into TTS (`vo-tts.md`), caption, first comment,
cover frame idea. For a new format, add one style frame (still) before building it fully.
Owner revisions to the script are common and usually better (they know the pain points): adopt them.

## Gate 2: VO and build
- VO file → `public/vo/raw/<id>.wav`. Align: `scripts/vo-align.py` (per sentence, snaps to pauses).
  Low-match warnings (<0.7) usually mean the ASR misspelled a word; verify boundaries with a quick transcript.
- Put on-screen "then" lines on their spoken words (`thenVo`), not mid-section.
- Local check: typecheck + one montage of 4–8 small stills. Fix: text covering characters, objects cut by the
  frame, empty-looking frames, two highlights on one screen.

## Gate 3: storyboard
Queue `storyboard <id>` (keep the `# run <timestamp>` line changing so the workflow triggers), send the sheet.
Stop for approval. Only fix what the owner points out.

## Gate 4: render
Queue `render <id>`, read `latest/SUMMARY.md`, send the mp4. Update the calendar status.

## Gate 5: post (only on the owner's word)
- Caption confirmed; first comment (seeds the comment section); cover frame checked.
- AI label only when the owner asks. YouTube: title, category, made-for-kids answer from the owner.
- Log the post in `docs/scorecard.md`; review after 48 h.
