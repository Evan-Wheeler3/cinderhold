import bpy
import numpy as np,math,json,gzip,base64,random
from mathutils import Vector as Ve,Matrix as M,Quaternion as Q
from mathutils.bvhtree import BVHTree
from mathutils.geometry import tessellate_polygon
cs,sn,pi=math.cos,math.sin,math.pi
A3=lambda *v:np.array(v,float)
nrm=lambda v:np.asarray(v,float)/max(1e-9,np.linalg.norm(v))
gz=lambda x,c,w:math.exp(-((x-c)/w)**2)
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
# ---- body (MakeHuman, CC0). y up, faces +z, left is +x
V=[];grp={};bf=[];fg=[];g=''
for l in open('gen/in/base.obj'):
    p=l.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='g':g=p[1];grp.setdefault(g,set())
    elif p[0]=='f':
        ix=[int(q.split('/')[0])-1 for q in p[1:]];grp[g].update(ix)
        if g=='body':bf.append(ix)
        elif g in('helper-l-eye','helper-r-eye'):fg.append(ix)
V=np.array(V)
for t in('caucasian-male-young','universal-male-young-maxmuscle-averageweight'):
    for l in open('gen/in/'+t+'.target'):
        p=l.split()
        if len(p)==4 and p[0].isdigit():V[int(p[0])]+=[float(x) for x in p[1:]]
V/=10;bi=np.array(sorted(grp['body']));V[:,1]-=V[bi][:,1].min();V*=1.86/V[bi][:,1].max()
J=lambda n:V[sorted(grp['joint-'+n])].mean(0)
bvh=BVHTree.FromPolygons([tuple(v) for v in V],bf)
# head-only tree, so helmets clear the real skull
hy=J('head')[1]
BONES=[('pelvis',None,J('pelvis')),('spine','pelvis',J('spine-3')),('chest','spine',J('spine-2')),('neck','chest',J('neck')),('head','neck',J('head'))]
for s in'lr':
    j=lambda n:J(s+'-'+n)
    BONES+=[(s+'clav','chest',j('clavicle')),(s+'pd',s+'clav',j('shoulder')),(s+'ua',s+'clav',j('shoulder')),(s+'el',s+'ua',j('elbow')),(s+'fa',s+'ua',j('elbow')),(s+'ha',s+'fa',j('hand')),
      (s+'ts','pelvis',j('upper-leg')),(s+'th','pelvis',j('upper-leg')),(s+'kn',s+'th',j('knee')),(s+'sh',s+'th',j('knee')),(s+'ft',s+'sh',j('ankle'))]
    for f in range(1,6):
        for q in range(1,4):BONES.append((f'{s}f{f}{q}',s+'ha' if q==1 else f'{s}f{f}{q-1}',j(f'finger-{f}-{q}')))
BI={b[0]:i for i,b in enumerate(BONES)};HEAD={b[0]:b[2] for b in BONES}
# skin weights
W=np.zeros((len(V),len(BONES)))
def mapb(n):
    s='l' if n.endswith('.L') else 'r' if n.endswith('.R') else '';b=n.split('.')[0]
    if b.startswith(('upperarm','shoulder')):return s+'ua'
    if b.startswith('clavicle'):return s+'clav'
    if b.startswith('lowerarm'):return s+'fa'
    if b.startswith(('wrist','metacarpal')):return s+'ha'
    if b.startswith('finger'):q=b[6:].split('-');return f'{s}f{q[0]}{q[1]}'
    if b.startswith('upperleg'):return s+'th'
    if b.startswith('lowerleg'):return s+'sh'
    if b.startswith(('foot','toe')):return s+'ft'
    if b.startswith('neck'):return 'neck'
    if b.startswith('breast'):return 'chest'
    if b in('root','pelvis') or b.startswith('pelvis'):return 'pelvis'
    if b.startswith('spine'):return {'05':'pelvis','04':'spine','03':'spine','02':'chest','01':'chest'}.get(b[5:],'chest')
    return 'head'
import os
wf=[f for f in('gen/in/default_weights.mhw',) if os.path.getsize(f)>1e5]
print('weights',wf)
if wf:
    for b,l in json.load(open(wf[0]))['weights'].items():
        for i,w in l:W[i,BI[mapb(b)]]+=w
