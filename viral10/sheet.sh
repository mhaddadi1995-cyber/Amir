#!/bin/bash
# ./sheet.sh <video> t1,t2,... -> stills/<video>/sheet.jpg
cd "$(dirname "$0")"; node render.js $1 30 2 --times=$2 >/dev/null && ffmpeg -y -loglevel error $(for t in ${2//,/ }; do echo -i stills/$1/t_$t.jpg; done) -filter_complex "$(n=0; for t in ${2//,/ }; do printf "[$n]scale=360:640[s$n];"; n=$((n+1)); done; for i in $(seq 0 $((n-1))); do printf "[s$i]"; done; echo "hstack=$n")" stills/$1/sheet.jpg && echo stills/$1/sheet.jpg
