# Renders the songs: Juno chants each line on the beat, a small choir answers, over music made here from scratch -> public/audio/lagu-*.mp3 + lagu.json
import os,json,subprocess,hashlib,sys,re
D=os.environ.get('MOSS_DATA','/home/user/moss-data'); H=os.path.dirname(os.path.abspath(__file__)); os.chdir(D); sys.path.insert(0,D)
import numpy as np, soundfile as sf, onnxruntime as ort
from kokoro_onnx import Kokoro
SR=24000; o=ort.SessionOptions(); o.intra_op_num_threads=2; k=Kokoro.from_session(ort.InferenceSession('kokoro.onnx',o,providers=['CPUExecutionProvider']),'voices.bin'); os.makedirs('lagu',exist_ok=True)
S=json.loads(subprocess.check_output(['node','-e',"import('%s/../public/js/game-content.js').then(b=>console.log(JSON.stringify(b.LAGU)))"%H]))
hz=lambda m:440*2**((m-69)/12); rng=np.random.default_rng(5)
def rapi(a):
    i=np.where(np.abs(a)>.004)[0]; a=a[max(0,i[0]-200):i[-1]+1500].copy(); a[-900:]*=np.linspace(1,0,900); v=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); return np.clip(a*.15/v,-1,1)
def naik(a,f): return np.interp(np.arange(0,len(a),f),np.arange(len(a)),a)
def cepat(a,f):
    sf.write('lagu/x.wav',a,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','lagu/x.wav','-af',f'atempo={f:.3f}','lagu/y.wav'],check=True); return sf.read('lagu/y.wav')[0]
def ucap(t,v,sp):
    f='lagu/'+hashlib.md5(f'{t}{v}{sp}'.encode()).hexdigest()[:12]+'.wav'
    if not os.path.exists(f):
        a,_=k.create(t,voice=v,speed=sp,lang='en-us'); sf.write(f,rapi(a),SR)
    return sf.read(f)[0]
def suku(t):  # the three voices of one chunk
    h=t.strip(' ,!?.'); 
    if len(h)==1:
        a=sf.read('klip/'+hashlib.md5(('en'+h+'.').encode()).hexdigest()[:12]+'.wav')[0]; a=rapi(a); return a,[naik(a,1.13),naik(a,1.22)]
    return ucap(t.replace(',','!') if len(t.split())==1 else t,'af_heart',.95),[naik(ucap(t,'af_bella',.86),1.16),naik(ucap(t,'am_puck',.8),1.26)]
onset=lambda a:int(np.argmax(np.convolve(np.abs(a),np.ones(240)/240,'same')>.3*np.convolve(np.abs(a),np.ones(240)/240,'same').max()))
def env(n,a=.004,d=3.): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t*d)
def petik(m,d,v):  # plucked string
    n=int(d*SR); p=int(SR/hz(m)); b=rng.uniform(-1,1,p); b=np.convolve(np.r_[b,b,b],np.ones(5)/5,'same')[p:2*p]; y=np.zeros(n); 
    for i in range(0,n,p):
        s=min(p,n-i); y[i:i+s]=b[:s]; b=.496*(b+np.roll(b,1))
    return y*v*env(n,.002,1.5)
