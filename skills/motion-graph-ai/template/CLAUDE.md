# __BRAND__ content factory

Remotion project (made from the motion-graph-ai skill) that turns briefs into 9:16 videos for IG Reels, TikTok and
YouTube Shorts. The owner approves each gate; reply in their language, show results, keep jargon out.

## Where things live
- `src/brand/theme.ts` — brand tokens (roles: primary = us, warm = them/emotion, focus = one highlight per frame).
- `src/content/` — one data entry per video; `src/content/index.ts` registers it (composition id = key).
- `src/formats/` — video formats (`TypeList.tsx` = "N tipe X"). `src/illu/` — 2D kit (character, wipe, type).
- `docs/brand.md`, `docs/content-system.md` (formats + topic bank), `docs/content-calendar.md`, `docs/scorecard.md`.
- `render-queue.txt` — push it to render on GitHub; results on branch `renders`, folder `latest/`.
- Skill references (workflow, copy rules, TTS, motion numbers, growth playbook): the motion-graph-ai skill's `reference/`.

## Workflow (never skip a gate)
1. Concept → wait for approval. 2. VO from the owner → data + `scripts/vo-align.py` → typecheck + one montage of
small stills. 3. Queue `storyboard <id>` → send → wait. 4. Queue `render <id>` → send mp4. 5. Post only when the
owner says so; cover frame checked; YouTube made-for-kids asked.
When the owner says **"video selanjutnya"**: pull fresh data and comments, take the next calendar slot, send a concept.

## Rules
- Never invent results/stats; use the owner's real data or `[hasil asli]`.
- Max 8 words per screen, one highlighted word, no em dash, no ALL-CAPS sentences, centred text, subtitles at the bottom.
- 1.5–2.5 s per shot, cube wipe / match cut, never crossfade; characters change pose.
- "Render" = queue on GitHub. Keep the `# run <timestamp>` line in `render-queue.txt` changing so the workflow triggers.
