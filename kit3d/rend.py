import sys,os
from playwright.sync_api import sync_playwright
from r import page
n,k,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);os.makedirs('fr_'+n,exist_ok=True)
with sync_playwright() as p:
    b,g=page(p,n)
    for i in range(k,N,2):
        f=f'fr_{n}/{i:04d}.jpg'
        if os.path.exists(f): continue
        g.evaluate(f'seek({i/30})');g.screenshot(path=f+'.tmp',type='jpeg',quality=93,timeout=120000);os.rename(f+'.tmp',f)
    b.close()
