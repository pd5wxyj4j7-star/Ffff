for e in "$@"; do rm -f work/$e/st_*; TE=$(python3 -c "import json;print(json.load(open('work/$e/timing.json'))['TE'])"); python3 render.py $e stills 0.8 3.4 6.0 7.3 8.35 12.5 $(python3 -c "print(round($TE+3.2,2),round($TE+5.5,2))") | grep -v DUR
ffmpeg -y -loglevel error -pattern_type glob -i "work/$e/st_*.jpg" -vf "scale=300:-1,tile=8x1" -frames:v 1 work/$e/row.jpg; done