else:raise SystemExit('need weights')
W/=np.maximum(W.sum(1,keepdims=True),1e-9)
# ---- palm side: where the relaxed fingers already lean
PALM={};FD={}
for s in'lr':
    w,k,t=J(s+'-hand'),J(s+'-finger-3-1'),J(s+'-finger-3-4');d=nrm(k-w);x=t-k;PALM[s]=nrm(x-d*(x@d));FD[s]=d
# ---------- mesh accumulator
PL,TR,LE,CL,MA,EX,BK,GL=range(8)
class Geo:
    def __init__(s):s.p=[];s.tris=0
    def add(s,vs,fs,mat,w,uv=None,flat=False,edge=None,two=False):
        vs=np.asarray(vs,float).reshape(-1,3);T=[]
        for f in fs:
            for i in range(1,len(f)-1):T.append((f[0],f[i],f[i+1]))
        if not T:return
        T=np.array(T);a=np.linalg.norm(np.cross(vs[T[:,1]]-vs[T[:,0]],vs[T[:,2]]-vs[T[:,0]]),axis=1);T=T[a>1e-10]
        if not len(T):return
        uv=np.asarray(uv,float) if uv is not None else np.c_[vs[:,0]+vs[:,2]*.7,vs[:,1]]
        edge=np.zeros(len(vs)) if edge is None else np.asarray(edge,float)
        if isinstance(w,str):ww=np.zeros((len(vs),len(BONES)));ww[:,BI[w]]=1
        elif isinstance(w,dict):
            ww=np.zeros((len(vs),len(BONES)))
            for k_,x in w.items():ww[:,BI[k_]]=x
        else:ww=w
        if flat:vs,uv,edge,ww=vs[T.ravel()],uv[T.ravel()],edge[T.ravel()],ww[T.ravel()];T=np.arange(len(vs)).reshape(-1,3)
        n=np.zeros_like(vs);fn=np.cross(vs[T[:,1]]-vs[T[:,0]],vs[T[:,2]]-vs[T[:,0]])
        for k_ in range(3):np.add.at(n,T[:,k_],fn)
        n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
        s.p.append([vs,n,uv,np.full(len(vs),mat),edge,ww,T]);s.tris+=len(T)
    def merged(s):
        o=0;R=[[] for _ in range(7)]
        for p in s.p:
            for k_ in range(6):R[k_].append(p[k_])
            R[6].append(p[6]+o);o+=len(p[0])
        return [np.concatenate(r) for r in R]
def skinw(pts,drop=()):
    """follow the body under this point"""
    from mathutils.kdtree import KDTree
    global _kd
    if '_kd' not in globals():
        _kd=KDTree(len(bi))
        for i,v in enumerate(V[bi]):_kd.insert(tuple(v),i)
        _kd.balance()
    out=np.zeros((len(pts),len(BONES)))
    for i,p in enumerate(pts):
        for _,j_,d in _kd.find_n(tuple(p),5):out[i]+=W[bi[j_]]/(d+.01)
    return out/out.sum(1,keepdims=True)
def tube(G,pts,r,mat,w,n=5,closed=False,taper=None,up=None,edge=.85,flatk=1):
    pts=np.asarray(pts,float);m=len(pts)
    if m<2:return
    vs=[];uv=[];L=0;u=None
    for i in range(m):
        a=pts[(i-1)%m if closed else max(i-1,0)];b=pts[(i+1)%m if closed else min(i+1,m-1)];d=nrm(b-a)
        if u is None:u=nrm(np.cross(d,up if up is not None else (A3(0,1,0) if abs(d[1])<.9 else A3(1,0,0))))
        else:u=nrm(u-d*(u@d))
        v=np.cross(d,u);rr=r*(taper(i/(m-1)) if taper else 1)
        if i:L+=np.linalg.norm(pts[i]-pts[i-1])
        for k_ in range(n+1):t=k_/n*2*pi;vs.append(pts[i]+(u*cs(t)+v*sn(t)*flatk)*rr);uv.append((k_/n*2*pi*r,L))
    N=n+1;fs=[]
    for i in range(m if closed else m-1):
        j_=(i+1)%m
        for k_ in range(n):fs.append((i*N+k_,i*N+k_+1,j_*N+k_+1,j_*N+k_))
    if isinstance(w,np.ndarray):w=np.repeat(w,N,0)
    G.add(vs,fs,mat,w,uv,edge=np.full(len(vs),edge))
