import numpy as np,json,sys,math
W='work/'+sys.argv[1]+'/';Q=json.load(open(W+'timing.json'))
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
sr=48000;DUR=Q['DUR'];N=int(sr*DUR);rg=np.random.default_rng(int(Q['bpm']))
mus=np.zeros((N+sr*3,2));fx=np.zeros((N+sr*3,2))
def put(b,s,t,g=1,pan=0):
    i=int(t*sr);n=min(len(s),len(b)-i)
    if n>0: b[i:i+n,0]+=s[:n]*g*np.sqrt((1-pan)/2)*1.4;b[i:i+n,1]+=s[:n]*g*np.sqrt((1+pan)/2)*1.4
def pluck(f,d=1.1,br=.5):
    P=int(sr/f);n=int(d*sr);e=np.zeros(n);x=rg.uniform(-1,1,P);x=lfilter([br,1-br],[1],x);e[:P]=x-x.mean()
    y=lfilter([1],np.r_[1,np.zeros(P-1),-.4975,-.4975],e);return y/np.abs(y).max()*np.minimum(1,(n-np.arange(n))/2000)
def env(n,a,d): t=np.arange(n)/sr;return np.minimum(t/a,1)*np.exp(-t/d)
def doum(): t=np.arange(int(.45*sr))/sr;return np.sin(2*np.pi*(62*t+45*.05*(1-np.exp(-t/.05))))*np.exp(-t/.13)
def tak(g=.03): n=int(.12*sr);return sosfilt(butter(2,[1800,6500],'band',fs=sr,output='sos'),rg.normal(size=n))*env(n,.001,g)
def whoosh(d,lo=300,hi=5000,up=True):
    n=int(d*sr);x=rg.normal(size=n);o=np.zeros(n);B=24;L=n//B
    for k in range(B+1):
        p=k/B;f=lo*(hi/lo)**(p if up else 1-p);w=np.clip(1-np.abs(np.arange(n)/L-k),0,1)
        o+=sosfilt(butter(1,[f*.6,min(f*1.6,20000)],'band',fs=sr,output='sos'),x)*w
    return o/np.abs(o).max()*np.sin(np.pi*np.arange(n)/n)**1.5
def pop(f=520): t=np.arange(int(.14*sr))/sr;return np.sin(2*np.pi*(f*t+900*t*t))*env(len(t),.003,.035)
def splash():
    n=int(.7*sr);t=np.arange(n)/sr;y=sosfilt(butter(2,[500,4500],'band',fs=sr,output='sos'),rg.normal(size=n))*env(n,.01,.13)*.8
    for k in range(9):
        a=int((.05+rg.random()*.35)*sr);f=400+rg.random()*700;m=int(.07*sr);tt=np.arange(m)/sr;y[a:a+m]+=.35*np.sin(2*np.pi*(f*tt+4000*tt**2))*env(m,.004,.018)
    return y+.9*np.pad(doum(),(0,n-int(.45*sr)))
def bell(f): t=np.arange(int(1.4*sr))/sr;return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t/d) for m,a,d in[(1,1,.5),(2.76,.4,.2),(5.4,.2,.09)])*np.minimum(t/.002,1)
# music: D hijaz, 112 bpm, maqsum pattern
b=60/Q['bpm'];D=Q['root'];sc=[0,1,4,5,7,8,10,12,13,16];fr=lambda i:D*2**(sc[i]/12)
mel=[4,None,5,4,3,None,2,3, 4,None,3,2,1,None,0,None, 7,None,6,5,4,None,5,6, 5,4,3,2,1,2,0,None]
mel=mel[int(Q['bpm'])%4*8:]+mel[:int(Q['bpm'])%4*8]
for q in range(int(DUR/(b/2))):
    t=q*b/2;st=q%8;full=t>2.2
    if full or st%2==0:
        i=mel[q%32]
        if i is not None: put(mus,pluck(fr(i)*2,1.0,.55),t,.30,.25);put(mus,pluck(fr(i),1.2,.45),t,.22,-.2)
    if full:
        if st in(0,4): put(mus,doum(),t,.75)
        if st in(1,3,6): put(mus,tak(),t,.35,.3)
        if st%2: put(mus,tak(.012),t,.12,-.4)
        if st==0: put(mus,pluck(D/2,1.6,.3),t,.5)
dl=int(.19*sr)
for g in(.25,.1): mus[dl:]+=g*mus[:-dl,::-1]
durs=Q['durs'];st=Q['ST'];TE=Q['TE']
put(fx,pop(440),.05,.5);put(fx,whoosh(2.6),2.1,.55);put(fx,doum(),4.9,1.);put(fx,pop(),5.1,.5);put(fx,pop(640),5.25,.5);put(fx,whoosh(1.1),6.6,.5)
for i,(s,d) in enumerate(zip(st,durs)):
    put(fx,pop(420+i*25),s,.5);put(fx,splash(),s+d*.46,.75);put(fx,bell(fr(min(i,9))*4),s+d*.46,.22)
for k,i in enumerate([0,2,4,7]): put(fx,bell(fr(i)*4),TE+k*.09,.4)
put(fx,doum(),TE,1.3);put(fx,whoosh(1.0,800,9000,False),TE,.4)
for i in range(len(durs)): put(fx,pop(500+i*35),TE+1.15+i*.07,.3)
put(fx,pop(700),TE+2.25,.5);put(fx,pop(520),TE+3.95,.5);put(fx,pop(620),TE+4.1,.5);put(fx,pop(760),TE+4.45,.5)
m=(mus*.55+fx*.8)[:N];f=int(.5*sr);m[-f:]*=np.linspace(1,0,f)[:,None]
m=np.tanh(m*1.1);wavfile.write(W+'a.wav',sr,(m/np.abs(m).max()*.89*32767).astype('i2'))
