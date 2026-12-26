# Packs the pictures (gambar/*.json) and the recorded clips (suara/*.mp3 + daftar.json).
import json,os,base64,hashlib,subprocess,sys
D=os.environ.get('KANCIL_DATA','/home/user/kancil-data'); H=os.path.dirname(os.path.abspath(__file__)); PB=H+'/../public/'; L=json.load(open(H+'/daftar.json'))
A=D+'/emoji/package/assets/'; ada={f[:-5] for f in os.listdir(A)}; g=L['gambar']; n=-(-len(g)//4); tot=0
for i in range(4):
    o={}
    for e in g[i*n:(i+1)*n]:
        c='-'.join('%x'%ord(x) for x in e); f=next(x for x in (c.replace('1f3fd','1f3fc'),  # this set has the two middle skin tones swapped
            c,c.replace('-fe0f',''),c+'-fe0f') if x in ada); o[c]=base64.b64encode(open(A+f+'.webp','rb').read()).decode()
    p=f'{PB}gambar/{i}.json'; json.dump(o,open(p,'w')); tot+=os.path.getsize(p)
print('pictures',tot//1024,'KB')
if len(sys.argv)>1: sys.exit()
import numpy as np, soundfile as sf
idx={}; tot=0
for gr,ls in [*[(k,[('en',t,t) for t in v]) for k,v in L['en'].items()],('petunjuk',[('id',t,k) for k,t in L['id'].items()])]:
    b=[np.zeros(1200)]; p=1200
    for bhs,t,k in ls:
        a,_=sf.read(f"{D}/klip/{hashlib.md5((bhs+t).encode()).hexdigest()[:12]}.wav"); idx[f'{bhs}:{k}']=[gr,round(p/24000-.02,3),round(len(a)/24000+.07,3)]; b+=[a,np.zeros(4320)]; p+=len(a)+4320
    sf.write(D+'/t.wav',np.concatenate(b),24000); o=f'{PB}suara/{gr}.mp3'; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/t.wav','-c:a','libmp3lame','-b:a','56k',o],check=True); tot+=os.path.getsize(o)
json.dump(idx,open(PB+'suara/daftar.json','w'),ensure_ascii=False,separators=(',',':')); print('sound',tot//1024,'KB',len(idx),'clips')