def loops(fs):
    cnt={}
    for f in fs:
        for i in range(len(f)):
            a,b=f[i],f[(i+1)%len(f)];k_=(min(a,b),max(a,b));cnt[k_]=cnt.get(k_,0)+1
    adj={}
    for (a,b),c in cnt.items():
        if c==1:adj.setdefault(a,[]).append(b);adj.setdefault(b,[]).append(a)
    out=[];seen=set()
    for st in adj:
        if st in seen:continue
        l=[st];seen.add(st);cur=st;prev=None
        while True:
            nx=[x for x in adj[cur] if x!=prev and x not in seen]
            if not nx:break
            prev,cur=cur,nx[0];seen.add(cur);l.append(cur)
        out.append((l,l[0] in adj[l[-1]] and len(l)>2))
    return out
def rivet(G,ps,ns,r,mat,w,h=.75):
    vs=[];fs=[];ed=[]
    for p,n in zip(ps,ns):
        n=nrm(n);a=nrm(np.cross(n,A3(.3,1,.2)));b=np.cross(n,a);o=len(vs)
        for k_ in range(6):t=k_/6*2*pi;vs.append(p+(a*cs(t)+b*sn(t))*r-n*r*.2)
        for k_ in range(6):t=k_/6*2*pi;vs.append(p+(a*cs(t)+b*sn(t))*r*.62+n*r*h*.75)
        vs.append(p+n*r*h)
        for k_ in range(6):q=(k_+1)%6;fs+=[(o+k_,o+q,o+6+q,o+6+k_),(o+6+k_,o+6+q,o+12)]
    if vs:
        if isinstance(w,np.ndarray):w=np.repeat(w,13,0)
        G.add(vs,fs,mat,w,edge=np.full(len(vs),.6))
