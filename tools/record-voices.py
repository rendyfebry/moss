# Records every line in manifest.json with the open Kokoro voice model and checks it with Whisper.
# usage: record-voices.py <part> <parts>   (env MOSS_DATA holds the models; clips land in $MOSS_DATA/klip)
import sys,os,json,re,hashlib,difflib,subprocess
P,N=int(sys.argv[1]),int(sys.argv[2]); D=os.environ.get('MOSS_DATA','/home/user/moss-data'); HERE=os.path.dirname(os.path.abspath(__file__)); L=json.load(open(HERE+'/manifest.json')); os.chdir(D); sys.path.insert(0,D)
import numpy as np, soundfile as sf, onnxruntime as ort
from kokoro_onnx import Kokoro
import espeakng_loader
from phonemizer import phonemize
from asr import mk,dengar
o=ort.SessionOptions(); o.intra_op_num_threads=1; k=Kokoro.from_session(ort.InferenceSession('kokoro.onnx',o,providers=['CPUExecutionProvider']),'voices.bin')
os.makedirs('klip',exist_ok=True); num=dict(zip('0 1 2 3 4 5 6 7 8 9 10'.split(),'zero one two three four five six seven eight nine ten'.split()))
norm=lambda s:' '.join(num.get(w,w) for w in re.sub(r"[^a-z0-9' ]",' ',s.lower().replace('-',' ')).split())
SAMA={'y':['why'],'u':['you'],'o':['oh'],'write':['right'],'y y is for yo yo':['why why is for yo yo'],'b':['be','bee'],'c':['see','sea'],'t':['tea'],'i':['eye'],'eye':['i'],'r':['are'],'p':['pea'],'q':['queue'],'k':['kay','okay'],'j':['jay'],'bee':['b','be'],'e':['ee'],'s':['ess'],'my name is budi':['my name is boody','my name is budi','my name is bootie']}
def rapi(a,sr=24000):
    e=np.abs(a); i=np.where(e>.0035)[0]; a=np.concatenate([np.zeros(1600),a,np.zeros(1600)]); a=a[i[0]:i[-1]+3400].copy(); a[:200]*=np.linspace(0,1,200); a[-900:]*=np.linspace(1,0,900)  # generous: soft s, f, h must survive
    r=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); return np.clip(a*min(.13/r,.97/np.abs(a).max()),-1,1)
# The model adds a stray syllable to very short texts at low speed ("L" became "SL"). Those are spoken at normal speed and then stretched, same pitch.
pendek=lambda laju,t: laju<.85 and len(t.split())<4
def ulur(a,x): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-af',f'atempo={1/x:.4f}','-f','f32le','-'],input=np.concatenate([a,np.zeros(1200)]).astype('f4').tobytes(),stdout=subprocess.PIPE,check=True).stdout,dtype='f4').astype(float)
# The model spells "Shh" as S-H-H. The rest of the sentence is spoken without it and the recorded /sh/ sound goes in its place, a little longer and quieter than speech.
def shh():
    a,_=sf.read(HERE+'/letter-sounds/sh.wav',dtype='float32'); i=np.where(np.abs(a)>.02)[0]; a=a[i[0]:i[-1]].copy(); a/=np.sqrt(np.mean(a**2)); n=len(a); m=n//2; x=min(2400,m//2)
    w=np.linspace(0,1,x); b=np.concatenate([a[:n-x],a[n-x:]*np.sqrt(1-w)+a[m-x//2:m-x//2+x]*np.sqrt(w),a[m-x//2+x:]]) if n<13000 else a  # joined with itself, it is only breath
    b[:1200]*=np.linspace(0,1,1200); b[-4800:]*=np.linspace(1,0,4800); return b*.075
def berShh(t,v,sp,laju):
    o=[]
    for x in re.split(r'(Shh[!,]?)',t):
        x=x.strip()
        if not x: continue
        if x.startswith('Shh'): o+=[shh(),np.zeros(5000)]; continue
        satu=len(x.split())<3; a,_=k.create(x if x[-1] in '.!?' else x+'.',voice=v,speed=.9 if satu else sp,lang='en-us')
        if satu: a=ulur(a,min(1.3,max(1,.9/sp)))
        o+=[rapi(a),np.zeros(3600)]
    return np.concatenate(o[:-1])
jobs=[(L['laju'][g],t) for g,l in L['en'].items() for t in l]+[(.66,a) for a in L['petunjuk'].values()]  # (speed, text)
R={'en':mk('en')}; out=open(f'klip/log{P%3}.jsonl','a'); done={(j['f'],bool(j.get('r'))) for n in range(4) if os.path.exists(f'klip/log{n}.jsonl') for l in open(f'klip/log{n}.jsonl') for j in [json.loads(l)]}
LAKON={'moss':[('am_puck',.85),('am_puck',.95),('am_fenrir',.9),('am_michael',.85)],'pip':[('af_nova',.8),('af_nova',.88),('af_bella',.8),('af_sarah',.8)],'narasi':[('am_michael',.85),('af_bella',.85),('am_fenrir',.85)],'remaja':[('af_bella',.85),('af_kore',.85),('af_sarah',.85)],'anak':[('af_sarah',.85),('af_bella',.85),('af_kore',.85),('af_heart',.85)]}  # who speaks in the talks
for laju,t in jobs[P::N]:
    f=hashlib.md5((f'{laju}'+t).encode()).hexdigest()[:12]
    U=pendek(laju,t)
    if ((f,U) in done or (f,True) in done) and os.path.exists(f'klip/{f}.wav'): continue
    best=None
    for v,sp in LAKON.get(L['lakon'].get(t),[('af_heart',.95),('af_heart',.88),('af_bella',.95),('af_sarah',.95),('af_heart',1.05),('af_bella',.85)] if U else [('af_heart',.85),('af_heart',.95),('af_heart',.75),('af_bella',.85),('af_sarah',.85),('af_bella',.75)]):
        if not U: sp=round(sp*laju/.85,3)
        ada='Shh' in t; a,sr=(berShh(t,v,sp,laju),24000) if ada else k.create((t if t[-1] in '.!?' else t+'.'),voice=v,speed=sp,lang='en-us')
        if L['lakon'].get(t)=='pip': a=np.interp(np.arange(0,len(a),1.14),np.arange(len(a)),a)  # Pip is small: a higher voice
        if U and not ada: a=ulur(a,min(1.42,max(1,sp/laju)))
        a=a if ada else rapi(a); h=dengar(R['en'],a,sr); q=difflib.SequenceMatcher(None,norm(t.replace('Shh','') if ada else t).replace(' ',''),re.sub(r'\bsh+\b','',norm(h)).replace(' ','')).ratio()
        if norm(h) in SAMA.get(norm(t),[]): q=1.0
        if best is None or q>best[0]+.02: best=(q,a,h,v,sp)
        if q>.97: break
    sf.write(f'klip/{f}.wav',best[1],24000); out.write(json.dumps(dict(f=f,b=laju,t=t,q=round(best[0],2),h=best[2],v=best[3],sp=best[4],d=round(len(best[1])/24000,2),**({'r':1} if U else {})),ensure_ascii=False)+'\n'); out.flush()
