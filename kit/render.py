"""python3 render.py still in.html out.png 1350|1920
   python3 render.py sheet reel.html out.jpg SECONDS
   python3 render.py reel reel.html out.mp4 SECONDS   [audio.wav]  (page must define window.seek(t); بدون صوت يستخدم الموسيقى فقط)"""
import sys,subprocess,os,glob
from playwright.sync_api import sync_playwright
mode,src,out,n=sys.argv[1:5];audio=sys.argv[5] if len(sys.argv)>5 else None;n=float(n);here=os.path.dirname(os.path.abspath(__file__))
exe=next((p for p in ['/usr/bin/google-chrome']+glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome') if os.path.exists(p)),None)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=exe)
    pg=b.new_page(viewport={'width':1080,'height':int(n) if mode=='still' else 1920})
    pg.goto('file://'+os.path.abspath(src));pg.evaluate('document.fonts.ready');pg.wait_for_timeout(400)
    if mode=='still': pg.screenshot(path=out)
    else:
        cnt=12 if mode=='sheet' else int(n*30)
        a=['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-']
        a+=['-vf','scale=360:-1,tile=6x2','-frames:v','1',out] if mode=='sheet' else (['-i',audio] if audio else ['-stream_loop','-1','-i',here+'/music.wav'])+['-t',str(n),'-af',f'afade=t=out:st={n-1}:d=1','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out]
        f=subprocess.Popen(a,stdin=subprocess.PIPE)
        for i in range(cnt):
            pg.evaluate(f'seek({(i+.7)*n/cnt if mode=="sheet" else i/30})');f.stdin.write(pg.screenshot(type='jpeg',quality=92))
        f.stdin.close();f.wait()
    b.close()
