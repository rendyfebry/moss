# Second try for single clips that the recogniser misheard: more voices, keeps the first exact match. usage: redo-voice.py text ...
import sys; T=sys.argv[1:]; sys.argv=[sys.argv[0],'0','100000']
import os; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'record-voices.py')).read().split("out=open(")[0])
for t in T:
    for v in ['af_heart','af_nova','af_kore','af_aoede','af_sarah','af_alloy','am_michael','am_fenrir']:
        ok=None
        for sp in (.8,.9,1.0):
            a,sr=k.create(t if t[-1] in '.!?' else t+'.',voice=v,speed=sp,lang='en-us'); a=rapi(a); h=dengar(R['en'],a,sr)
            if norm(h)==norm(t) or norm(h) in SAMA.get(norm(t),[]): ok=(a,h,v,sp); break
        if ok: break
    if ok: sf.write('klip/'+hashlib.md5(('en'+t).encode()).hexdigest()[:12]+'.wav',ok[0],24000)
    print(t,'=>',ok[1:] if ok else 'none',flush=True)
