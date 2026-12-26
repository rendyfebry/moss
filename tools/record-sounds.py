# Records the single sounds for phonics ("sss", "mmm", a short "t") -> $MOSS_DATA/klip/sound-<name>.wav
# The voice cannot say a lone consonant, so every sound is cut out of real words spoken by the same voice and, for the long ones, drawn out.
# Printed measures: s and sh = strength of the low against the high noise (sh must be clearly higher), vowels = first two formants, see HARAP.
import sys,os,json; HERE=os.path.dirname(os.path.abspath(__file__)); D=os.environ.get('MOSS_DATA','/home/user/moss-data'); os.chdir(D); sys.path[:0]=[D]
import numpy as np, soundfile as sf, onnxruntime as ort
from kokoro_onnx import Kokoro
o=ort.SessionOptions(); o.intra_op_num_threads=1; k=Kokoro.from_session(ort.InferenceSession('kokoro.onnx',o,providers=['CPUExecutionProvider']),'voices.bin'); SR=24000; H=120
HARAP={'æ':(860,2050),'ɪ':(430,2480),'ʌ':(760,1400),'ɛ':(610,2330),'ɑ':(850,1220),'uː':(370,1100)}  # women, Peterson & Barney 1952
def frames(a,n=480): return np.stack([a[i:i+n] for i in range(0,len(a)-n,H)])
def rms(a): return np.sqrt((frames(a)**2).mean(1)+1e-12)
def spek(a): F=frames(a)*np.hanning(480); return np.abs(np.fft.rfft(F,1024))**2
fr=np.fft.rfftfreq(1024,1/SR)
def suara_(a): S=spek(a); return S[:,(fr>90)&(fr<900)].sum(1)/S[:,fr>90].sum(1)       # share of low, voiced energy
def forman(a):
    from numpy.linalg import solve
    b=np.interp(np.arange(0,len(a),SR/10000),np.arange(len(a)),np.convolve(a,np.hanning(5)/np.hanning(5).sum(),'same')); b=np.append(b[0],b[1:]-.95*b[:-1]); out=[]
    for i in range(0,len(b)-300,100):
        w=b[i:i+300]*np.hamming(300); r=np.correlate(w,w,'full')[299:312]; R=np.array([[r[abs(x-y)] for y in range(12)] for x in range(12)])+np.eye(12)*r[0]*1e-6; z=np.roots(np.r_[1,-solve(R,r[1:13])]); z=z[z.imag>0]; f=np.sort([np.angle(q)*10000/2/np.pi for q in z if -np.log(abs(q))*10000/np.pi<450]); f=f[f>220]
        if len(f)>1: out.append(f[:2])
    return np.median(out,0) if out else np.array([0,0])
