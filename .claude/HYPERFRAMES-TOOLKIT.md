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

## Not installed / limitations
- Parakeet local transcription model: huggingface.co is blocked by this environment's network policy.
- whisper-cpp, MusicGen (torch): optional and not installed.
- Docker: present but not running (optional).