def loft(G,P0,P1,w,off=.01,t=(0,1),ang=(-180,180),nt=8,na=28,front=(0,0,1),cap=.3,prof=None,rim=.0028,rimm=TR,riv=0,mat=PL,smo=2,radii=None,top=None,bot=None,Us=None,As=None,cut=None,tree=None,ret=False,rivr=.0042,uvs=1,minr=None,outer=False):
    """wrap a plate round a limb. P0->P1 axis, angle 0 faces `front`"""
    P0,P1=A3(*P0),A3(*P1);L=np.linalg.norm(P1-P0);a=(P1-P0)/L;f=A3(*front);f=nrm(f-a*(f@a));s=np.cross(a,f)
    full=ang[1]-ang[0]>=359.9;An=np.radians(np.linspace(ang[0],ang[1],na+1)) if As is None else np.array(As);Uu=np.linspace(0,1,nt+1) if Us is None else np.array(Us)
    m,n=len(Uu),len(An);R=np.zeros((m,n));TT=np.zeros((m,n));tr=tree or bvh
    for i,u in enumerate(Uu):
        for j_,an in enumerate(An):
            t0=bot(an) if bot else t[0];t1=top(an) if top else t[1];tt=t0+(t1-t0)*u;TT[i,j_]=tt;d=f*cs(an)+s*sn(an);o=P0+a*L*tt
            if radii and not minr:R[i,j_]=radii(tt,an);continue
            if outer:
                h=tr.ray_cast(tuple(o+d*cap),tuple(-d),cap);ok_=h[0] is not None;q=cap-h[3] if ok_ else 0;h=(ok_,)
            else:h=tr.ray_cast(tuple(o),tuple(d),cap);q=min(h[3] if h[0] else cap,cap)
            R[i,j_]=q if not radii else max(radii(tt,an),q+minr if h[0] else 0)
    if outer: # grow over noses and chins so nothing pokes through
        for _ in range(2):q=np.c_[R[:,-2],R,R[:,1]] if full else np.pad(R,((0,0),(1,1)),'edge');q=np.pad(q,((1,1),(0,0)),'edge');R=np.maximum(R,np.maximum(np.maximum(q[1:-1,:-2],q[1:-1,2:]),np.maximum(q[:-2,1:-1],q[2:,1:-1]))*.985*(TT<(.66 if radii else 9)))
        if radii and minr:
            q=np.c_[R[:,-2],R,R[:,1]] if full else np.pad(R,((0,0),(1,1)),'edge');R=np.maximum(R*.97,(q[:,:-2]+q[:,1:-1]*2+q[:,2:])/4)
    if not radii:
        for _ in range(smo):
            q=np.c_[R[:,-2],R,R[:,1]] if full else np.pad(R,((0,0),(1,1)),'edge');R=(q[:,:-2]+q[:,1:-1]*2+q[:,2:])/4
            q=np.pad(R,((1,1),(0,0)),'edge');R=(q[:-2]+q[1:-1]*2+q[2:])/4
    P=np.zeros((m,n,3));N=np.zeros((m,n,3));uv=np.zeros((m,n,2));ed=np.zeros((m,n));Rm=max(.02,R.mean())
    for i,u in enumerate(Uu):
        for j_,an in enumerate(An):
            d=f*cs(an)+s*sn(an);e=off(u,an) if callable(off) else off;ax=0
            if prof:
                q=prof(u,an)
                if isinstance(q,tuple):e+=q[0];ax=q[1]
                else:e+=q
            P[i,j_]=P0+a*(L*TT[i,j_]+ax)+d*(R[i,j_]+e);N[i,j_]=d;uv[i,j_]=(an*Rm*uvs,TT[i,j_]*L*uvs)
    if full:P[:,-1]=P[:,0]
    vs=P.reshape(-1,3);F=[(i*n+j_,i*n+j_+1,(i+1)*n+j_+1,(i+1)*n+j_) for i in range(m-1) for j_ in range(n-1) if not(cut and cut((Uu[i]+Uu[i+1])/2,(An[j_]+An[j_+1])/2))]
    # weld the seam normal by giving both columns the same geometry
    ww=w(vs,TT.ravel()) if callable(w) else w
    G.add(vs,F,mat,ww,uv.reshape(-1,2),edge=ed.ravel())
    if full and G.p and len(G.p[-1][1])==m*n:
        nn=G.p[-1][1].reshape(m,n,3);q=nn[:,0]+nn[:,-1];q/=np.maximum(np.linalg.norm(q,axis=1,keepdims=True),1e-9);nn[:,0]=nn[:,-1]=q
    if rim:
        W2=[(i*n+(0 if full and j_==n-1 else j_)) for i in range(m) for j_ in range(n)];F2=[tuple(W2[k_] for k_ in fc) for fc in F]
        for l,c in loops(F2):
            if len(l)>2:tube(G,vs[l],rim*(1 if rim>.002 else 1.15),rimm,ww[l] if isinstance(ww,np.ndarray) else ww,closed=c,n=4 if rim>.002 else 3)
    if riv:
        ps,ns,ix=[],[],[]
        for i in((1,m-2) if riv>=2 else (m-2,)):
            for j_ in range(1 if not full else 0,n-1,max(1,int(round((n-1)/(riv%100 if riv>=3 else 8))))):
                if cut and cut(Uu[i],An[j_]):continue
                ps.append(P[i,j_]+N[i,j_]*.001);ns.append(N[i,j_]);ix.append(i*n+j_)
        rivet(G,ps,ns,rivr,rimm,ww[ix] if isinstance(ww,np.ndarray) else ww)
    if ret:return P,N
def spikeh(G,base,d,L,r,mat,w,n=7,seg=5,bend=None,ridge=0,power=.9):
    base,d=A3(*base),nrm(d);b=A3(*bend) if bend is not None else 0
    pts=[base+d*L*(k_/seg)+b*(k_/seg)**2 for k_ in range(seg+1)]
    tube(G,pts,r,mat,w,n,taper=lambda t:max(.03,(1-t)**power*(1+ridge*(int(round(t*seg))%2))),edge=.5)
