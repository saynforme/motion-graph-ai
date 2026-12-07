# motion-graph-ai

A Claude Code skill for running a short-form motion-graphics channel (Instagram Reels, TikTok, YouTube Shorts) in
any niche, with Claude as producer and the owner approving each step.

Built from a live account (gaming niche, Nov–Dec 2026): the 2D flat style, the "N tipe X" format and the comment
loop in this kit took the account from ±1.300 to 3.500 views per video and doubled its interactions.

## Contoh hasil
<img src="examples/contoh-tipe/preview.gif" width="220" alt="Contoh video format N tipe X"> <img src="examples/style-board/style-board.png" width="420" alt="Style board">

Video contoh dari template, style board, dan contoh video 3D: [`examples/`](examples/README.md).

## What you get
- **Template project** (Remotion + TypeScript): brand tokens, a poseable flat character, cube wipe, kinetic type,
  subtitles and end card, a ready "N tipe X" format driven by a data file, synthesized SFX.
- **VO pipeline:** TTS script rules + `vo-align.py` (faster-whisper) that times every screen to the voice.
- **Rendering on GitHub Actions:** edit `render-queue.txt`, push, get the mp4 + storyboard on branch `renders`.
- **Playbook:** approval gates, format catalog with real results, hook and copy rules, motion numbers, growth and
  risk playbook.

## Install
Claude Code plugin:
```
/plugin marketplace add <github-owner>/motion-graph-ai
/plugin install motion-graph-ai
```
Or copy the skill folder:
```
git clone https://github.com/<github-owner>/motion-graph-ai.git
cp -r motion-graph-ai/skills/motion-graph-ai ~/.claude/skills/
```

## Start a new niche
Tell Claude: "bikin content factory motion graph buat niche <X>". The skill asks the intake questions, then runs:
```
bash ~/.claude/skills/motion-graph-ai/scripts/new-project.sh my-niche "Brand Name" "@handle"
cd my-niche && npm install && npx tsc --noEmit
npx remotion studio
```
Edit `src/brand/theme.ts`, add your logo to `public/brand/logo.png`, push to a GitHub repo, and say
"video selanjutnya".

## Requirements
Node 22, Python 3.11 with `faster-whisper` (for VO alignment), ffmpeg, ImageMagick (storyboards). The GitHub
workflow installs all of these itself.

## Bundled: 3D engineering video skills
Three more skills ship in this plugin, vendored from
[davidalfasunarna/3d-engineering-video-claude-skills](https://github.com/davidalfasunarna/3d-engineering-video-claude-skills)
(GPL-3.0-or-later, unchanged):

| Skill | What |
|---|---|
| `3d-engineering-video` | 9:16 3D cutaway explainer (Blender code, AI VO, word-by-word captions) from a script, topic or reference video |
| `reference-short-teardown` | measures a reference short: pace, captions, camera, beats, audio |
| `higgsfield-blender-render` | renders the Blender scene on a rented Higgsfield GPU with QA and credit limits |

They need the Higgsfield MCP connector (paid credits) and install Blender as a Python module (~1 GB) on first use.
Kit, examples and docs: `third_party/3d-engineering-video-claude-skills/` (see `VENDORED.md`).

## Bundled: skill-creator
`skills/skill-creator/` is Anthropic's skill-creator (Apache-2.0, see its `LICENSE.txt`, copied unchanged): draft a
new skill, test it against prompts with and without the skill, review results in a viewer, and tune the
description so it triggers. Use it to turn a new format or style from this kit into its own skill.
