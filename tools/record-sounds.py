# Records the single sounds for phonics (a short "a", "mmm", "t") -> $MOSS_DATA/klip/sound-<name>.wav
# The voice cannot say a lone sound, so each one is cut out of a real word that it speaks slowly, and nothing is looped:
#   vowels         from the start of a word ("at", "up"), with their own natural rise and fall
#   long consonants from the end of a word ("hum", "bus"), where people hold them anyway; made about twice as long
#   t k p ch       the clear puff at the end of "hat", "back", "cup", "much"
#   b d g h        from the start of a word: b d g with a very short "uh", h only the breath
# Needs onnx once (to add the timing of each sound to the voice model) and ffmpeg with rubberband.
# Usage: python tools/record-sounds.py [names]
import sys,os,json,subprocess; HERE=os.path.dirname(os.path.abspath(__file__)); D=os.environ.get('MOSS_DATA','/home/user/moss-data'); os.chdir(D)
import numpy as np, soundfile as sf, onnxruntime as ort
from kokoro_onnx.tokenizer import Tokenizer
SR=24000; H=120
if not os.path.exists('kokoro-hold.onnx'):  # the same model with one more input (extra frames for each sound) and one more output (how long each sound is)
    import onnx; from onnx import helper as h,TensorProto as P
    m=onnx.load('kokoro.onnx'); g=m.graph; c=next(n for n in g.node if n.name=='/encoder/Clip'); i=list(g.node).index(c); out=c.output[0]; c.output[0]='own_length'
    g.node.insert(i+1,h.make_node('Add',['own_length','extra'],[out],name='hold')); g.input.append(h.make_tensor_value_info('extra',P.FLOAT,[None])); g.output.append(h.make_tensor_value_info(out,P.FLOAT,None)); onnx.save(m,'kokoro-hold.onnx')
o=ort.SessionOptions(); o.intra_op_num_threads=1; S=ort.InferenceSession('kokoro-hold.onnx',o,providers=['CPUExecutionProvider']); TK=Tokenizer(); VO=np.load('voices.bin')
EXTRA=next(x.name for x in S.get_inputs() if x.name not in('tokens','style','speed'))
def say(ph,hold={},speed=.8,v='af_heart'):  # -> sound, [(phoneme, start, end)]
    ids=TK.tokenize(ph); assert len(ids)==len(ph),ph; t=np.zeros(len(ids)+2,'f4')
    for i,n in hold.items(): t[i+1]=n
    a,d=S.run(None,{'tokens':[[0,*ids,0]],'style':VO[v][len(ids)].astype('f4'),'speed':np.array([speed],'f4'),EXTRA:t}); a,d=np.ravel(a),np.ravel(d)
    b=np.maximum(0,np.concatenate([[0],np.cumsum(d)])-3)*len(a)/d.sum()  # a sound is heard three frames before the model's own timing
    return a,[(c,int(b[i+1]),int(b[i+2])) for i,c in enumerate(ph)]
def rms(a): return np.array([np.sqrt(np.mean(a[t:t+480]**2)+1e-12) for t in range(0,max(1,len(a)-480),H)])
def finish(a,up,down,level): a=a.copy(); a[:up]*=np.linspace(0,1,up); a[-down:]*=np.linspace(1,0,down)**1.3; return np.clip(a*min(level/np.sqrt(np.mean(a**2)),.95/np.abs(a).max()),-1,1)
def stretch(x,k): sf.write('t-in.wav',x,SR,subtype='FLOAT'); subprocess.run(['ffmpeg','-y','-v','error','-i','t-in.wav','-af',f'rubberband=tempo={1/k}:transients=smooth:window=long','-ar',str(SR),'t-out.wav'],check=True); return sf.read('t-out.wav')[0]
VOWEL={'æ':'ˈæt','ɛ':'ˈɛd','ɪ':'ˈɪt','ʌ':'ˈʌp','ɑ':'ˈɑt','uː':'ˈup'}
END={'s':('bˈʌs',2.2,.07),'ʃ':('kˈæʃ',2.2,.07),'f':('ˈɪf',2,.045),'θ':('bˈæθ',2,.045),'m':('hˈʌm',2.2,.085),'n':('sˈʌn',2.2,.085),'l':('hˈɪl',2.2,.085),'ɹ':('hˈɜɹ',2,.085)}
PUFF={'t':'hˈæt','k':'bˈæk','p':'kˈʌp','ʧ':'mˈʌʧ'}
START={'b':'bˈʌt','d':'dˈʌk','ɡ':'ɡˈʌt','h':'hˈɑt'}
if __name__=='__main__':
    for n,p in json.load(open(HERE+'/manifest.json'))['bunyi']:
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        if p in('iː','eɪ'): continue  # the names of the letters E and A are these sounds
        if p in VOWEL:
            w=VOWEL[p]; a,s=say(w,{0:2,1:2}); x,y=s[0][1],s[1][2]; r=rms(a[x:y]); q=np.where(r>.3*r.max())[0]; z=finish(a[x+max(0,q[0]-1)*H:x+q[-1]*H+480],100,1100,.13)
        elif p in END:
            w,k,lv=END[p]; i=len(w)-1; a,s=say(w,{i:4}); r=rms(a[s[i][1]:]); q=np.where(r>max(.012,.2*r.max()))[0]; x=a[s[i][1]+240:s[i][1]+q[-1]*H+480]; z=finish(stretch(x,k),500,2400,lv)
        elif p in PUFF:  # from the silence before the puff to where it has died out
            w=PUFF[p]; a,s=say(w,{len(w)-1:2}); r=rms(a); t=s[-1][1]//H; lo=max(0,t-14)+int(np.argmin(r[max(0,t-14):t+4])); pk=lo+int(np.argmax(r[lo:lo+40])); e=next((i for i in range(pk,len(r)) if r[i]<.12*r[pk]),len(r)-1); z=finish(a[lo*H+240:e*H+480],60,700,.09)
        else:
            w=START[p]; a,s=say(w); r=rms(a); x=max(0,np.where(r>.03*r.max())[0][0]-1)*H
            if p=='h':  # the breath ends where the voice begins to repeat itself
                per=lambda q:(lambda c:c[80:300].max()/c[0])(np.correlate(q-q.mean(),q-q.mean(),'full')[len(q)-1:]); v=next(t for t in range(x+240,len(a)-960,120) if per(a[t:t+960])>.5); z=finish(stretch(a[x:v+360],3),500,1500,.06)
            else: v=int(np.argmax(r>.5*r.max()))*H; z=finish(a[x:v+2500],40,2000,.12)
        sf.write(f'klip/sound-{n}.wav',z,SR); print(n,p,'from',w,f'{len(z)/SR:.2f}s',flush=True)