def sheet(G,rows,mat,w,edge=.0025,thick=None,rimm=TR,uvs=1):
    """grid of points -> plate with a rolled edge"""
    P=np.asarray(rows,float);m,n=P.shape[:2];vs=P.reshape(-1,3);F=[(i*n+j_,i*n+j_+1,(i+1)*n+j_+1,(i+1)*n+j_) for i in range(m-1) for j_ in range(n-1)]
    uv=np.zeros((m,n,2));uv[1:,:,1]=np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=2),0);uv[:,1:,0]=np.cumsum(np.linalg.norm(np.diff(P,axis=1),axis=2),1)
    ww=w(vs) if callable(w) else w;G.add(vs,F,mat,ww,uv.reshape(-1,2)*uvs)
    if edge:
        l=[j_ for j_ in range(n)]+[i*n+n-1 for i in range(1,m)]+[(m-1)*n+j_ for j_ in range(n-2,-1,-1)]+[i*n for i in range(m-2,0,-1)]
        q=[l[0]]
        for k_ in l[1:]:
            if np.linalg.norm(vs[k_]-vs[q[-1]])>.0015:q.append(k_)
        tube(G,vs[q],edge,rimm,ww[q] if isinstance(ww,np.ndarray) else ww,closed=True,n=4)
def ball(G,c,r,mat,w,n=10,m=7,sc=(1,1,1),edge=.3):
    vs=[c+A3(sn(pi*i/m)*cs(2*pi*k_/n),cs(pi*i/m),sn(pi*i/m)*sn(2*pi*k_/n))*r*A3(*sc) for i in range(m+1) for k_ in range(n+1)]
    G.add(vs,[(i*(n+1)+k_,i*(n+1)+k_+1,(i+1)*(n+1)+k_+1,(i+1)*(n+1)+k_) for i in range(m) for k_ in range(n)],mat,w,edge=np.full(len(vs),edge))
_hm=None
def face(G,c,h,mat,w,skull=True,depth=1.0,R=None,glow=False,crop=.0):
    """a relief carved from the real head: h = height in metres. skull=True hollows it out"""
    global _hm
    hid=[i for i in bi if W[i,BI['head']]>.5];top=V[hid][:,1].max();L_=V[sorted(grp['helper-l-eye'])].mean(0);R_=V[sorted(grp['helper-r-eye'])].mean(0);ey=L_[1];zf=L_[2];y0=ey-.108
    ok={i for i in hid if V[i][1]>y0 and V[i][2]>zf-.125+crop};fc=[f for f in bf if all(i in ok for i in f)];us=sorted({i for f in fc for i in f});rm={v:i for i,v in enumerate(us)};P=V[us].copy();mt=np.zeros(len(P))
    if skull:
        for E_ in(L_,R_):
            r=np.hypot((P[:,0]-E_[0]*1.02)/1.12,P[:,1]-E_[1]);g_=np.exp(-(r/.0205)**4);P[:,2]-=g_*.026*(P[:,2]>zf-.03);mt=np.maximum(mt,(r<.0165)*(P[:,2]>zf-.05))
            b_=np.exp(-((P[:,1]-E_[1]-.026)/.010)**2-((P[:,0]-E_[0])/.026)**2);P[:,2]+=b_*.005
            sg=np.sign(E_[0]);ck=np.exp(-((P[:,1]-E_[1]+.058)/.022)**2-((P[:,0]-sg*.047)/.020)**2);P[:,2]-=ck*.020;P[:,0]-=sg*ck*.010
            zy=np.exp(-((P[:,1]-E_[1]+.028)/.010)**2-((P[:,0]-sg*.050)/.020)**2);P[:,2]+=zy*.006;P[:,0]+=sg*zy*.004
        ns=np.exp(-((P[:,1]-ey+.034)/.020)**2-(P[:,0]/.015)**2);zl=zf+.006;P[:,2]=np.where(ns>.25,P[:,2]*(1-ns)+(zl-.010)*ns,P[:,2]);tri=(abs(P[:,0])<.0115*np.clip((ey-.014-P[:,1])/.026,0,1))&(P[:,1]<ey-.014)&(P[:,1]>ey-.043)&(P[:,2]>zf-.03);mt=np.maximum(mt,tri)
        lp=np.exp(-((P[:,1]-ey+.066)/.013)**2-(P[:,0]/.026)**2);P[:,2]-=lp*.008
    o=A3(0,ey-.010,zf-.055);k=h/(top-y0);Q=(P-o)*k*A3(1,1,depth);R=np.eye(3) if R is None else R
    tr_=lambda q:c+(np.asarray(q)@R.T)
    F0=[[rm[i] for i in f] for f in fc];dark=[f for f in F0 if mt[f].mean()>.6];lite=[f for f in F0 if mt[f].mean()<=.6]
    for fs,m in((lite,mat),(dark,BK)):
        u_=sorted({i for f in fs for i in f})
        if u_:r2={v:i for i,v in enumerate(u_)};G.add(tr_(Q[u_]),[[r2[i] for i in f] for f in fs],m,w)
    cv=lambda x,y,z:tr_([(A3(x,y,z)-o)*k*A3(1,1,depth)])[0]
    if skull:
        for yy,sgn in((ey-.0615,1),(ey-.0735,-1)):
            for q in range(-4,5):
                x=q*.0061;z=zf+.0145-34*x*x;a=cv(x,yy+.004*sgn,z-.004);b=cv(x,yy-.0055*sgn,z);tube(G,[a,(a+b)/2,b],.0034*k,mat,w,n=5,taper=lambda t:1-.25*t,edge=.3)
    if glow:
        for E_ in(L_,R_):ball(G,cv(E_[0],E_[1],zf-.012),.0052*k,GL,w,6,4)
