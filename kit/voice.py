"""python3 kit/voice.py lines.json out.wav SID SPEED
lines.json: قائمة جمل، جملة أو أكثر لكل مشهد: [["جملة"],["جملة","جملة"],...]
يطبع بدايات المشاهد وبداية كل جملة، ويخرج التعليق مخلوطًا بالموسيقى. ينزل نموذج Supertonic 3 (ترخيص MIT) أول مرة."""
import sys,os,json,subprocess,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));M=os.path.expanduser(os.environ.get('TTS_DIR','~/tts'));N='sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
if not os.path.exists(f'{M}/{N}/voice.bin'):
    os.makedirs(M,exist_ok=True)
    subprocess.run(f'curl -sfL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{N}.tar.bz2 | tar xj -C {M}',shell=True,check=True)
import sherpa_onnx as s
d=f'{M}/{N}/'
T=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(d+'duration_predictor.int8.onnx',d+'text_encoder.int8.onnx',d+'vector_estimator.int8.onnx',d+'vocoder.int8.onnx',d+'tts.json',d+'unicode_indexer.bin',d+'voice.bin'),num_threads=2)))
def say(t,sid,speed):
    g=s.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=16;g.extra={'lang':'ar'};a=T.generate(t,g);x=np.array(a.samples,dtype=np.float32)
    k=np.where(np.abs(x)>.012)[0];return x[max(0,k[0]-1500):k[-1]+3000],a.sample_rate
scenes=json.load(open(sys.argv[1]));sid=int(sys.argv[3]);sp=float(sys.argv[4]);o=[];n=0;st=[];ls=[]
def sil(x):
    global n;o.append(np.zeros(int(x*44100),np.float32));n+=len(o[-1])
sil(.25)
for i,sc in enumerate(scenes):
    st.append(0 if i==0 else round(n/44100-.15,2));z=[]
    for l in sc:
        a,sr=say(l,sid,sp);assert sr==44100;z.append(round(n/44100,2));o.append(a);n+=len(a);sil(.12)
    ls.append(z);sil(.18)
sil(.9);v=np.concatenate(o);v*=.89/np.abs(v).max();m,_=sf.read(H+'/music.wav',dtype='float32');m=np.resize(m if m.ndim==1 else m[:,0],len(v))*.13
f=np.ones(len(v),np.float32);f[-44100:]=np.linspace(1,0,44100);y=v+m*f;sf.write(sys.argv[2],y/max(1,np.abs(y).max()/.95),44100)
print(json.dumps({'scenes':st,'lines':ls,'duration':round(len(v)/44100,2)}))