def panjang(x,det):  # draws a steady piece out: grains from random places, faded into each other (noise) or matched in phase (voice)
    n=960 if len(x)>1500 else max(480,len(x)//2//2*2); w=np.hanning(n); L=int(det*SR); y=np.zeros(L+n); g=np.zeros(L+n); rng=np.random.default_rng(4); h=n//2; p=0; maju=0
    while p<L:
        c=rng.integers(0,max(1,len(x)-n),24) if p else [0]
        if p: t=y[p:p+h]/np.maximum(g[p:p+h],.05); s=[np.dot(t,x[i:i+h])/(np.linalg.norm(t)*np.linalg.norm(x[i:i+h])+1e-9) for i in range(0,max(1,len(x)-n),4)]; i=int(np.argmax(s))*4 if VOK else int(c[0])
        else: i=0
        y[p:p+n]+=x[i:i+n]*w; g[p:p+n]+=w; p+=h
    return y[:L]/np.maximum(g[:L],.2)
def potong(kata,v,sp): a,_=k.create(kata,voice=v,speed=sp,lang='en-us',is_phonemes=True); r=rms(a); i=np.where(r>.035*r.max())[0]; return a[max(0,i[0]-1)*H:i[-1]*H+480]
def akhir(a,naik,turun,keras=.1): a=a.copy(); a[:naik]*=np.linspace(0,1,naik); a[-turun:]*=np.linspace(1,0,turun); return np.clip(a*min(keras/np.sqrt(np.mean(a**2)),.95/np.abs(a).max()),-1,1)
KATA={'s':['sʌn','sæt','sɪt'],'ʃ':['ʃɪp','ʃɛl','ʃɑp','ʃiːp','ʃʌt'],'f':['fɪʃ','fæn','fɪt'],'θ':['θɪn','θʌm','θɪk'],'m':['mæt','mʌd','mɪlk'],'n':['nɛt','nʌt','næp'],'l':['lɛɡ','læmp','lɪp','lɑk','luːp','liːf'],'ɹ':['ɹɛd','ɹʌn','ɹæt'],'æ':['hæt','kæt','sæt'],'ɪ':['hɪt','sɪt','pɪt','bɪt','sɪp','mɪs','sɪk'],'ʌ':['hʌt','kʌt','bʌs'],'ɛ':['hɛd','bɛd','sɛt'],'ɑ':['hɑt','hɑp','stɑp','dɑɡ','fɑks','bɑks'],'uː':['huːt','buːt','muːn'],'b':['bʌt','bæt'],'d':['dʌk','dɑɡ'],'ɡ':['ɡʌm','ɡɛt'],'t':['tʌb','tɛn'],'k':['kʌp','kæt','kɑp','kɪt'],'p':['pʌp','pɛn'],'h':['hʌt','hæt','hɑp','hɛn'],'ʧ':['ʧɪk','ʧɪp']}
for n,p in json.load(open(HERE+'/manifest.json'))['bunyi']:
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    if p in('iː','eɪ'): continue  # the names of the letters E and A are these sounds
    best=None; VOK=p in 'mnlɹ' or p in HARAP
    for v in('af_heart','af_bella'):
        for w in KATA[p]:
            TENGAH=p in 'sʃfθmn'; a=potong(('ɐ ' if TENGAH else '')+w,v,.8);  # "a sun": between two vowels the sound has clear edges
            s=suara_(a); r=rms(a); S=np.log(spek(a)+1e-6)
            if TENGAH:
                P=spek(a); lo_=P[:,(fr>90)&(fr<500)].sum(1); hi_=P[:,(fr>1200)&(fr<4000)].sum(1); q=lo_<.05*lo_.max() if p in 'sʃfθ' else (hi_<.04*hi_.max())&(lo_>.06*lo_.max()); runs=[]; i=0
                while i<len(q):
                    if q[i]:
                        b=i
                        while i<len(q) and q[i]: i+=1
                        if b>4 and i<len(q)-12: runs.append((i-b,b,i))
                    i+=1
                if not runs: continue
                l,b,e=max(runs); x=a[(b+l//6)*H:(e-l//6)*H+480]
                if len(x)<1300: continue
                if p in 'mn': y=akhir(panjang(x,.7),700,2400,.085); sk=min(len(x),2600)/2600; info=f'piece {len(x)*1000//SR} ms'
                else: S=spek(x).mean(0); z=lambda u,o: 10*np.log10(S[(fr>u)&(fr<o)].mean()); d=z(2300,4500)-z(6500,10000); sk=min(1,len(x)/2400)+(-d/20 if p=='s' else d/20 if p=='ʃ' else 0); y=akhir(panjang(x,.75),900,2400,.075 if p in 'sʃ' else .05); info=f'2-4.5 kHz against 6.5-10 kHz {d:.0f} dB, level {rms(x).mean()/r.max():.2f}, piece {len(x)*1000//SR} ms'
            elif p in 'tkphʧ':  # everything before the voice starts
                E=spek(a)[:,(fr>90)&(fr<500)].sum(1); j=next((i for i in range(2,len(E)-4) if (E[i:i+4]>.06*E.max()).all()),0)
                if j<4: continue
                x=a[:j*H+(1100 if p!='h' else 1900)]; sk=min(len(x),3600)/3600; y=akhir(x,40,900,.09); info=f'{j*5} ms before the voice'
            elif p in 'mnlɹ':
                d=np.abs(S[4:,:400]-S[:-4,:400]).mean(1); e=np.gradient(np.log(r+1e-6)); j=4+int(np.argmax(d[4:50]*np.clip(e[8:54],0,None)[:len(d[4:50])])); x=a[2*H:j*H]
                if len(x)<1000: continue
                c=spek(x).mean(0); low=suara_(x).mean(); sk=min(len(x),2600)/2600-(2 if low<.7 else 0); y=akhir(panjang(x,.7),700,2400,.085); info=f'piece {len(x)*1000//SR} ms, below 900 Hz {suara_(x).mean():.2f}, vowel louder x{r[j:j+20].max()/r[2:j].mean():.1f}'
            elif p in 'bdɡ': j=int(np.argmax(r>.5*r.max())); x=a[:j*H+3400]; sk=-len(x)/9000; y=akhir(x,60,2600,.1); info=f'{len(x)*1000//SR} ms'
            else:
                q=(r>.6*r.max())&(s[:len(r)]>.35); i=np.where(q)[0]; m=(i[0]+i[-1])//2; l=max(8,int((i[-1]-i[0])*.3)); x=a[max(0,m-l)*H:(m+l)*H]; f=forman(x); f0=HARAP[p]; sk=-2*np.abs(np.log(f/np.array(f0)+1e-6)).sum(); y=akhir(panjang(x,.45 if p!='uː' else .6),500,2000,.1); info=f'formants {f[0]:.0f} {f[1]:.0f} expected {f0[0]} {f0[1]}'
            if len(y)>9000: g=rms(y); g=g[len(g)//5:len(g)*7//10]; sk-=2*max(0,g.std()/g.mean()-.08)  # must sound even
            sk-=(.1 if p in 'kh' else .3)*(v!='af_heart')  # the voice of the words
            if os.environ.get('SEMUA'): print('   ',w,v,round(float(sk),2),info)
            if best is None or sk>best[0]: best=(sk,y,w,v,info)
    if not best: print(n,p,'NOTHING'); continue
    sf.write(f'klip/sound-{n}.wav',best[1],SR); print(n,p,'from',best[2],best[3],best[4],'|',round(len(best[1])/SR,2),'s',flush=True)
