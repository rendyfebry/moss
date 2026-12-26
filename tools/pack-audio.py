# Packs the recorded clips (audio/*.mp3 + index.json).
import json,os,hashlib,subprocess
D=os.environ.get("MOSS_DATA","/home/user/moss-data"); H=os.path.dirname(os.path.abspath(__file__)); PB=H+"/../public/"; L=json.load(open(H+"/manifest.json"))
import numpy as np, soundfile as sf
idx={}; tot=0
for gr,ls in [*[(k,[(L['laju'][k],t,t) for t in v]) for k,v in L['en'].items()],('petunjuk',[(.66,t,'?'+k) for k,t in L['petunjuk'].items()])]:
    b=[np.zeros(1200)]; p=1200
    for bhs,t,k in ls:
        a,_=sf.read(f"{D}/klip/{hashlib.md5((f'{bhs}'+t).encode()).hexdigest()[:12]}.wav"); idx[f'en:{k}']=[gr,round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
    sf.write(D+'/t.wav',np.concatenate(b),24000); o=f"{PB}audio/{L['files'][gr]}.mp3"; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','56k',o],check=True); tot+=os.path.getsize(o)
# single sounds for phonics; ee and ai are the names of the letters E and A
b=[np.zeros(1200)]; p=1200
for n,_ in L['bunyi']:
    f=f"{D}/klip/sound-{n}.wav" if n not in('ee','ai') else f"{D}/klip/{hashlib.md5(('0.66'+{'ee':'E.','ai':'A.'}[n]).encode()).hexdigest()[:12]}.wav"; a,_=sf.read(f); idx[f'en:/{n}/']=['bunyi',round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
sf.write(D+'/t.wav',np.concatenate(b),24000); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','64k',PB+'audio/letter-sounds.mp3'],check=True)
json.dump(idx,open(PB+'audio/index.json','w'),ensure_ascii=False,separators=(',',':')); print('sound',tot//1024,'KB',len(idx),'clips')
