import sys,base64,subprocess,os
ep=sys.argv.pop(1);W=os.path.abspath('work/'+ep)
from playwright.sync_api import sync_playwright
stills=[float(a) for a in sys.argv[2:]] if sys.argv[1]=='stills' else None
a,b,outf=(None,)*3
if not stills: a,b,outf=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=br.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file://'+W+'/page.html');pg.evaluate('window.ready')
    print(pg.evaluate('INFO'))
    get=lambda t:base64.b64decode(pg.evaluate('t=>frame(t)',t).split(',')[1])
    if stills:
        for t in stills: open(f'{W}/st_{t:05.2f}.jpg','wb').write(get(t))
    else:
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',W+'/tmp_'+outf],stdin=subprocess.PIPE)
        for i in range(a,b): f.stdin.write(get(i/30))
        f.stdin.close();assert f.wait()==0;os.rename(W+'/tmp_'+outf,W+'/'+outf)
    br.close()
