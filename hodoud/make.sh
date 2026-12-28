# bash make.sh <episode> -> work/<episode>/<episode>.mp4
set -e; e=$1; node build.js $e; python3 audio.py $e; n=$(python3 -c "import json;print(json.load(open('work/$e/timing.json'))['frames'])"); h=$((n/2))
python3 render.py $e 0 $h a.mp4 >/dev/null & p=$!; python3 render.py $e $h $n b.mp4 >/dev/null; wait $p
cd work/$e; printf "file a.mp4\nfile b.mp4\n">l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i a.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $e.mp4
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames -of csv $e.mp4; ls -la $e.mp4
