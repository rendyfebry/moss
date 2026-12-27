# Records every line in manifest.json with Cartesia (sonic-3.6) and checks it with Whisper.
# usage: record-voices.py fetch [part of a group name or text ...]   then   record-voices.py check <part> <parts>
# Lines that were misheard are taken again by the next fetch (three takes at most, the best one stays).
# The key: in the environment as a network secret for api.cartesia.ai, or in CARTESIA_API_KEY. Models and clips: $MOSS_DATA, clips land in $MOSS_DATA/clips.
import sys,os,json,re,hashlib,difflib,subprocess,glob
from concurrent.futures import ThreadPoolExecutor
HERE=os.path.dirname(os.path.abspath(__file__)); D=os.environ.get('MOSS_DATA','/home/user/moss-data')+'/'; L=json.load(open(HERE+'/manifest.json')); os.chdir(D); os.makedirs('clips/raw',exist_ok=True)
#        voice, pitch
WHO={'teacher':('a33f7a4c-100f-41cf-a1fd-5822e8fc253f',1),'moss':('2d5b8c3a-116c-4741-acaf-ba4fa289eba2',1),'pip':('050f5a7a-9d2b-4b76-84e3-2d056a0a3eb0',1.16),'story':('a2364c9d-1fe3-4553-9eff-100c4fe5ffc8',1),'anak':('aef96ff9-4578-4b5d-9744-7fb347cbe4d4',1),'remaja':('ec1e269e-9ca0-402f-8a18-58e0e022355a',1)}
# pace of the app -> (speed asked from the model, b, c, d): a line of n letters should take b + c*n seconds, at least d (the model talks faster than children can follow, so it is stretched, same pitch)
PACE={.66:(.6,.2,.09,.85),.76:(.62,.15,.075,.75),.85:(.7,0,.068,.7),.92:(.78,0,.06,.65)}
# letter names the model reads as a sound or a word: said in exact sounds
NAME={'A':'eɪ','C':'s|i','E':'i','G':'dʒ|i','I':'aɪ','O':'oʊ','U':'j|u','Y':'w|aɪ'}
SAY={'ant':'æ|n|t','lion':'l|aɪ|ə|n','whale':'w|eɪ|l','Roar':'ɹ|ɔ|ɹ','Moss':'m|ɔ|s','rice':'ɹ|aɪ|s'}  # words that were misheard
exact=lambda t: re.sub(r"[A-Za-z]+",lambda m:f'<<ˈ|{SAY[m[0]]}>>' if m[0] in SAY else m[0],re.sub(r'^([A-Z])\.',lambda m:f"<<ˈ|{NAME[m[1]]}>>." if m[1] in NAME else m[0],t))
def lines():
    seen=set()
    for g,l in [*L['en'].items(),('petunjuk',list(L['petunjuk'].values()))]:
        s=L['laju'].get(g,.66)
        for t in l:
            f=hashlib.md5((f'{s}'+t).encode()).hexdigest()[:12]
            if f in seen: continue
            seen.add(f); r=L['lakon'].get(t); yield dict(f=f,g=g,s=s,t=t,who={'narasi':'story','juno':'teacher'}.get(r,r) or ('story' if g.startswith('cerita') else 'teacher'))
def log():
    o={}
    for f in glob.glob('clips/log*.jsonl'):
        for l in open(f): j=json.loads(l); o.setdefault(j['f'],[]).append(j)
    return o
GOOD=.97; TAKES=3
def fetch(want):
    done=log(); J=[]
    for j in lines():
        if want and not any(w in j['g'] or w==j['t'] or w==j['who'] for w in want): continue
        k=done.get(j['f'],[]); n=len(k)
        if n>=TAKES or any(x['q']>=GOOD for x in k) or os.path.exists(f"clips/raw/{j['f']}.wav"): continue
        J.append({**j,'n':n})
    print(len(J),'lines',sum(len(j['t']) for j in J),'letters'); stop=[]
    def one(j):
        if stop: return
        t=re.sub(r'\bShh\b','<<ʃ|ʃ|ʃ>>',j['t']); t=t if t[-1] in '.!?' else t+'.'; t=exact(t) if j['n'] else t; o=f"clips/raw/{j['f']}.tmp"
        b={'model_id':'sonic-3.6','transcript':t,'voice':{'id':WHO[j['who']][0]},'language':'en','output_format':{'container':'wav','encoding':'pcm_s16le','sample_rate':24000},'generation_config':{'speed':min(1,PACE[j['s']][0]+[0,.12,.25][j['n']])}}
        h=['-H','Authorization: Bearer '+os.environ['CARTESIA_API_KEY']] if os.environ.get('CARTESIA_API_KEY') else []
        for w in range(4):
            c=subprocess.run(['curl','-s','-m','40','-w','%{http_code}','-o',o,'-H','Cartesia-Version: 2026-08-14','-H','Content-Type: application/json',*h,'-d',json.dumps(b),'https://api.cartesia.ai/tts/bytes'],capture_output=True,text=True).stdout
            if c=='200' and os.path.getsize(o)>3000: os.rename(o,o[:-3]+'wav'); return
            if c not in('429','500','502','503','000'): stop.append(c+' '+open(o,'rb').read(300).decode(errors='replace')); return
            subprocess.run(['sleep',str(1+w)])
    with ThreadPoolExecutor(int(os.environ.get('AT_ONCE','2'))) as p: list(p.map(one,J))
    print('stopped: '+stop[0] if stop else 'all fetched',len(glob.glob('clips/raw/*.wav')),'waiting for the check')
