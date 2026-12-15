import sys,os,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor as P
R='vendor/free-sfx-library/sounds/lavender-cc0-sounds/'
def load(p):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def feat(p):
    x=load(p)
    if len(x)<500:return None
    pk=abs(x).max();n=256;e=np.sqrt(np.add.reduceat(x*x,np.arange(0,len(x),n))/n);m=e.argmax();d=len(e)-1-np.argmax((e>e.max()*.1)[::-1])
    X=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/44100);T=X.sum()+1e-12;B=[X[(f>=a)&(f<b)].sum()/T for a,b in((0,200),(200,800),(800,3000),(3000,8000),(8000,22050))]
    return f"{os.path.relpath(p,R)[:70]:70s} len{len(x)/44100:5.2f} pk{pk:.2f} atk{m*n/44100:5.2f} end{d*n/44100:5.2f} "+' '.join(f'{int(b*100):3d}' for b in B)
if __name__=='__main__':
    F=[os.path.join(d,f) for d,_,fs in os.walk(R) for f in sorted(fs) if f.lower().endswith(('.ogg','.wav','.mp3','.flac')) and not any(w in f for w in('wood','footstep','glass','book','cloth','keys','spit','impactWood','impactSoft','impactTin','impactBell','impactGen','slime','door'))]
    with P(4) as ex:
        for r in ex.map(feat,sorted(F)):
            if r:print(r)
