#!/usr/bin/env bash
# Restores everything that is not committed (vendor/ checkouts, node_modules,
# global CLI, optional Python tools). Skills themselves live in .claude/skills.
# Usage: bash scripts/setup-hyperframes-toolkit.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
export npm_config_onnxruntime_node_install=skip        # onnxruntime >=1.22: skip optional CUDA download
export npm_config_onnxruntime_node_install_cuda=skip   # onnxruntime <1.22

echo "==> HyperFrames CLI (global)"
npm i -g hyperframes --no-audit --no-fund

echo "==> Kits that need a full checkout -> vendor/"
mkdir -p vendor
clone() { [ -d "vendor/$2" ] || git clone --depth 1 "https://github.com/$1.git" "vendor/$2"; }
clone gongnyang/reelforge reelforge
clone cryomon/hyperframes-student-kit hyperframes-student-kit
clone tugrawork-creator/saas-motion-kit saas-motion-kit
(cd vendor/reelforge && npm ci --no-audit --no-fund)
(cd vendor/hyperframes-student-kit && npm ci --no-audit --no-fund && npm run setup)

echo "==> Skill dependencies"
(cd .claude/skills/animated-svg && bash scripts/setup.sh)
(cd .claude/skills/huashu-design && npm install --no-audit --no-fund)
(cd .claude/skills/hyperframes-motion-library && npm install --no-audit --no-fund)
(cd narenjestan-reel && npm install --no-audit --no-fund)   # includes tegaki

echo "==> Optional Python tools (TTS, scene detection, silence cutting)"
pip install -q kokoro-onnx soundfile scenedetect auto-editor || echo "pip step failed (optional)"

echo "==> Explainer / shorts / remake skills"
bash .claude/skills/video-explainer/scripts/setup.sh || true
(cd .claude/skills/reanimate/scripts && bash setup.sh) || true        # playwright pinned to the sandbox's 1.63.0
sh .claude/skills/lemo-animi/scripts/setup.sh || true                 # ~1.7 GB into ~/lemo-animi-env
node .claude/skills/minecraft-story/scripts/install.mjs --dest "$ROOT/.claude/agents" || true
clone JuneYaooo/rea-video rea-video && pip install -q "./vendor/rea-video[ocr]" || true
command -v zsh >/dev/null || apt-get install -y -q zsh || true
npm i -g @openai/codex @patchgg/cli --no-audit --no-fund || true      # lemo-animi images (needs `codex login`), pixelfx pch
(cd motion-studio && npm install --no-audit --no-fund)                # GSAP + Three.js + Remotion

echo "==> Video-editor batch: yt-dlp, whisper, manim, shorts, ghost-editor, talking-head"
pip install -q -U yt-dlp openai-whisper manim google-genai || true
apt-get install -y -q tesseract-ocr texlive-latex-base texlive-latex-extra texlive-fonts-recommended dvisvgm libpango1.0-dev pkg-config || true
[ -d "$HOME/.video-skill" ] || python3 -m venv "$HOME/.video-skill"   # shared venv: shorts then skips the CUDA torch download
bash .claude/skills/shorts/setup.sh || true
(cd .claude/skills/talking-head && npm install --no-audit --no-fund) || true
clone LPengYang/MotionClone MotionClone

echo "==> FFmpeg 7+ (full build; lemo-opuscar requires >=7)"
if [ ! -x /root/.local/ffmpeg7/bin/ffmpeg ]; then
  mkdir -p /root/.local/ffmpeg7
  curl -fsSL https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz | tar -xJ --strip-components=1 -C /root/.local/ffmpeg7
fi
ln -sf /root/.local/ffmpeg7/bin/ffmpeg /usr/local/bin/ffmpeg; ln -sf /root/.local/ffmpeg7/bin/ffprobe /usr/local/bin/ffprobe

echo "==> lemo-opuscar, MarkItDown, flow-mcp"
sh .claude/skills/lemo-opuscar/scripts/setup.sh && sh .claude/skills/lemo-opuscar/scripts/setup.sh deps voice music || true
pip install -q 'markitdown[all]' markitdown-mcp || true
clone GTAI-1/flow-mcp flow-mcp && (cd vendor/flow-mcp && npm install --no-audit --no-fund && npm run build) || true

echo "==> Kits / apps in vendor/"
clone patch-gg/pixelfx pixelfx && (cd vendor/pixelfx && npm ci --no-audit --no-fund)
clone andrew-babo/muse4ai muse4ai
clone ahujasid/mcp-for-blender mcp-for-blender
clone Comfy-Org/ComfyUI ComfyUI
if [ ! -x vendor/ComfyUI/.venv/bin/python ]; then
  (cd vendor/ComfyUI && python3 -m venv .venv && .venv/bin/pip install -q torch torchvision torchaudio && .venv/bin/pip install -q -r requirements.txt) || true
fi
clone nexu-io/open-design open-design
if [ ! -x /root/.local/node24/bin/node ]; then
  mkdir -p /root/.local/node24
  V=$(curl -s https://nodejs.org/dist/index.json | python3 -c "import json,sys;print([r['version'] for r in json.load(sys.stdin) if r['version'].startswith('v24.')][0])")
  curl -fsSL "https://nodejs.org/dist/$V/node-$V-linux-x64.tar.xz" | tar -xJ --strip-components=1 -C /root/.local/node24
fi
(export PATH=/root/.local/node24/bin:$PATH; cd vendor/open-design && corepack enable --install-directory /root/.local/node24/bin && COREPACK_ENABLE_DOWNLOAD_PROMPT=0 pnpm install && node apps/daemon/bin/od.mjs mcp install claude) || true

hyperframes doctor || true
echo "==> Done."
