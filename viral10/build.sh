#!/bin/bash
# ./build.sh <video>  -> ../output/viral10/<video>.mp4 (1080x1920, 30fps)
set -e; cd "$(dirname "$0")"; v=$1; mkdir -p ../output/viral10
node render.js $v 30 4
python3 synth.py frames/$v/sfx.json frames/$v/mix.wav
ffmpeg -y -loglevel error -framerate 30 -i frames/$v/%05d.jpg -i frames/$v/mix.wav -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest -movflags +faststart ../output/viral10/$v.mp4
rm -rf frames/$v; ls -la ../output/viral10/$v.mp4
