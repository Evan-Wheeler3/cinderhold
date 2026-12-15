# Oblivion's bare head: MakeHuman CC0 base + aged shape targets + aged skin, then repainted
import os,sys,io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from core import *
T_='vendor/makehuman/makehuman/data/targets/'
raw=[[float(x) for x in l.split()[1:4]] for l in open('gen/in/base.obj') if l.startswith('v ')];raw=np.array(raw)
D=np.zeros_like(raw)
def tg(f,w):
    for l in open(f if os.path.exists(f) else T_+f):
        p=l.split()
        if len(p)==4 and p[0].isdigit():D[int(p[0])]+=np.array([float(x) for x in p[1:]])*w
# scale used by the body build
Y=raw.copy()
for t in('caucasian-male-young','universal-male-young-maxmuscle-averageweight'):
    for l in open('gen/in/'+t+'.target'):
        p=l.split()
        if len(p)==4 and p[0].isdigit():Y[int(p[0])]+=[float(x) for x in p[1:]]
Y/=10;h=Y[bi];K=.1*1.86/(h[:,1].max()-h[:,1].min())
tg('macrodetails/caucasian-male-old.target',1.);tg('gen/in/caucasian-male-young.target',-1.)
tg('macrodetails/universal-male-old-averagemuscle-minweight.target',.75);tg('macrodetails/universal-male-young-averagemuscle-minweight.target',-.75)
for n,w in(('head/head-age-incr',.75),('head/head-fat-decr',.9),('head/head-rectangular',.3),('nose/nose-hump-incr',.55),('nose/nose-point-down',.4),('nose/nose-width1-decr',.3),('mouth/mouth-angles-down',.6),('mouth/mouth-scale-horiz-incr',.25),('mouth/mouth-upperlip-volume-decr',.6),('mouth/mouth-lowerlip-volume-decr',.4),('mouth/mouth-laugh-lines-in',.5),('chin/chin-bones-incr',.45),('chin/chin-prominent-incr',.3),('eyebrows/eyebrows-trans-forward',.8),('eyebrows/eyebrows-trans-down',.65),('eyebrows/eyebrows-angle-down',.7),('forehead/forehead-temple-decr',.7),('forehead/forehead-trans-backward',.2)):
    tg(n+'.target',w)
for s in'lr':
    for n,w in(('cheek/%s-cheek-volume-decr',1.1),('cheek/%s-cheek-bones-incr',.9),('cheek/%s-cheek-inner-decr',.5),('eyes/%s-eye-bag-incr',.7),('eyes/%s-eye-push1-in',.25),('eyes/%s-eye-height2-decr',.15)):tg(n%s+'.target',w)
D*=K
F=V.copy();base_=np.array([W[i,BI['head']]+W[i,BI['neck']]*.0 for i in range(len(V))])
LY=J('neck')[1]
ref=D[[i for i in bi if abs(V[i][1]-(LY+.01))<.012]].mean(0) # hold the neck where the body has it
for i in range(len(V)):F[i]+=(D[i]-ref)*sst(LY-.03,LY+.07,V[i][1])
# mesh with real uvs
VT=[[float(x) for x in l.split()[1:3]] for l in open('gen/in/base.obj') if l.startswith('vt ')]
fc=[];g=''
for l in open('gen/in/base.obj'):
    if l.startswith('g '):g=l.split()[1]
    elif l.startswith('f ') and g=='body':fc.append([tuple(int(q)-1 for q in p.split('/')[:2]) for p in l.split()[1:]])
hs={i for i in bi if W[i,BI['head']]+W[i,BI['neck']]>.45 or V[i][1]>1.56 and abs(V[i][0])<.12}
fc=[f for f in fc if all(v in hs for v,_ in f)]
N=np.zeros_like(F)
for f in fc:
    a=[F[v] for v,_ in f];n=np.cross(a[2]-a[0],a[3%len(a)]-a[1] if len(a)>3 else a[1]-a[0])
    for v,_ in f:N[v]+=n
N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
key={};P=[];U=[];Nn=[];SI=[];SW=[];IX=[]
for f in fc:
    q=[]
    for k in f:
        if k not in key:
            key[k]=len(P);v,t=k;P.append(F[v]);U.append(VT[t]);Nn.append(N[v]);o=np.argsort(-W[v])[:4];w=W[v][o];SI.append(o);SW.append(w/w.sum())
        q.append(key[k])
    for i in range(1,len(q)-1):IX+=[q[0],q[i],q[i+1]]
P=np.array(P);U=np.array(U);c=P.mean(0)
if np.mean([np.dot(np.cross(P[IX[i+1]]-P[IX[i]],P[IX[i+2]]-P[IX[i]]),Nn[IX[i]]) for i in range(0,len(IX),30)])<0:IX=[IX[i+j] for i in range(0,len(IX),3) for j in(0,2,1)]
if np.mean([np.dot(Nn[i],P[i]-c) for i in range(len(P))])<0:Nn=[-n for n in Nn]
e=[]
for s in'lr':
    E=F[sorted(grp[f'helper-{s}-eye'])];lo,hi=E.min(0),E.max(0);e.append([*((lo+hi)/2).tolist(),float((hi-lo).max()/2)])
print('verts',len(P),'tris',len(IX)//3,'uv',U.min(0),U.max(0),'eyes',e)
np.savez('face.npz',P=P,U=U,N=np.array(Nn),SI=np.array(SI),SW=np.array(SW),IX=np.array(IX),e=np.array(e))
