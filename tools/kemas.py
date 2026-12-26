# Packs the recorded clips (suara/*.mp3 + daftar.json).
import json,os,hashlib,subprocess
D=os.environ.get("MOSS_DATA","/home/user/moss-data"); H=os.path.dirname(os.path.abspath(__file__)); PB=H+"/../public/"; L=json.load(open(H+"/daftar.json"))
import numpy as np, soundfile as sf
idx={}; tot=0
for gr,ls in [*[(k,[('en',t,t) for t in v]) for k,v in L['en'].items()],*[('petunjuk-'+b,[(b,t[i],'?'+k) for k,t in L['petunjuk'].items()]) for i,b in enumerate(('en','id'))]]:
    b=[np.zeros(1200)]; p=1200
    for bhs,t,k in ls:
        a,_=sf.read(f"{D}/klip/{hashlib.md5((bhs+t).encode()).hexdigest()[:12]}.wav"); idx[f'{bhs}:{k}']=[gr,round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
    sf.write(D+'/t.wav',np.concatenate(b),24000); o=f'{PB}suara/{gr}.mp3'; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','56k',o],check=True); tot+=os.path.getsize(o)
json.dump(idx,open(PB+'suara/daftar.json','w'),ensure_ascii=False,separators=(',',':')); print('sound',tot//1024,'KB',len(idx),'clips')