def finish(G,path,occ_body=False,extra=None,ao_d=.11,rays=26,nobone=False):
    v,n,uv,mt,ed,ww,T=G.merged()
    tv=[tuple(x) for x in v];tf=[tuple(map(int,x)) for x in T]
    if occ_body:
        o=len(tv);tv+=[tuple(x) for x in V];tf+=[tuple(i+o for i in f) for f in bf]
    tree=BVHTree.FromPolygons(tv,tf);rs=np.random.RandomState(1);D=[]
    for i in range(rays):z=1-(i+.5)/rays;a=i*2.39996;r=math.sqrt(1-z*z);D.append((r*cs(a),r*sn(a),z))
    D=np.array(D);ao=np.ones(len(v));cast=tree.ray_cast
    key={};
    for i in range(len(v)):
        k_=tuple(np.round(np.r_[v[i]*2000,n[i]*8]).astype(int))
        if k_ in key:ao[i]=ao[key[k_]];continue
        key[k_]=i;z=n[i];x=nrm(np.cross(z,A3(.31,.9,.2)));y=np.cross(z,x);dd=D@np.array([x,y,z]);o=tuple(v[i]+z*.0016);s=0.
        for d in dd:
            h=cast(o,tuple(d),ao_d)
            if h[0]:s+=1-h[3]/ao_d
        ao[i]=1-s/rays
    # convexity -> worn edges
    cur=np.zeros(len(v));c=np.zeros(len(v))
    for a,b in((0,1),(1,2),(2,0)):
        for p,q in((a,b),(b,a)):
            e=v[T[:,q]]-v[T[:,p]];l=np.linalg.norm(e,axis=1)+1e-9;np.add.at(cur,T[:,p],-(e*n[T[:,p]]).sum(1)/l);np.add.at(c,T[:,p],1)
    ed=np.clip(np.maximum(ed,np.clip(cur/np.maximum(c,1)*3.2-.18,0,1)),0,1)
    lo,hi=v.min(0),v.max(0);sc=max((hi-lo).max(),1e-6)
    pq=np.round((v-lo)/sc*65535).astype('<u2');nq=np.round(n*127).astype('i1');ul=np.abs(uv).max()+1e-6;uq=np.round(uv/ul*32767).astype('<i2')
    c4=np.c_[np.round(ao*255),np.round(ed*255),mt,np.zeros(len(v))].astype('u1')
    ix=np.argsort(-ww,1)[:,:4];wt=np.take_along_axis(ww,ix,1);wt/=np.maximum(wt.sum(1,keepdims=True),1e-9);wq=np.round(wt*255).astype(int);wq[:,0]+=255-wq.sum(1)
    blob=pq.tobytes()+uq.tobytes()+T.astype('<u2' if len(v)<65536 else '<u4').tobytes()+nq.tobytes()+c4.tobytes()+(b'' if nobone else ix.astype('u1').tobytes()+wq.astype('u1').tobytes())
    o=dict(nv=len(v),nt=len(T),lo=lo.round(5).tolist(),sc=float(sc),ul=float(ul),sk=0 if nobone else 1,z=base64.b64encode(gzip.compress(blob,9)).decode(),**(extra or {}))
    json.dump(o,open(path,'w'),separators=(',',':'));return len(v),len(T),len(o['z'])//1024
