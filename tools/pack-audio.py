# Packs the recorded clips (audio/*.mp3 + index.json).
import json,os,hashlib,subprocess,shutil
D=os.environ.get("MOSS_DATA","/home/user/moss-data"); H=os.path.dirname(os.path.abspath(__file__)); PB=H+"/../public/"; L=json.load(open(H+"/manifest.json"))
import numpy as np, soundfile as sf
# A line without a clip is cut from the sounds that are already in the app, so adding a few lines never needs all recordings again.
old=json.load(open(PB+'audio/index.json')); F={}; cut=[]
def clip(gr,k,f):
    if os.path.exists(f): return sf.read(f)[0]
    g,at,n=old['en:'+k]; cut.append(k)
    if g not in F: F[g]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f"{PB}audio/{L['files'][g]}.mp3",'-ar','24000','-ac','1','-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,'f4').astype(float)
    return F[g][max(0,int((at+.02)*24000)):int((at+n-.05)*24000)]
# Lines that were never recorded are left out (the app shows them without a voice); a file whose lines are all in it already is not touched, so it loses nothing by packing it again.
path=lambda t,b: f"{D}/clips/{hashlib.md5((f'{b}'+t).encode()).hexdigest()[:12]}.wav"
belum=[]; idx={}; tot=0; os.makedirs(D+'/packs',exist_ok=True)
for gr,ls in [*[(k,[(L['laju'][k],t,t) for t in v]) for k,v in L['en'].items()],('petunjuk',[(.66,t,'?'+k) for k,t in L['petunjuk'].items()])]:
    belum+=[t for b,t,k in ls if not os.path.exists(path(t,b)) and 'en:'+k not in old]; ls=[(b,t,k) for b,t,k in ls if t not in belum]
    if not ls: continue
    if all(old.get('en:'+k,[''])[0]==gr and not os.path.exists(path(t,b)) for b,t,k in ls): idx.update({'en:'+k:old['en:'+k] for b,t,k in ls}); continue
    b=[np.zeros(1200)]; p=1200
    for bhs,t,k in ls:
        a=clip(gr,k,path(t,bhs)); idx[f'en:{k}']=[gr,round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
    sf.write(D+'/t.wav',np.concatenate(b),24000); o=f"{D}/packs/{L['files'][gr]}.mp3"; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','56k',o],check=True); tot+=os.path.getsize(o)
for g in L['files'].values():
    if os.path.exists(f'{D}/packs/{g}.mp3'): shutil.move(f'{D}/packs/{g}.mp3',f'{PB}audio/{g}.mp3')  # only now: the old ones may still be read above
# single sounds for phonics: ready-made recordings, see letter-sounds/README.md
b=[np.zeros(1200)]; p=1200
for n,_ in L['bunyi']:
    f=f"{H}/letter-sounds/{n}.wav"; a,_=sf.read(f); idx[f'en:/{n}/']=['bunyi',round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
sf.write(D+'/t.wav',np.concatenate(b),24000); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','64k',PB+'audio/letter-sounds.mp3'],check=True)
json.dump(idx,open(PB+'audio/index.json','w'),ensure_ascii=False,separators=(',',':')); print('reused',len(cut)) if cut else 0; print('not recorded yet:',belum) if belum else 0; print('sound',tot//1024,'KB',len(idx),'clips')
