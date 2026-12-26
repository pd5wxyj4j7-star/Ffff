import sys,time,subprocess
from playwright.sync_api import sync_playwright
def page(p,name='t'):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    g=b.new_page(viewport={'width':1080,'height':1920});g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None);g.on('pageerror',lambda e:print('E',e))
    g.goto('file:///home/claude/m3/'+name+'.html');g.wait_for_function('window.ready',timeout=60000);return b,g
if __name__=='__main__':
    with sync_playwright() as p:
        b,g=page(p)
        for i,t in enumerate(map(float,sys.argv[1:])):
            s=time.time();g.evaluate(f'seek({t})');g.screenshot(path=f'q{i}.jpg',type='jpeg',quality=88,timeout=120000);print(t,round(time.time()-s,2))
        b.close()