def check(P,N):
    sys.path.insert(0,D); import numpy as np, soundfile as sf; from asr import mk,dengar
    num=dict(zip('0 1 2 3 4 5 6 7 8 9 10'.split(),'zero one two three four five six seven eight nine ten'.split()))
    norm=lambda s:' '.join(num.get(w,w) for w in re.sub(r"[^a-z0-9' ]",' ',s.lower().replace('-',' ').replace('’',"'")).split())
    SAMA={'y':['why'],'u':['you'],'o':['oh'],'write':['right'],'y y is for yo yo':['why why is for yo yo'],'b':['be','bee'],'c':['see','sea'],'t':['tea'],'i':['eye'],'eye':['i'],'r':['are'],'p':['pea'],'q':['queue'],'k':['kay','okay'],'j':['jay'],'bee':['b','be'],'e':['ee'],'s':['ess'],'my name is budi':['my name is boody','my name is budi','my name is bootie']}
    def rapi(a,sr=24000):
        e=np.abs(a); i=np.where(e>.0035)[0]; a=np.concatenate([np.zeros(1600),a,np.zeros(1600)]); a=a[i[0]:i[-1]+3400].copy(); a[:200]*=np.linspace(0,1,200); a[-900:]*=np.linspace(1,0,900)  # generous: soft s, f, h must survive
        r=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); return np.clip(a*min(.13/r,.97/np.abs(a).max()),-1,1)
    def ffm(a,f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-af',f,'-f','f32le','-'],input=np.concatenate([a,np.zeros(1200)]).astype('f4').tobytes(),stdout=subprocess.PIPE,check=True).stdout,'f4').astype(float)
    def polish(j):
        a,sr=sf.read(f"clips/raw/{j['f']}.wav"); hi=WHO[j['who']][1]; i=np.where(np.abs(a)>.006)[0]; d=(i[-1]-i[0])/sr; _,c,k,mn=PACE[j['s']]; x=min(1.3,max(1,max(mn,c+k*len(j['t']))/d))
        if x>1.02 or hi!=1: a=ffm(a,f'asetrate={int(24000*hi)},aresample=24000,atempo={1/hi/x:.4f}')
        return rapi(a),x
    if sys.argv[1]=='prepare':  # without listening, when it has to go fast; the check can follow later
        def one(j):
            try: sf.write(f"clips/{j['f']}.wav",polish(j)[0],24000)
            except sf.LibsndfileError: pass  # checked in the meantime
        J=[j for j in lines() if os.path.exists(f"clips/raw/{j['f']}.wav") and not os.path.exists(f"clips/{j['f']}.wav")]
        with ThreadPoolExecutor(3) as p: list(p.map(one,J))
        print('prepared',len(J)); return
    R=mk('en'); old=log(); out=open(f'clips/log{P}.jsonl','a')
    for j in [j for j in lines() if int(j['f'],16)%N==P and os.path.exists(f"clips/raw/{j['f']}.wav")]:
        r=f"clips/raw/{j['f']}.wav"; t=j['t']; a,x=polish(j); sr=24000; w=lambda s:re.sub(r'\bsh+\b','',norm(s)).replace(' ',''); h=dengar(R,a,sr); q=1. if norm(h) in SAMA.get(norm(t),[]) else difflib.SequenceMatcher(None,w(t),w(h)).ratio()
        if q>max([y['q'] for y in old.get(j['f'],[])],default=-1): sf.write(f"clips/{j['f']}.wav",a,24000)
        out.write(json.dumps(dict(f=j['f'],t=t,who=j['who'],q=round(q,2),h=h,d=round(len(a)/24000,2),x=round(x,2)),ensure_ascii=False)+'\n'); out.flush(); os.remove(r)
if sys.argv[1]=='fetch': fetch(sys.argv[2:])
elif sys.argv[1]=='prepare': check(0,1)
else: check(int(sys.argv[2]),int(sys.argv[3]))
