# HyperFrames Toolkit — what is installed

Skills live in `.claude/skills/` and agents live in `.claude/agents/`. Both are committed and load automatically.
Anything not committed (`vendor/`, `node_modules`) can be rebuilt with `bash scripts/setup-hyperframes-toolkit.sh`.

| # | Repo | What was installed | How to use |
|---|------|--------------------|------------|
| 01 | gongnyang/reelforge | skill `reelforge` + engine at `vendor/reelforge` | `/reelforge`, run from `vendor/reelforge` |
| 02 | gkurt/tegaki | npm package `tegaki` in `narenjestan-reel` (it has no skill) | `import { TegakiRenderer } from 'tegaki'` |
| 03 | omkamal/animated-diagrams-skill | skill `animated-svg` (npm + GSAP setup done, smoke render passed) + agent `diagram-animator` | `/animated-svg` |
| 04 | AgentsORG/design-engineering | skill `design-engineering` + 13 agents + design-check PostToolUse hook (`.claude/settings.json`) | `/design-engineering`; turn the hook off with `DE_HOOKS=0` |
| 05 | alchaincyf/huashu-design | skill `huashu-design` (with deps) | `/huashu-design` |
| 06 | cryomon/hyperframes-student-kit | skills: make-a-video, edit-video, cut-silences, cut-mistakes, short-form-edit, short-form-video, style-library, video-storytelling, hyperframes-video-beats, motion-showreel, website-to-hyperframes, gsap + kit at `vendor/hyperframes-student-kit` (tests 11/11) | `/make-a-video`, `/cut-silences` … |
| 07 | nutllwhy/hyperframes-motion-library | skill `hyperframes-motion-library` (with deps) | `/hyperframes-motion-library` |
| 08 | tugrawork-creator/saas-motion-kit | skill `saas-motion-video` + kit at `vendor/saas-motion-kit` | `/saas-motion-video` |
| 09 | AbubakrChan/product-launch-motion | skill `product-launch-motion` | `/product-launch-motion` |
| 10 | heygen-com/hyperframes | official skills: hyperframes, hyperframes-cli, hyperframes-registry, media-use, reverse-any-video, style-sampling, figma, remotion-to-hyperframes, slideshow + in-repo skills: motion-doctrine, cut-the-curve, seam-craft, oversized-cursor, captions-overlay, changelog-video + global `hyperframes` CLI | `/hyperframes` |

Where two repos shipped a skill with the same name (hyperframes, hyperframes-cli, hyperframes-registry), the official HeyGen version was kept.

## Batch 2: explainer, shorts, remake and design

| Repo | What was installed | How to use |
|------|--------------------|------------|
| petergyang/video-explainer | skill `video-explainer` (setup passed: ffmpeg, Python, Node, Chrome) | `/video-explainer explain how black holes form` (+ `3D` / `Illustrated` / `9:16` / `ELI5`) |
| andrew-babo/muse4ai | skill `muse4ai`; source in `vendor/muse4ai` | Needs the Muse4AI Windows app on your own PC with a Muse account |
| fahniazz/claude-shorts-skills | skills `cartoon-3d-short`, `captions`, `minecraft-shorts`, `minecraft-story` + 9 minecraft-story agents | `/cartoon-3d-short`, rendered with `motion-studio/` (Remotion + three.js) |
| lemomo-ai/lemo-animi | skill `lemo-animi` + env `~/lemo-animi-env` (Python venv + instrument samples) + zsh + Codex CLI | `/lemo-animi`; images need `codex login` (your OpenAI account) |
| masonmosen/muse-video-prompt-skill | skill `muse-video-prompt-skill` | Muse Video prompts → stitching → frame check |
| NiazMorshed2007/reanimate | skill `reanimate` (bun deps; playwright pinned to 1.63.0 for the sandbox Chromium) | `/reanimate the hero entrance on <url>` |
| JuneYaooo/rea-video | skill `rea-video` + `rea-video` CLI (with OCR) | `rea-video decompose ref.mp4 -o out/ref` |
| yihui-dev/awesome-opus5-5-videos | 703 prompts in `references/awesome-opus5-5-videos/` | Reference / starting prompts |
| Tejashmakwana/motionmaxxing | skill `motionmaxxing` (requirements check passed) | `/motionmaxxing`; voice & music need `ELEVENLABS_API_KEY` |
| patch-gg/pixelfx | skill `pixelfx` + library at `vendor/pixelfx` + `pch` CLI (adds the user-level `patch` skill) | `/pixelfx` |
| greensock/GSAP, mrdoob/three.js, remotion-dev/remotion | npm packages in `motion-studio/` (test render passed: 1080×1920 Three.js scene) | `cd motion-studio && npm run studio` / `npm run render` |
| ahujasid/mcp-for-blender | MCP server `blender` in `.mcp.json` (`uvx mcp-for-blender`) | Needs Blender + addon on your own machine; approve the server on first run |
| Comfy-Org/ComfyUI | `vendor/ComfyUI` with `.venv` (torch, CPU-only here) | `vendor/ComfyUI/.venv/bin/python vendor/ComfyUI/main.py --cpu` |
| Leonxlnx/taste-skill | skill `design-taste-frontend` | `/design-taste-frontend` |
| pbakaus/impeccable | skill `impeccable` + engine + 5 agents + hooks (SessionStart / PostToolUse / Stop) | `/impeccable` |
| nexu-io/open-design | source in `vendor/open-design` (Node 24 at `/root/.local/node24`) + `open-design` MCP (user scope) | `PATH=/root/.local/node24/bin:$PATH pnpm -C vendor/open-design tools-dev run web` — the MCP only works while the daemon is running |
| heygen-com/hyperframes | already installed in batch 1 | — |

