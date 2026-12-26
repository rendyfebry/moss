# Records every line in daftar.json with the open Kokoro voice model and checks it with Whisper.
# usage: suara.py <part> <parts>   (env MOSS_DATA holds the models; clips land in $MOSS_DATA/klip)
import sys,os,json,re,hashlib,difflib
P,N=int(sys.argv[1]),int(sys.argv[2]); D=os.environ.get('MOSS_DATA','/home/user/moss-data'); HERE=os.path.dirname(os.path.abspath(__file__)); L=json.load(open(HERE+'/daftar.json')); os.chdir(D); sys.path.insert(0,D)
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
    e=np.abs(a); i=np.where(e>.0035)[0]; a=np.concatenate([np.zeros(1600),a,np.zeros(1600)]); a=a[i[0]:i[-1]+3400].copy()  # generous: soft s, f, h must survive; a[:200]*=np.linspace(0,1,200); a[-900:]*=np.linspace(1,0,900)
    r=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); return np.clip(a*min(.13/r,.97/np.abs(a).max()),-1,1)
jobs=[('en',t) for l in L['en'].values() for t in l]+[x for a,b in L['petunjuk'].values() for x in (('en',a),('id',b))]
R={'en':mk('en'),'id':mk('id')}; out=open(f'klip/log{P}.jsonl','a'); done={json.loads(l)['f'] for n in range(4) if os.path.exists(f'klip/log{n}.jsonl') for l in open(f'klip/log{n}.jsonl')}
LAKON={'moss':[('am_puck',.85),('am_puck',.95),('am_fenrir',.9),('am_michael',.85)],'pip':[('af_nova',.8),('af_nova',.88),('af_bella',.8),('af_sarah',.8)],'anak':[('af_sarah',.85),('af_bella',.85),('af_kore',.85),('af_heart',.85)]}  # who speaks in the talks
for bhs,t in jobs[P::N]:
    f=hashlib.md5((bhs+t).encode()).hexdigest()[:12]
    if f in done and os.path.exists(f'klip/{f}.wav'): continue
    best=None; pendek=len(t.split())<3
    for v,sp in (LAKON.get(L['lakon'].get(t),[('af_heart',.85),('af_heart',.95),('af_heart',.75),('af_bella',.85),('af_sarah',.85),('af_bella',.75)]) if bhs=='en' else [('ef_dora',.95),('if_sara',.95),('pf_dora',.95)]):
        if bhs=='en': a,sr=k.create((t if t[-1] in '.!?' else t+'.'),voice=v,speed=sp,lang='en-us')
        else: a,sr=k.create(phonemize(t,language='id',backend='espeak',preserve_punctuation=True,with_stress=True).strip(),voice=v,speed=sp,is_phonemes=True)
        if bhs=='en' and L['lakon'].get(t)=='pip': a=np.interp(np.arange(0,len(a),1.14),np.arange(len(a)),a)  # Pip is small: a higher voice
        a=rapi(a); h=dengar(R[bhs],a,sr); q=difflib.SequenceMatcher(None,norm(t).replace(' ',''),norm(h).replace(' ','')).ratio()
        if norm(h) in SAMA.get(norm(t),[]): q=1.0
        if best is None or q>best[0]+.02: best=(q,a,h,v,sp)
        if q>.97: break
    sf.write(f'klip/{f}.wav',best[1],24000); out.write(json.dumps(dict(f=f,b=bhs,t=t,q=round(best[0],2),h=best[2],v=best[3],sp=best[4],d=round(len(best[1])/24000,2)),ensure_ascii=False)+'\n'); out.flush()
