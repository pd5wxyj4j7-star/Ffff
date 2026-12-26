import sys
from playwright.sync_api import sync_playwright
from r import page
n=sys.argv[1];ts=list(map(float,sys.argv[2:]))
with sync_playwright() as p:
    b,g=page(p,n)
    for i,t in enumerate(ts): g.evaluate(f'seek({t})');g.screenshot(path=f'pv{i:02d}.jpg',type='jpeg',quality=88,timeout=120000)
    b.close()
import subprocess
subprocess.run(['ffmpeg','-y','-v','error','-i','pv%02d.jpg','-vf','scale=360:-1,tile=6x2','-frames:v','1','q.jpg'])
