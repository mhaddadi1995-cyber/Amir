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

hyperframes doctor || true
echo "==> Done."
