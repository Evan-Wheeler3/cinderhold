# find the real empty tunnel inside the closed fist, and close the fingers until it fits a hilt
from rig import *
import itertools
def skin(L):
    G,O=fk(L);ids=[i for i in bi if W[i,BI[S+'ha']]+sum(W[i,BI[f'{S}f{f}{q}']] for f in range(1,6) for q in(1,2,3))>.6];P=np.zeros((len(ids),3));v=V[ids];w=W[ids]
    for n,b in BI.items():
        k=w[:,b:b+1]
        if k.max()>0:P+=k*((v-HEAD[n])@G[n].T+O[n])
    return P
def curl(s,c,t):
    L={};pn=PALM[s]
    for f in range(2,6):
        d=nrm(J(f'{s}-finger-{f}-2')-J(f'{s}-finger-{f}-1'));n_=nrm(pn-d*(pn@d));a=nrm(np.cross(d,n_))
        for q in range(1,4):L[f'{s}f{f}{q}']=R3(a,c[q-1]+(2 if f>3 else 0))
    d=nrm(J(s+'-finger-1-3')-J(s+'-finger-1-1'));ac=nrm(J(s+'-finger-5-1')-J(s+'-finger-2-1'));a1=nrm(np.cross(d,nrm(pn*.9+ac*.5)));a2=nrm(np.cross(d,nrm(ac*.9+pn*.35)))
    L[s+'f11']=R3(a1,t[0]);L[s+'f12']=R3(a2,t[1]);L[s+'f13']=R3(a2,t[2]);return L
def pocket(P,s,ctr):
    k2,k5=J(s+'-finger-2-1'),J(s+'-finger-5-1');a0=nrm(k2-k5);f0=FD[s];p0=PALM[s];mid=(k2+k5)/2;best=(-1,)
    core=P[np.abs((P-mid)@a0)<.042]
    for ta in(-14,-7,0,7,14):
        for tb in(-8,0,8):
            a=R3(p0,ta)@R3(f0,tb)@a0;u=nrm(f0-a*(f0@a));v=np.cross(a,u);v=v if v@p0>0 else -v;X=np.c_[(core-mid)@u,(core-mid)@v]
            mid_=ctr-a*(a@(ctr-mid))-mid;x0,y0=mid_@u,mid_@v
            for x in x0+np.arange(-.009,.0091,.002):
                for y in y0+np.arange(-.009,.0091,.002):
                    d=X-[x,y];r=np.hypot(*d.T);m=np.percentile(r,1.5);ang=np.arctan2(d[:,1],d[:,0]);
                    if len(set((ang[r<m+.02]*4/np.pi).astype(int)))<6:continue
                    if m>best[0]:best=(m,mid+u*x+v*y,a)
    return best
out=json.load(open('pub/d/rig.json'));out['hand']={}
for S in 'rl':
    res=[]
    for c in((56,78,40),(62,84,46),(66,92,52),(72,96,56),(50,92,50)):
        L=curl(S,c,(34,30,38));G_,O_=fk(L);pt=lambda j,b:O_[b]+G_[b]@(j-HEAD[b]);ctr=np.mean([(O_[f'{S}f{f}1']+O_[f'{S}f{f}2']+O_[f'{S}f{f}3']+pt(J(f'{S}-finger-{f}-4'),f'{S}f{f}3'))/4 for f in range(2,6)],0);b=pocket(skin(L),S,ctr);res.append((abs(b[0]-.0185),c,b));print(S,c,'tunnel radius',round(b[0],4),'shift',(b[1]-ctr).round(3))
    _,c,b=min(res,key=lambda r:r[0]);print('pick',c,b[0]);a=b[2];cc=b[1]-a*(a@(b[1]-(J(S+'-finger-2-1')+J(S+'-finger-5-1'))/2))
    q={n:quat(r) for n,r in curl(S,c,(34,30,38)).items()};o={n:quat(r) for n,r in hand(S,'open').items()}
    out['hand'][S]=dict(c=cc.round(5).tolist(),a=a.round(5).tolist(),fd=FD[S].round(5).tolist(),palm=PALM[S].round(5).tolist(),grip=q,open=o)
H=HEAD['rha'];h=out['hand']['r'];a=A3(*h['a']);F_=fr(a,FD['r']);M_=np.array([F_[:,1],F_[:,0],-F_[:,2]]).T
if np.linalg.det(M_)<0:M_[:,2]*=-1
out['sword']=[(A3(*h['c'])-H).round(5).tolist(),quat(M_)];json.dump(out,open('pub/d/rig.json','w'),separators=(',',':'))