def bel(m,d,v): n=int(d*SR); t=np.arange(n)/SR; f=hz(m); return v*(np.sin(6.283*f*t)+.35*np.sin(6.283*f*3.93*t)*np.exp(-t*9)+.2*np.sin(6.283*f*2*t))*env(n,.002,4.5)
def bas(m,d,v): n=int(d*SR); t=np.arange(n)/SR; f=hz(m); return v*np.tanh(1.6*np.sin(6.283*f*t)+.3*np.sin(12.566*f*t))*env(n,.008,2.6)
def drum(v): n=int(.22*SR); t=np.arange(n)/SR; return v*np.sin(6.283*(52*t+24*(1-np.exp(-t*34))/8))*np.exp(-t*17)
def tepuk(v): n=int(.13*SR); t=np.arange(n)/SR; w=np.diff(rng.uniform(-1,1,n+1)); return v*w*(np.exp(-t*38)+.7*np.exp(-np.abs(t-.012)*220))
def krincing(v): n=int(.06*SR); return v*np.diff(rng.uniform(-1,1,n+1))*np.exp(-np.arange(n)/SR*70)
AK=[[0,7,9,5],[0,5,0,7],[0,9,5,7],[0,5,9,7],[0,7,5,7],[0,5,7,5]]; AS=[60,62,65,57,60,62]; MIN={9}
PIL=sys.argv[1:]; F=H+'/../public/audio/songs.json'; out=json.load(open(F)) if PIL else {}  # song ids to render again, or none for all
for L in S:
    if PIL and L['id'] not in PIL: continue
    b=60/L['bpm']; root=AS[L['nada']]; pr=AK[L['nada']]; n=len(L['b']); jd=4; baris=[8+8*i+(8 if n==8 and i>=4 else 0) for i in range(n)]; tot=baris[-1]+8+4
    N=int((tot*b+2.2)*SR); mus=np.zeros(N); vok=np.zeros(N)
    def taruh(buf,a,t):
        i=int(t*SR); i0=max(0,i); a=a[i0-i:]; e=min(N,i0+len(a)); buf[i0:e]+=a[:e-i0]
    for bt in range(0,tot):
        t=bt*b; c=pr[(bt//4)%4]; ch=[c,c+(3 if c in MIN else 4),c+7]; jeda=8+8*4<=bt<8+8*5 and n==8; ramai=jeda or bt<8 or (bt%8>=4)
        if bt>=tot-4:
            if bt==tot-4:
                for x in (0,4,7,12): taruh(mus,petik(root+x,2.4,.2),t+x*.006); taruh(mus,bel(root+12+x,2,.06),t+x*.008)
                taruh(mus,bas(root-24,1.6,.22),t); taruh(mus,drum(.5),t)
            continue
        if bt%2==0: taruh(mus,bas(root-24+c+(0 if bt%4==0 else 7 if c<5 else -5),b*1.7,.2),t); taruh(mus,drum(.42),t)
        else: taruh(mus,tepuk(.13),t)
        for h in (0,.5): taruh(mus,krincing(.05 if h else .03),t+h*b)
        for h,x in ((0,None),(.5,1),(.75,2)) if bt%2 else ((.5,None),):
            for j,q in enumerate(ch if x is None else [ch[x]]): taruh(mus,petik(root+q%12+(0 if q<12 else 12),b*1.4,.085),t+h*b+j*.008)
        if ramai:
            m=[ch[0]+12,ch[2],ch[1]+12,ch[2],ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12]; i=bt%4
            for h in (0,.5): taruh(mus,bel(root+12+m[(i*2+int(h*2)+(bt//8)*3)%8]%19,.8,.05 if not jeda else .085),t+h*b)
    lapor=[]
    for i,(bg,*_) in enumerate(L['b']):
        for j,(bt,t) in enumerate(bg):
            ruang=((bg[j+1][0] if j+1<len(bg) else 3.85)-bt)*b; a,ko=suku(t)
            for w,(x,vol,geser) in enumerate([(a,1.,0),(ko[0],.42,4),(ko[1],.36,4)]):
                f=len(x)/SR/ruang
                if f>1.02:
                    if w==0: lapor.append((t,round(f,2)))
                    x=cepat(x,min(1.5,f))
                taruh(vok,x*vol,(baris[i]+bt+geser)*b-onset(x)/SR+(0 if w<2 else .012))
    # the music steps back a little while somebody speaks
    e=np.convolve(np.abs(vok),np.ones(2400)/2400,'same'); duk=1-.42*np.clip(e/.05,0,1); y=vok*.95+mus*duk*.9; r=np.zeros(N); 
    for d_,g in ((.029,.09),(.047,.07),(.071,.05)): q=int(d_*SR); r[q:]+=y[:-q]*g
    y=np.tanh((y+r)*1.15)/1.05; y[-12000:]*=np.linspace(1,0,12000); sf.write('lagu/z.wav',y,SR); sf.write(f"lagu/{L['id']}.wav",y,SR); sf.write(f"lagu/{L['id']}-vok.wav",vok,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','lagu/z.wav','-c:a','libmp3lame','-b:a','64k',f"{H}/../public/audio/lagu-{L['id']}.mp3"],check=True)
    out[L['id']]=dict(b=round(b,5),m=baris,n=tot,d=round(N/SR,2)); print(L['id'],round(N/SR,1),'s peak',round(float(np.abs(y).max()),2),'squeezed',lapor,flush=True)
json.dump(out,open(F,'w'))
