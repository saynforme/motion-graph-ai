---
name: motion-graph-ai
description: >-
  Build a short-form motion-graphics content factory (9:16 Reels / TikTok / YouTube Shorts) for any niche:
  scaffold a Remotion project with a brand kit, a 2D flat illustration kit (poseable character, cube wipe,
  kinetic type), a VO pipeline (TTS script -> per-sentence alignment), GitHub Actions rendering and storyboards,
  plus the format catalog, hook/copy rules, approval gates and growth playbook proven on a real account.
  Use when the user wants to start content for a new niche or brand ("bikin konten motion graph buat niche X",
  "setup content factory", "video tipe-tipe", "storyboard", "render di GitHub"), or says "video selanjutnya"
  inside a project made from this kit.
---

# motion-graph-ai

A kit for running an illustrated short-form channel with Claude as producer: concept → VO → storyboard →
render → post, with the owner approving each gate. Everything here was tested on a live account (gaming niche,
Nov–Dec 2026); the data lessons are in `reference/growth-playbook.md`.

## When starting a new niche
1. **Intake (ask once, in one message):** niche + audience, platforms, language and tone, brand name/handle,
   3–5 brand colours (or "pick for me"), logo file (optional), TTS voice (default: Google AI Studio, voice
   Sadaltager or similar), who records/generates the VO, where renders run (GitHub repo name).
2. **Scaffold:** `bash <skill-dir>/scripts/new-project.sh <target-dir> "<Brand Name>" "@handle"`
   → copies `template/`, sets the brand name, installs nothing (run `npm install` after).
3. **Brand:** edit `src/brand/theme.ts` (roles, not colours: primary = "us", warm = "them"/emotion,
   focus = one highlight per frame). Logo → `public/brand/logo.png` and `HAS_LOGO = true` in `src/brand/ui.tsx`.
   Fill `docs/brand.md`. Rules for choosing the palette: `reference/motion-fundamentals.md` §A.
4. **Formats & style:** pick 3–5 from `reference/formats.md` for the niche and one base style (+ one accent
   style) from `reference/style-library.md`; write the topic bank in
   `docs/content-system.md` (template provided).
5. **GitHub:** push the project; the workflow in `.github/workflows/render.yml` renders from `render-queue.txt`
   and publishes results to branch `renders` (`latest/`).

## Making a video (gates: never skip one)
Read `reference/workflow.md` for the full protocol. Short version:
1. **Concept → wait for approval.** Job (reach / share / save / follow), hook, duration, scene table (seconds,
   on-screen text, what happens), VO script ready to paste into TTS, caption, first comment, cover frame.
2. **VO** from the owner (TTS rules: `reference/vo-tts.md`). Sending the VO = concept approved.
3. **Data + timing:** add the video to `src/content/` (format data), align the VO:
   `python3 scripts/vo-align.py <id> public/vo/raw/<id>.wav <beats.json>` (beats from
   `npx tsx scripts/beats-json.ts <id>`), or queue `vo <id> <path>` on GitHub.
4. **Check locally, cheaply:** `npx tsc --noEmit`, then 4–8 stills at `--scale 0.25` in one montage. Fix overlaps
   (text vs characters, objects cut by the frame) before queuing anything.
5. **Storyboard → wait for approval:** queue `storyboard <id>`, send the sheet from branch `renders`.
6. **Render** after approval: queue `render <id>`, read `SUMMARY.md`, send the mp4.
7. **Post only when the owner says so.** Caption confirmed, cover frame checked (characters + text, never empty),
   AI label only if the owner asks, YouTube "made for kids" always asked, never assumed.

## Hard rules
- **Never invent data.** Results, scores, stats and "I tested it" stories use the owner's real numbers and
  screenshots only. If data is missing, write `[hasil asli]` and ask. Never edit a screenshot to fake a result.
- **Copy:** max 8 words per screen, one highlighted word, no em dash, no ALL-CAPS sentences, no stiff/AI phrasing,
  first screen = feeling/situation (no jargon). Details: `reference/copy-and-hooks.md`.
- **Layout:** text centred with equal side margins; subtitles at the bottom (bottom edge y≈1440 on 1080×1920);
  safe zone: nothing important above y 250, below y 1440, or in the right 150 px.
- **Motion:** 1.5–2.5 s per shot, cube wipe / match cut / colour-block wipe, never crossfade; characters change
  pose 2–3× per shot. Numbers: `reference/motion-fundamentals.md`.
- **Rendering** runs on GitHub Actions ("render" = queue it), not locally, unless the owner asks.
- **Token thrift:** send storyboards without viewing them unless checking a new template; one montage of small
  stills beats many single frames.
- **Copyright:** reference styles, never copy characters, logos, footage or another channel's scripts.

## What's in the kit
| Path | What |
|---|---|
| `template/src/brand/` | theme tokens, font loader, `Highlighted`, `Logo` |
| `template/src/illu/` | `motion.ts` (spring/ease/squash numbers), `Character.tsx` (poseable flat character: play/stand/rest/walk/point, outfits, shades, crown), `CubeWipe.tsx`, `kit.tsx` (Bg, BigType, Pill, Subtitle, EndCard) |
| `template/src/formats/TypeList.tsx` | "N tipe X" format: hook → title card → gag → punchline → end card, VO-timed |
| `template/scripts/` | `vo-align.py`, `beats-json.ts`, `ci.mjs`, `storyboard.mjs`, `make-sfx.py` |
| `template/.github/workflows/render.yml` | GitHub render pipeline → branch `renders` |
| `template/docs/` | brand, content-system, calendar, scorecard templates + project `CLAUDE.md` |
| `reference/` | workflow, formats, copy & hooks, VO/TTS, motion fundamentals, style library (14 styles + palettes + recipes), growth playbook |

New format? Copy `TypeList.tsx` as a starting point, keep the same props pattern (`timing` filled by
`calculateMetadata` from the VO file) so the VO and storyboard tooling keeps working.