## Batch 3: Claude → video editor (15 repos)

| Repo | What was installed | How to use |
|------|--------------------|------------|
| yt-dlp/yt-dlp | `yt-dlp` CLI (pip) | `yt-dlp <url>` |
| openai/whisper | `whisper` CLI (pip). Its models are hosted on a blocked host, see limitations | `whisper audio.mp3 --model small` (on your own machine) |
| heygen-com/hyperframes | already installed (batch 1) | `/hyperframes` |
| kajisho5/ffmpeg-skill | skill `ffmpeg-skill` (doctor: 90 capabilities) + MCP server `ffmpeg-skill` in `.mcp.json` | `/ffmpeg-skill`, or the MCP tools |
| kurbaitaev/ghost-editor | skill `ghost-editor` (doctor 13 ok; google-genai + tesseract installed) | `/ghost-editor` with a talking-head video; B-roll checks need `GEMINI_API_KEY` in `.claude/skills/ghost-editor/.env` |
| AgriciDaniel/claude-shorts | skill `shorts` (venv `~/.video-skill` with faster-whisper + mediapipe; Remotion deps; Chromium patch) | `/shorts` |
| howseen-ai/claude-motion-design | skill `motion-design` (installed by hand because of a YAML issue) | `/motion-design` |
| CloudAI-X/threejs-skills | 13 skills `threejs-*` | loaded automatically for three.js work |
| artemnovitckii/claude-animation-skills | 11 skills: breakdown, dan-koe, graph, kurzgesagt, low-poly, map-route, minecraft, minimalistic-graphics, stick-figure, zach-d-films, zach-3d-films | `/kurzgesagt`, `/stick-figure`, … |
| iart-ai/motion-skills | all 19 packs = 55 skills (chart-animation, kinetic-typography, manim, lower-thirds, whiteboard-animation, …). Name clashes: `iart-short-form-video`, `iart-threejs-animation`, `tiktok-lower-thirds` | each skill by name |
| Barty-Bart/motion-graphics | 6 skills: explainer-default/engaging/high-energy, motion-broll, object-separation, sound-effects | `/explainer-engaging` |
| mattypark/motion-graphics-skill | skill `motion-video-director` (+ p5, p5.brush in `motion-studio/`) | `/motion-video-director` |
| LPengYang/MotionClone | source in `vendor/MotionClone` only | needs an NVIDIA GPU + Stable Diffusion weights from huggingface.co |
| viettranx/3dviz-pro-max | skill `3dviz-pro-max` (host probe: T2, no Blender here) | `/3dviz-pro-max` |
| zhuyansen/awesome-claude-video-skills | list in `references/awesome-claude-video-skills/` | reference |

Manim (pip) + LaTeX (texlive) are installed for the `manim` skill.

## Batch 4: films, Google Flow, scripts, documents

| Item | What was installed | How to use |
|------|--------------------|------------|
| lemomo-ai/lemo-opuscar | skill `lemo-opuscar` + library `~/lemo-opuscar` (101 style folders) + venv packages core/voice/music | `/lemo-opuscar` — pick one style, give it a story |
| GTAI-1/flow-mcp | built in `vendor/flow-mcp` (MCP handshake OK). **Not registered here**: it drives a real Chrome window signed into your Google account and needs a display | On your own Mac/PC: clone, `npm install && npm run build && npm run login`, then `claude mcp add --scope user flow -- node /abs/path/flow-mcp/dist/index.js` |
| Script Framework PDF | skill `script-framework` (6 beats: contrarian hook → real problem → cause/effect → punchline → solution → one-word CTA) | Used automatically for any reel/short script |
| microsoft/markitdown | `markitdown[all]` CLI + `markitdown-mcp` server in `.mcp.json`; `CLAUDE.md` tells Claude to convert docs first | `markitdown file.pdf -o file.md` |
| FFmpeg | full static build (BtbN master, drawtext/subtitles/zscale/libplacebo) at `/root/.local/ffmpeg7`, linked into `/usr/local/bin` (lemo-opuscar needs ffmpeg 7+) | ffmpeg-skill, HyperFrames and Remotion re-checked OK |

## Not installed / limitations
- higgsfield.ai and *.notion.site are blocked here, so the "19 animation video effects codes" page couldn't be read. Paste the codes into the chat to have them added as a skill.
- Blocked by this environment's network policy: openaipublic.azureedge.net (Whisper models), download.pytorch.org (CUDA/CPU torch index; shorts uses a torch-free venv instead) and assets.mixkit.co (ghost-editor's SFX/music library; run `python3 .claude/skills/ghost-editor/scripts/library_restore.py` on your own machine).
- Network policy blocks huggingface.co, so these don't work: Parakeet (local transcription, video-explainer `--voice` mode) and ComfyUI model downloads (models have to be added by hand).
- remotion.media is blocked, so `motion-studio/remotion.config.ts` points Remotion at the pre-installed Chromium.
- impeccable.style is blocked; impeccable's hooks were taken from the repo's own manifest instead.
- Muse4AI is Windows-only and needs your Muse account; Blender MCP needs Blender. Both run on your own computer, not here.
- Parakeet local transcription model: huggingface.co is blocked by this environment's network policy.
- whisper-cpp, MusicGen (torch): optional and not installed.
- Docker: present but not running (optional).
