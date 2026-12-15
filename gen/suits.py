import sys
from core import *
nk,pel=J('neck'),J('pelvis');T0,T1=A3(0,pel[1],-.005),A3(0,nk[1],-.012);HT=T1[1]-T0[1]
def blendw(names):return {k_:v for k_,v in names.items()}
def chain(a,b,y0,y1): # blend two bones by height
    def w(vs,t=None):
        o=np.zeros((len(vs),len(BONES)));k_=np.array([sst(y0,y1,v[1]) for v in vs]);o[:,BI[a]]=1-k_;o[:,BI[b]]=k_;return o
    return w
def hipw(k_): # skirts: side follows its thigh helper
    def w(vs,t=None):
        o=np.zeros((len(vs),len(BONES)))
        for i,v in enumerate(vs):
            d=min(1,max(0,(T0[1]+.10-v[1])/.22))*k_;r=sst(-.05,.05,v[0]);o[i,BI['lts']]=d*r;o[i,BI['rts']]=d*(1-r);o[i,BI['pelvis']]=1-d
        return o
    return w
trunk=chain('spine','chest',1.16,1.30)
def ease(an):return abs(cs(an))
TOP=lambda an,hi=.955,lo=.60:lo+(hi-lo)*sst(.12,.80,ease(an))-(.035*gz(an,0,.45))
def tiles(G,P0,P1,w,off,t,rows,cols,ang=(-180,180),kind='scale',mat=PL,cap=.18,top=None,front=(0,0,1),smo=3,size=1.25,tw=None,rad=None):
    """rows of individual overlapping scales"""
    P0,P1=A3(*P0),A3(*P1);L=np.linalg.norm(P1-P0);a=(P1-P0)/L;f=A3(*front);f=nrm(f-a*(f@a));s=np.cross(a,f);A=np.radians(np.linspace(ang[0],ang[1],cols+1))
    T=np.linspace(t[0],t[1],rows);R=np.zeros((rows,cols+1))
    for i,tt in enumerate(T):
        for j_,an in enumerate(A):o=P0+a*L*tt;d=f*cs(an)+s*sn(an);h=bvh.ray_cast(tuple(o),tuple(d),cap) if not rad else bvh.ray_cast(tuple(o+d*cap),tuple(-d),cap);R[i,j_]=min(h[3] if h[0] else cap,cap) if not rad else max(rad(tt,an),cap-h[3] if h[0] else 0)
    full=ang[1]-ang[0]>359
    for _ in range(smo):
        q=np.c_[R[:,-2],R,R[:,1]] if full else np.pad(R,((0,0),(1,1)),'edge');R=(q[:,:-2]+q[:,1:-1]*2+q[:,2:])/4;q=np.pad(R,((1,1),(0,0)),'edge');R=(q[:-2]+q[1:-1]*2+q[2:])/4
    dt=(t[1]-t[0])/(rows-1)*L;vs=[];fs=[];ed=[]
    for i,tt in enumerate(T):
        for j_ in range(cols):
            an=(A[j_]+A[j_+1])/2+(.5*(A[1]-A[0]) if i%2 else 0)
            if top and tt>top(an):continue
            r=(R[i,j_]+R[i,j_+1])/2+(off(tt) if callable(off) else off);hw=(A[1]-A[0])*r*.56;d=f*cs(an)+s*sn(an);tn=np.cross(a,d);c=P0+a*L*tt+d*r;h=dt*size;o=len(vs)
            if kind=='scale':q=[(-1,.5,0),(1,.5,0),(-1,-.15,.5),(0,.1,.9),(1,-.15,.5),(0,-.72,.55)];fc=[(0,3,1),(0,2,3),(1,3,4),(2,5,3),(3,5,4)]
            elif kind=='spike':q=[(-1,.5,0),(1,.5,0),(-.8,-.2,.5),(0,0,1.8),(.8,-.2,.5),(0,-1.1,1.2)];fc=[(0,3,1),(0,2,3),(1,3,4),(2,5,3),(3,5,4)]
            else:q=[(-.94,.55,0),(.94,.55,0),(-.94,-.5,.55),(0,.5,.5),(.94,-.5,.55),(0,-.5,1)];fc=[(0,2,5,3),(1,3,5,4)]
            for x,y,z in q:vs.append(c+tn*x*hw+a*y*h+d*(z*.008));ed.append(.75 if y<0 else 0)
            fs+=[tuple(o+k_ for k_ in q_) for q_ in fc]
    vs=np.array(vs);G.add(vs,fs,mat,(w(vs) if callable(w) else w),flat=True,edge=ed)
def fur(G,pts,ns,L,w,mat=EX,seed=1,dens=1,droop=.6,r=.007):
    rs=np.random.RandomState(seed)
    for p,n in zip(pts,ns):
        l=L*(.6+.7*rs.rand());n=nrm(nrm(n)+(rs.rand(3)-.5)*.9);ps=[p-n*.006]
        for k_ in range(1,4):ps.append(p+n*l*k_/3+A3(0,-droop*l*(k_/3)**2,0))
        tube(G,ps,r*(.7+.6*rs.rand()),mat,w,n=3,taper=lambda t:max(.02,1-t**1.4),edge=.2)
def torso(G,p):
    k_=p['chest'];kl=p.get('keel',.02);fl=p.get('fl',0);tr=p.get('rim',.0032)
    def pr(u,an):
        f=max(0,cs(an));e=kl*gz(an,0,.30)*gz(u,.5,.55)+.016*f*gz(u,.55,.3)
        if fl:e+=.0075*abs(sn(an*fl))**.6*(1-u*.6)*(.3+f)
        return e
    ch=dict(cap=.178,smo=4)
    if k_ in('plate','gothic','ribbed'):
        if k_=='ribbed':
            def pr2(u,an):return pr(u,an)+.007*abs(sn(u*pi*6))
        loft(G,T0,T1,trunk,.016,top=lambda an:TOP(an),t=(.32,.95),nt=15,na=48,prof=pr if k_!='ribbed' else pr2,rim=tr*1.15,riv=26 if p.get('riv') else 0,**ch)
        n=p.get('lames',3)
        for q in range(n):loft(G,T0,T1,'spine',.019+.0035*q,(.315-.065*q-.03,.40-.065*q),nt=3,na=44,prof=lambda u,an:kl*.7*gz(an,0,.28)+.006*(1-u),rim=tr*.8,**ch)
        if k_=='gothic': # pointed second plate
            loft(G,T0,T1,trunk,.022,ang=(-95,95),bot=lambda an:.33,top=lambda an:.50+.26*max(0,cs(an))**5+.03*abs(sn(an*4)),nt=10,na=36,prof=pr,rim=tr,**ch)
    elif k_=='muscle':
        loft(G,T0,T1,trunk,.011,top=lambda an:TOP(an),t=(.10,.95),nt=26,na=60,cap=.178,smo=1,rim=tr*1.2,prof=lambda u,an:.010*gz(an,0,.12)*0)
    elif k_=='anima':
        for q in range(8):
            t0=.16+.085*q;loft(G,T0,T1,trunk,.016+.0022*(8-q)*.5,bot=lambda an,t0=t0:min(t0,TOP(an)-.03),top=lambda an,t0=t0:min(t0+.125,TOP(an)),nt=3,na=44,prof=lambda u,an:kl*gz(an,0,.22)+.007*(1-u),rim=tr*.8,riv=14 if q%2 else 0,**ch)
        loft(G,T0,T1,trunk,.017,t=(.80,.95),top=lambda an:TOP(an),bot=lambda an:min(.80,TOP(an)-.04),nt=4,na=44,rim=tr,**ch)
    elif k_ in('brig','leather','mail','hide'):
        m={'brig':CL,'leather':LE,'mail':MA,'hide':LE}[k_]
        loft(G,T0,T1,trunk,.010,t=(.0,.95),top=lambda an:TOP(an,.955,.66),nt=20,na=52,cap=.178,smo=1 if k_!='brig' else 2,rim=tr*.8,rimm=LE if k_!='mail' else MA,mat=m)
        if k_=='brig':
            for q in range(9):
                P,N=loft(Geo(),T0,T1,'chest',.0105,(.04+.085*q,.05+.085*q),nt=1,na=30,cap=.178,smo=2,rim=0,ret=True);ps=[(a,b) for a,b,an in zip(P[0],N[0],np.linspace(-pi,pi,31)) if .04+.085*q<TOP(an,.93,.60)]
                pv=np.array([x[0] for x in ps]);rivet(G,pv,[x[1] for x in ps],.0062,TR,trunk(pv))
        if k_ in('leather','hide'):
            for sg in(-1,1):
                P=[A3(sg*(.15-.27*u),T0[1]+HT*(.92-.72*u),0) for u in np.linspace(0,1,14)];q=[]
                for pnt in P:h=bvh.ray_cast((pnt[0],pnt[1],.5),(0,0,-1));q.append(A3(pnt[0],pnt[1],(h[0].z if h[0] else .1)+.020))
                w0=trunk(np.array(q));sheet(G,[[a+A3(sg*.016,.016,0),a+A3(0,0,.004),a-A3(sg*.016,.016,0)] for a in q],LE,trunk,edge=.0018,rimm=TR)
    elif k_ in('scale','lamel','dragon'):
        loft(G,T0,T1,trunk,.007,t=(.0,.95),top=lambda an:TOP(an),nt=12,na=40,cap=.178,smo=2,rim=0,mat=LE)
        tiles(G,T0,T1,trunk,.013,(.02,.93),17,30,kind={'scale':'scale','lamel':'lam','dragon':'spike'}[k_],top=lambda an:TOP(an)-.02)
    elif k_=='bone':
        loft(G,T0,T1,trunk,.008,t=(.0,.95),top=lambda an:TOP(an),nt=18,na=48,cap=.178,smo=1,rim=.003,mat=LE)
        for sg in(-1,1):
            for q in range(7):
                ps=[]
                for u in np.linspace(0,1,12):
                    an=sg*(.06+2.5*u);y=.80-.075*q-.11*sn(u*pi)*.8+.04*u;d=A3(sn(an),0,cs(an));o=T0+A3(0,HT*y,0);h=bvh.ray_cast(tuple(o),tuple(d),.178);ps.append(o+d*((h[3] if h[0] else .178)+.018))
                tube(G,ps,.0105,EX,trunk(np.array(ps)),n=6,taper=lambda t:1-.45*t)
        ps=[]
        for u in np.linspace(0,1,9):o=T0+A3(0,HT*(.88-.5*u),0);h=bvh.ray_cast(tuple(o),(0,0,1),.3);ps.append(o+A3(0,0,h[3]+.02))
        tube(G,ps,.017,EX,trunk(np.array(ps)),n=6,taper=lambda t:1-.4*t,flatk=.6)
    if p.get('placket'): # raised centre plate with device
        loft(G,T0,T1,trunk,.026,ang=(-38,38),bot=lambda an:.40+.25*abs(an),top=lambda an:.88-.22*abs(an),nt=8,na=14,prof=pr,rim=tr*1.2,**ch)
    if p.get('gem'):
        o=T0+A3(0,HT*.74,0);h=bvh.ray_cast(tuple(o),(0,0,1),.3);c=o+A3(0,0,h[3]+.022+kl);ball(G,c,.024,GL,'chest',8,5,(1,1.25,.55));tube(G,[c+A3(.029*cs(a),.036*sn(a),-.004) for a in np.linspace(0,2*pi,17)[:-1]],.006,TR,'chest',closed=True)
        for q in range(6):a=q/6*2*pi+.52;spikeh(G,c+A3(.030*cs(a),.036*sn(a),-.004),(cs(a),sn(a),.1),.045,.008,TR,'chest',4,3)
    if p.get('runes'):
        for sg in(-1,1):
            for q in range(3):
                ps=[]
                for u in np.linspace(0,1,9):an=sg*(.15+.7*u);o=T0+A3(0,HT*(.84-.10*q+.06*u),0);d=A3(sn(an),0,cs(an));h=bvh.ray_cast(tuple(o),tuple(d),.178);ps.append(o+d*((h[3] if h[0] else .178)+.0185+pr(.6,an)))
                tube(G,ps,.0032,GL,trunk(np.array(ps)),n=4)
    if p.get('sun'):
        o=T0+A3(0,HT*.72,0);h=bvh.ray_cast(tuple(o),(0,0,1),.3);c=o+A3(0,0,h[3]+.020+kl*.8);ball(G,c,.030,TR,'chest',12,6,(1,1,.35))
        for q in range(16):
            a=q/16*2*pi;L_=.075 if q%2 else .052;d=A3(cs(a),sn(a),0);t_=A3(-sn(a),cs(a),0);b=c+d*.03;tip=c+d*(.03+L_)+A3(0,0,-.35*(L_*abs(cs(a)))-.004);G.add([b+t_*.008,b-t_*.008,tip,b+A3(0,0,.007)],[(0,3,2),(1,2,3)],TR,'chest',flat=True,edge=[.5]*4)
def collar(G,p):
    k_=p.get('collar','gorget');H_=J('head')
    if k_=='mail':loft(G,nk-A3(0,.07,0),H_,chain('chest','neck',nk[1]-.06,nk[1]+.01),.012,(0,.98),nt=8,na=30,cap=.16,smo=3,mat=MA,rim=.003,rimm=MA,prof=lambda u,an:.02*(1-u)**2);return
    for q in range(3 if k_!='low' else 1):loft(G,nk-A3(0,.04,.005),H_,'chest' if q==0 else 'neck',.013+.011*(2-q),(.0+.24*q,.34+.25*q),nt=4,na=30,cap=.12 if not q else .09,prof=lambda u,an,q=q:.024*(1-u)**2*(1 if q==0 else .3),smo=3,rim=.0028,riv=12 if q==0 else 0)
    if k_=='high':
        loft(G,nk-A3(0,.02,.005),H_,'chest',.040,(.05,.92),ang=(68,292),nt=6,na=26,cap=.085,smo=4,prof=lambda u,an:.030*u**1.5,rim=.004)
    if k_=='fur' or p.get('mantle'):
        P,N=loft(Geo(),nk-A3(0,.05,.0),H_,'chest',.030,(-.25,.50),nt=5,na=34,cap=.20,smo=4,rim=0,ret=True,prof=lambda u,an:.055*(1-u))
        fur(G,P.reshape(-1,3),N.reshape(-1,3)+A3(0,.25,0),.085,'chest',r=.011,seed=3);loft(G,nk-A3(0,.05,0),H_,'chest',.020,(-.25,.5),nt=4,na=26,cap=.2,smo=4,rim=0,mat=LE,prof=lambda u,an:.05*(1-u))
def hipR(fl):
    return lambda t,an:(1/math.sqrt((sn(an)/.188)**2+(cs(an)/(.150 if cs(an)>0 else .158))**2))*(1+fl*max(0,-t))
def skirt(G,p):
    k_=p.get('skirt','fauld');tr=p.get('rim',.0032);n=p.get('nf',4)
    if 'belt' not in p or p['belt']:loft(G,T0,T1,'pelvis',.030 if k_!='mail' else .022,(.115,.175),nt=2,na=40,cap=.18,mat=LE,rim=.0018,rimm=LE,smo=5);c=T0+A3(0,HT*.145,0);h=bvh.ray_cast(tuple(c),(0,0,1),.3);c=c+A3(0,0,h[3]+.036);tube(G,[c+A3(x*.026,y*.026,0) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],.0048,TR,'pelvis',closed=True);tube(G,[c+A3(0,-.026,.002),c+A3(0,.026,.002)],.0034,TR,'pelvis')
    if k_ in('fauld','long'):
        for q in range(n):loft(G,T0,T1,hipw(.55),.024,(.10-.075*q-.05,.155-.075*q),nt=3,na=44,cap=.2,prof=lambda u,an,q=q:.009*q+.014*(1-u)+.010*gz(an,0,.3),rim=tr*.85,smo=5,riv=18 if q%2==0 else 0)
    if k_ in('mail','long'):loft(G,T0,T1,hipw(.9),.020,(-.48 if k_=='mail' else -.5,.10),nt=10,na=48,cap=.3,mat=MA,rim=.003,rimm=MA,radii=hipR(.30),minr=.012,outer=True,prof=lambda u,an:.007*sn(an*9)*(1-u))
    if k_=='pter':
        for q in range(16):
            a=q/16*360-180+11;loft(G,T0,T1,hipw(.8),.026+(.003 if q%2 else 0),(-.40,.12),ang=(a-13,a+10),nt=5,na=3,cap=.3,radii=hipR(.30),minr=.012,outer=True,mat=LE,rim=.0016,rimm=TR if p.get('ptr') else LE,prof=lambda u,an:.03*(1-u),riv=3)
    if k_=='scale':
        loft(G,T0,T1,hipw(.85),.018,(-.36,.10),nt=6,na=36,cap=.3,radii=hipR(.30),minr=.010,outer=True,mat=LE,rim=0);tiles(G,T0,T1,hipw(.85),lambda t:.030,(-.34,.10),8,32,cap=.3,smo=1,rad=hipR(.30),kind=p.get('tile','scale'))
    if p.get('robe'): # torn cloth panels front and back
        for a0,ln in((0,p['robe']),(180,p['robe']*1.05)):
            rs=np.random.RandomState(int(p['robe']*100)+a0);nx,nz=10,12;w_=.105;e=[rs.rand()*.10 if p.get('torn',1) else 0 for _ in range(nx+1)];rows=[]
            for j_ in range(nz+1):
                v=j_/nz;r=[]
                for i in range(nx+1):
                    u=i/nx*2-1;y=T0[1]+HT*.115-(ln-e[i]*(1 if i%2 else .3))*v;z=(p.get('rz',.155)+(.030 if k_ in('mail','long') else .012 if k_=='pter' else 0)*min(1,v*5)+.045*v+.010*sn(u*7+v*2)*(.3+v));x=u*w_*(1+.35*v);r.append(A3(x,y,z) if a0==0 else A3(-x,y,-z-.0))
                rows.append(r)
            def ww(vs,t=None):
                o=np.zeros((len(vs),len(BONES)))
                for i,v in enumerate(vs):d=min(1,max(0,(T0[1]+.08-v[1])/.35))*(.62 if a0==0 else .3);r=sst(-.11,.11,v[0]);o[i,BI['lts']]=d*r;o[i,BI['rts']]=d*(1-r);o[i,BI['pelvis']]=1-d
                return o
            sheet(G,rows,CL,ww,edge=.0016 if not p.get('torn',1) else 0,rimm=TR)
def tasset(G,p,s,sg):
    k_=p.get('tasset');
    if not k_:return
    Hp,K=J(s+'-upper-leg'),J(s+'-knee');fr=A3(sg*.42,0,1);L_=p.get('tl',.42);tr=p.get('rim',.0032)
    W_={s+'ts':.75,'pelvis':.25}
    if k_=='plate':loft(G,Hp+A3(0,.03,0),K,W_,.050,ang=(-58,58),front=fr,bot=lambda a:-.02,top=lambda a:L_-.10*abs(a)**1.6,nt=8,na=16,cap=.12,prof=lambda u,an:.012*u+.012*gz(an,0,.2)+(.004*abs(sn(an*6)) if p.get('fl') else 0),smo=5,rim=tr,riv=8)
    if k_=='lames':
        for q in range(4):loft(G,Hp+A3(0,.03,0),K,W_,.046+.003*(4-q),ang=(-60,60),front=fr,t=(-.02+.105*q,.12+.105*q),nt=2,na=14,cap=.12,prof=lambda u,an:.010*u+.010*gz(an,0,.2),smo=5,rim=tr*.85,riv=7)
    if k_=='leaf':
        for q in range(3):loft(G,Hp+A3(0,.03,0),K,W_,.044+.006*(3-q),ang=(-62+10*q,62-10*q),front=fr,bot=lambda a:-.02,top=lambda a,q=q:(.20+.13*q)-.16*abs(a)**1.2,nt=5,na=14,cap=.12,prof=lambda u,an:.012*u+.014*gz(an,0,.16),smo=5,rim=tr)
def pauldron(G,p,s,sg,k_):
    S,E=J(s+'-shoulder'),J(s+'-elbow');d=nrm(E-S);ax=S-d*.085;fr=nrm(A3(sg,.55,0));tr=p.get('rim',.0032);b=p.get('pb',1.1);C,U=s+'pd',s+'ua'
    def wq(q,n):t=q/max(1,n-1);return {C:1-t*.75,U:t*.75}
    def cap_(r=.03,ext=.30,na=26,mat=PL):loft(G,ax,E,{C:1},.022+.030*b,bot=lambda a:-.03-.055*abs(a)**1.2*.5,top=lambda a:ext,ang=(-116,116),front=fr,nt=7,na=na,cap=.088,smo=5,prof=lambda u,an:(r*u**3*b-.055*(1-u)**2.2+(.005*abs(sn(an*5)) if p.get('fl') else 0),0),rim=tr*1.25,riv=14,mat=mat)
    def lame(q,n,u0,L_=.135,off=.02,m=PL,tip=0):loft(G,ax,E,wq(q+1,n+1),off+.006*(n-q)*b,ang=(-114,114),front=fr,bot=lambda a:u0,top=lambda a:u0+L_+tip*max(0,cs(a*.8))**4,nt=3,na=22,cap=.088,smo=5,prof=lambda u,an:.012*u**2*b,rim=tr*.9,riv=10,mat=m)
    if k_=='lames':
        cap_()
        for q in range(4):lame(q,4,.17+.10*q)
    if k_=='spaul':
        cap_(.012,.24)
        for q in range(2):lame(q,2,.17+.11*q,off=.015)
    if k_=='dome':
        c=S+A3(sg*.018,.012,0);vs=[];n=26;m=8
        ud=nrm(A3(sg*.75,.66,0));x=nrm(np.cross(ud,A3(0,0,1)));y=np.cross(ud,x);rows=[]
        for i in range(m+1):
            ph=i/m*1.72;r=.112*b**.55;rows.append([c+(ud*cs(ph)*.92+(x*cs(t)*1.02+y*sn(t)*1.1)*sn(ph))*r for t in np.linspace(0,2*pi,n+1)])
        vs=np.array(rows).reshape(-1,3);N=n+1;G.add(vs,[(i*N+q,i*N+q+1,(i+1)*N+q+1,(i+1)*N+q) for i in range(m) for q in range(n)],PL,C,uv=[(q/n*.6,i/m*.2) for i in range(m+1) for q in range(N)]);tube(G,rows[-1][:-1],tr*1.5,TR,C,closed=True);tube(G,rows[5][:-1],tr*.8,TR,C,closed=True)
        rivet(G,[c+ud*.92*.112*b**.55],[ud],.016,TR,C)
        for q in range(3):lame(q,3,.20+.10*q)
    if k_=='leaf':
        for q in range(4):loft(G,ax,E,wq(q,5),.030+.011*(4-q)*b,ang=(-105+8*q,105-8*q),front=fr,bot=lambda a:-.04+.09*q-.03*abs(a),top=lambda a,q=q:.12+.11*q+.15*max(0,cs(a*1.1))**5,nt=5,na=24,cap=.088,smo=5,prof=lambda u,an:(.034*u**2*b-.03*(1-u)**2*(q==0)+.012*gz(an,0,.12)),rim=tr)
    if k_=='spike':
        cap_()
        for q in range(3):lame(q,3,.18+.11*q)
        P,N=loft(Geo(),ax,E,C,.022+.030*b,(.02,.26),ang=(-70,70),front=fr,nt=3,na=6,cap=.088,smo=5,rim=0,ret=True)
        for i,j_,L_ in((0,3,.13),(1,2,.10),(1,4,.10),(2,3,.12),(1,1,.07),(1,5,.07)):spikeh(G,P[i,j_]-N[i,j_]*.012,nrm(N[i,j_]+A3(0,.35,0)),L_*b,.016,TR,C,7,5,bend=A3(0,.03,0))
    if k_=='wing':
        cap_()
        for q in range(3):lame(q,3,.18+.11*q)
        for q in range(4): # swept blades rooted under the cap
            rows=[];b0=S+A3(sg*(.030+.018*q),.060-.012*q,-.045+.02*q)
            for u in np.linspace(0,1,8):
                w_=(.030*(1-u**2.4)+.001);c=b0+A3(sg*(.10+.03*q)*u,(.17-.035*q)*u*b,-.05*u-.03*u*u);wv=nrm(A3(sg*.80,-.42,.55));rows.append([c-wv*w_,c+A3(sg*.004,.004,.010*(1-u)),c+wv*w_])
            sheet(G,rows,PL if q%2 else TR,C,edge=.0018)
    if k_=='square': # hanging board of lames
        cap_(.01,.20)
        for q in range(6):
            rows=[]
            for v in(0,1):
                y=S[1]-.005-.040*q-.048*v;rows.append([A3(S[0]+sg*(.085+.006*q+.010*v-.030*abs(x)**2),y,x*.105*b) for x in np.linspace(-1,1,9)])
            sheet(G,rows,PL,{C:.8-.1*q,U:.2+.1*q},edge=.0024);rivet(G,[r+A3(sg*.002,0,0) for r in rows[0][1::2]],[A3(sg,0,0)]*4,.0038,TR,{C:.8-.1*q,U:.2+.1*q})
    if k_=='scale':
        loft(G,ax,E,{C:.7,U:.3},.018,(-.05,.55),ang=(-120,120),front=fr,nt=5,na=18,cap=.088,smo=5,mat=LE,rim=.002,rimm=LE);tiles(G,ax,E,{C:.7,U:.3},lambda t:.028+.012*(1-t),(.0,.56),8,13,(-112,112),front=fr,cap=.088,smo=5,kind=p.get('tile','scale'),size=-1.25)
    if k_=='fur':
        loft(G,ax,E,{C:1},.02,(-.06,.34),ang=(-125,125),front=fr,nt=5,na=18,cap=.088,smo=5,mat=LE,rim=0);P,N=loft(Geo(),ax,E,C,.018,(-.06,.36),ang=(-118,118),front=fr,nt=6,na=20,cap=.088,smo=5,rim=0,ret=True);fur(G,P.reshape(-1,3),N.reshape(-1,3),.08*b,{C:1},r=.011,seed=5)
    if k_=='mail':loft(G,ax,E,{C:.6,U:.4},.018,(-.06,.60),ang=(-125,125),front=fr,nt=7,na=22,cap=.088,smo=4,mat=MA,rim=.003,rimm=MA)
    if k_=='skull': # beast face shoulder
        cap_()
        for q in range(2):lame(q,2,.2+.11*q)
        P,N=loft(Geo(),ax,E,C,.022+.030*b,(.0,.28),ang=(-60,60),front=fr,nt=4,na=4,cap=.088,smo=5,rim=0,ret=True);c,n_=P[2,2],N[2,2];dn=nrm(d);z=A3(0,0,1);Rm=np.array([z*-sg,-dn,nrm(np.cross(z*-sg,-dn))]).T;Rm[:,2]*=1 if Rm[:,2]@n_>0 else -1;Rm[:,0]=np.cross(Rm[:,1],Rm[:,2]);face(G,c-n_*.004,.135,EX,C,True,1.0,Rm)
        for q in(-1,1):spikeh(G,c+z*q*.034-dn*.040+n_*.01,nrm(z*q+n_*.6-dn*.6),.085,.012,EX,C,6,5,bend=-dn*.05)
    if p.get('haute') and k_ not in('square','fur','mail','scale'):
        rows=[]
        for q in np.linspace(-1,1,11):h=.092*b*(1-.5*abs(q));pp=S+A3(sg*-.010,.062+.02*cs(q),.10*q);rows.append([pp+A3(sg*.022,-.02,0),pp+A3(sg*.004,h*.5,0),pp+A3(sg*.024,h,0)])
        sheet(G,rows,PL,s+'clav',edge=tr)
def cop(G,c,d,o,w,r,fan=(),spike=0,tr=.003,disc=0,n=16):
    d=nrm(d);o=A3(*o);o=nrm(o-d*(o@d));sd=np.cross(d,o);rows=[]
    for i in range(6):
        ph=i/5*pi/2;rows.append([c+o*(r*.92*cs(ph)+.010*gz(sn(t),0,.25)*sn(ph*2))+(d*cs(t)*1.18+sd*sn(t))*r*sn(ph)*(1+.15*abs(cs(t))) for t in np.linspace(0,2*pi,n+1)])
    N=n+1;G.add(np.array(rows).reshape(-1,3),[(i*N+q,i*N+q+1,(i+1)*N+q+1,(i+1)*N+q) for i in range(5) for q in range(n)],PL,w);tube(G,rows[-1][:-1],tr,TR,w,closed=True)
    for zz in fan:
        R=[]
        for t in np.linspace(-1.3,1.3,11):
            h=r*(1+.42*cs(t*2.2));q=c+sd*zz*r*.90+o*r*.10;R.append([q+(d*sn(t)-o*cs(t)*.25)*r*.3,q+(d*sn(t)-o*cs(t)*.75)*h*.75+sd*zz*.012,q+(d*sn(t)-o*cs(t)*.95)*h*1.1+sd*zz*.024])
        sheet(G,R,PL,w,edge=tr*.9)
    if disc:
        for zz in fan or(-1,1):
            q=c+sd*zz*r*1.02;tube(G,[q+(d*cs(t)+o*sn(t))*r*.62 for t in np.linspace(0,2*pi,15)[:-1]],.005,TR,w,closed=True);rivet(G,[q],[sd*zz],r*.5,PL,w,.35)
    if spike:spikeh(G,c+o*r*.80,nrm(o-d*.15),spike,r*.34,TR,w,7,5,bend=-d*.02)
    else:rivet(G,[c+o*r*.95],[o],.009,TR,w)
def armf(G,p,s,sg):
    S,E,H=J(s+'-shoulder'),J(s+'-elbow'),J(s+'-hand');k_=p.get('arm','plate');tr=p.get('rim',.0032);U,F,EL,HA=s+'ua',s+'fa',s+'el',s+'ha';bk=A3(sg*.45,0,-1)
    m=p.get('sleeve',MA) # padded or mail sleeve under everything
    loft(G,S-nrm(E-S)*.06,E,skinw,.007,(.0,1.02),nt=10,na=20,cap=.09,smo=2,mat=m,rim=0);loft(G,E,H,skinw,.007,(-.02,1.0),nt=8,na=18,cap=.08,smo=2,mat=m,rim=0)
    if k_ in('plate','flute','spike','fin','half'):
        fl=.004 if k_=='flute' else 0;pf=lambda u,an:.005*gz(u,0,.2)+.005*gz(u,1,.2)+fl*abs(sn(an*5))
        if k_!='half':loft(G,S,E,U,.013,(.48,.86),nt=5,na=22,cap=.085,prof=pf,smo=3,riv=10,rim=tr*.8)
        cop(G,E,H-S,bk,EL,.055,(-1,1) if k_!='half' else (),.07 if k_=='spike' else 0,tr,n=14)
        loft(G,E,H,F,.011,(.20,.93),nt=8,na=26,cap=.075,prof=lambda u,an:.006*gz(u,0,.15)+.004*gz(an,0,.3)+fl*abs(sn(an*6)),smo=3,riv=10,rim=tr*.8)
        if k_=='fin':
            for q in range(3):
                b=E+(H-E)*(.30+.18*q);d=nrm(H-E);o=nrm(bk-d*(bk@d));R=[[b+d*(x*.03)+o*.030,b+d*(x*.018-.045)+o*(.055+.0*q),b+d*(x*.003-.085)+o*(.085-.012*q)] for x in(-1,0,1)];sheet(G,R,PL,F,edge=.002)
    if k_=='splint':
        for A_,B_,bn,t in((S,E,U,(.45,.88)),(E,H,F,(.12,.92))):
            loft(G,A_,B_,bn,.010,t,nt=3,na=18,cap=.085,smo=3,mat=LE,rim=.002,rimm=LE)
            for q in range(7):a=q/7*360-180;loft(G,A_,B_,bn,.014,(t[0]+.03,t[1]-.03),ang=(a-17,a+17),nt=2,na=2,cap=.085,smo=2,rim=.0016,riv=3)
        cop(G,E,H-S,bk,EL,.050,(),0,tr,n=12)
    if k_=='leather':
        loft(G,E,H,F,.011,(.15,.95),nt=6,na=22,cap=.075,smo=2,mat=LE,rim=.0025)
        for q in range(4):loft(G,E,H,F,.0135,(.24+.18*q,.29+.18*q),nt=1,na=18,cap=.075,smo=2,mat=LE,rim=.0014,rimm=TR)
    if k_=='scale':tiles(G,E,H,F,.013,(.12,.92),8,12,cap=.08,smo=3,kind=p.get('tile','scale'));cop(G,E,H-S,bk,EL,.052,(),.06 if p.get('tile')=='spike' else 0,tr,n=12)
    if k_=='wrap':
        for q in range(9):loft(G,E,H,F,.010+.002*(q%2),(.10+.092*q,.10+.092*q+.10),nt=1,na=16,cap=.075,smo=2,mat=CL,rim=0,front=(cs(q),sn(q)*.3,1))
    # gauntlet: cuff, hand plates, every finger segment rigid to its own bone
    cf=p.get('cuff',1);g_=p.get('glove','plate');gm=LE
    if cf:loft(G,E,H,F,.017,(.66,1.03),nt=6,na=26,cap=.065,prof=lambda u,an:.034*(1-u)**1.8*cf,smo=4,rim=tr,riv=12,mat=PL if g_!='leather' else LE)
    hv=[i for i in bi if (W[i,BI[HA]]+sum(W[i,BI[f'{s}f{f}{q}']] for f in range(1,6) for q in(1,2,3)))>.5];hs=set(hv);hf=[f for f in bf if all(i in hs for i in f)];us=sorted({i for f in hf for i in f});rm={v:i for i,v in enumerate(us)}
    vn=np.zeros_like(V)
    for f in hf:
        n_=np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[0]])
        for i in f:vn[i]+=n_
    vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9);G.add(V[us]+vn[us]*(.0012 if g_!='leather' else .0030),[[rm[i] for i in f] for f in hf],gm,W[us])
    i1,i5,m1=J(s+'-finger-2-1'),J(s+'-finger-5-1'),J(s+'-finger-3-1');bv=-PALM[s]
    if g_!='leather':
        for q in range(3):loft(G,H,m1,HA,.0075+.0015*(3-q),(-.05+.33*q,.40+.33*q),ang=(-92,92),nt=3,na=14,front=bv,cap=.052,smo=3,rim=.0017)
        for f in range(2,6):
            kn=J(f'{s}-finger-{f}-1')
            if g_=='claw' or p.get('knuck'):rivet(G,[kn+bv*.013],[bv],.0075,TR,HA,1.0)
        for f in range(1,6):
            for q in range(1,4):
                a,b=J(f'{s}-finger-{f}-{q}'),J(f'{s}-finger-{f}-{q+1}');fb=bv if f>1 else nrm(np.cross(nrm(b-a),np.cross(bv,nrm(b-a)))+.0)
                h=lambda t,an:.0088-.0008*q+(.0012 if f==1 else 0)-.0006*(f==5)
                loft(G,a,b,f'{s}f{f}{q}',.0046,(-.06,.90 if q<3 else 1.12),ang=(-88,88),front=fb,nt=2,na=7,cap=.0118,smo=1,rim=.0009)
                if g_=='claw' and q==3:spikeh(G,b+fb*.002,nrm(nrm(b-a)-fb*.25),.030,.0055,TR,f'{s}f{f}{q}',5,3)
def legf(G,p,s,sg):
    Hp,K,An=J(s+'-upper-leg'),J(s+'-knee'),J(s+'-ankle');k_=p.get('leg','plate');tr=p.get('rim',.0032);TH,SH,KN,FT=s+'th',s+'sh',s+'kn',s+'ft';m=p.get('hose',MA)
    loft(G,Hp+A3(0,.02,0),K,skinw,.007,(-.02,1.02),nt=12,na=22,cap=.13,smo=2,mat=m,rim=0);loft(G,K,An,skinw,.007,(-.02,1.0),nt=10,na=20,cap=.09,smo=2,mat=m,rim=0)
    kr=p.get('knee','fan')
    if k_ in('plate','flute','half'):
        fl=.004 if k_=='flute' else 0
        if k_!='half':loft(G,Hp,K,TH,.014,(.20,.88),nt=8,na=26,cap=.125,prof=lambda u,an:.010*gz(an,0,.25)+.006*gz(u,1,.15)+fl*abs(sn(an*6)),smo=4,riv=12,rim=tr*.85)
        loft(G,Hp,K,TH,.021,(.80,.91),ang=(-95,95),nt=2,na=18,cap=.1,smo=4,rim=tr*.8)
        loft(G,K,An,SH,.012,(.12,1.0),nt=12,na=26,cap=.085,prof=lambda u,an:.012*gz(an,0,.22)+.010*gz(u,1,.10)+fl*abs(sn(an*5)),smo=3,riv=12,rim=tr*.85);loft(G,K,An,SH,.021,(.06,.19),ang=(-95,95),nt=2,na=18,cap=.1,smo=4,rim=tr*.8)
    if k_=='splint':
        for A_,B_,bn,t in((Hp,K,TH,(.25,.86)),(K,An,SH,(.16,.95))):
            loft(G,A_,B_,bn,.010,t,nt=4,na=20,cap=.125,smo=3,mat=LE,rim=.002,rimm=LE)
            for q in range(8):a=q/8*360-180;loft(G,A_,B_,bn,.0145,(t[0]+.03,t[1]-.03),ang=(a-15,a+15),nt=3,na=2,cap=.125,smo=2,rim=.0018,riv=3)
    if k_=='scale':tiles(G,Hp,K,TH,.014,(.18,.90),11,16,cap=.125,smo=3,size=-1.25,kind=p.get('tile','scale'));tiles(G,K,An,SH,.014,(.14,.96),11,14,cap=.09,smo=3,size=-1.25,kind=p.get('tile','scale'))
    if k_ in('leather','wrap'):
        for q in range(3):loft(G,Hp,K,TH,.0125,(.30+.18*q,.35+.18*q),nt=1,na=20,cap=.125,smo=2,mat=LE,rim=.0016,rimm=TR)
        if k_=='wrap':
            for q in range(10):loft(G,K,An,SH,.010+.002*(q%2),(.15+.083*q,.15+.083*q+.09),nt=1,na=16,cap=.09,smo=2,mat=CL,rim=0)
        else:
            loft(G,K,An,SH,.013,(.14,1.0),nt=9,na=24,cap=.09,smo=2,mat=LE,rim=.003,rimm=LE,prof=lambda u,an:.010*gz(u,0,.1))
            for q in range(4):loft(G,K,An,SH,.016,(.26+.18*q,.30+.18*q),nt=1,na=18,cap=.09,smo=2,mat=LE,rim=.0016,rimm=TR)
    if kr!='none':cop(G,K-A3(0,.006,0),An-Hp,(0,0,1),KN,.064,(1,-1) if kr=='fan2' else (sg,) if kr=='fan' else (),p.get('kspike',.07) if kr=='spike' else 0,tr,kr=='disc',n=16)
    # boot
    b_=p.get('boot','round');a0=A3(An[0],.045,An[2]-.035);t0=J(s+'-toe-2-3');a1=A3(t0[0],.024,t0[2]+.045)
    fv=[i for i in bi if W[i,BI[FT]]>.5];fs_=set(fv);ff=[f for f in bf if all(i in fs_ for i in f)];us=sorted({i for f in ff for i in f});rm={v:i for i,v in enumerate(us)};c=V[us].mean(0);q=V[us].copy();d=q-c;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9;q+=d*.007;q[:,1]=np.maximum(q[:,1],-.008);
    if b_!='strap':G.add(q,[[rm[i] for i in f] for f in ff],LE,W[us])
    if b_ in('round','point','claw'):
        for q in range(6):loft(G,a0,a1,FT,.011+.0014*(6-q),(.06+.155*q,.26+.155*q),ang=(-112,112),front=(0,1,0),nt=3,na=16,cap=.062,prof=lambda u,an,q=q:-.034*max(0,(q+u-4.8))**1.3,smo=3,rim=.0018)
        if b_=='point':spikeh(G,a1+A3(0,-.004,-.012),(0,.10,1),.11,.026,PL,FT,9,5,bend=A3(0,.02,0))
        if b_=='claw':
            for x in(-1,0,1):spikeh(G,a1+A3(x*.026,-.002,-.018),(x*.15,.05,1),.065,.012,TR,FT,6,4,bend=A3(0,-.018,0))
        loft(G,An+A3(0,.05,0),An-A3(0,.045,0),FT,.016,(.2,1.0),ang=(95,265),nt=3,na=12,cap=.075,smo=3,rim=.0018)
    if b_=='strap':
        loft(G,a0-A3(0,-.004,.035),a1,FT,.012,(0,1.16),front=(0,1,0),nt=16,na=24,cap=.066,mat=LE,rim=0,radii=lambda t,an:max(.0008,(.050-.008*abs(cs(an)))*math.sqrt(max(0,1-max(0,(t-.80)/.36)**2))),minr=None);loft(G,An+A3(0,.085,0),An-A3(0,.055,0),FT,.013,(0,1),nt=6,na=22,cap=.085,smo=5,mat=LE,rim=.0022,rimm=LE)
        for q in range(4):loft(G,a0,a1,FT,.012,(.20+.17*q,.28+.17*q),ang=(-112,112),front=(0,1,0),nt=1,na=12,cap=.062,smo=3,mat=LE,rim=.0015,rimm=TR)
D=lambda **k_:k_
# palette: plate, trim, leather, cloth, mail, extra, -, glow | rust, grime | engraved layers
SU=[
# --- grim steel
('Gravedigger\'s Rags',D(chest='leather',collar='mail',skirt='pter',pL='mail',arm='wrap',glove='leather',cuff=0,leg='wrap',knee='none',boot='strap',robe=.5,sleeve=CL,hose=CL),'#6b6a66 #57504a #3b291e #3a352b #55565a #7a6a50',.6,.8),
('Levy Brigandine',D(chest='brig',collar='mail',skirt='mail',pL='spaul',arm='leather',glove='leather',cuff=.6,leg='leather',knee='cop',boot='strap'),'#74777a #8a7a58 #3a281c #4a1f1a #5c5e62 #6e5c46',.5,.6),
('Barrow Mail',D(chest='mail',collar='mail',skirt='mail',pL='fur',arm='leather',glove='leather',cuff=0,leg='splint',knee='cop',boot='strap',mantle=1,robe=.42),'#6e7276 #5b5348 #35241a #2b2f2c #62666b #4a3a2c',.45,.6),
('Fallen Sergeant',D(chest='plate',keel=.012,lames=2,skirt='mail',pL='spaul',arm='half',glove='plate',cuff=.8,leg='half',knee='cop',boot='round',robe=.55),'#7c7f82 #5f5a50 #33231a #541a15 #595c60 #6e5c46',.55,.6),
('Gallows Plate',D(chest='plate',keel=.018,lames=2,riv=1,nf=3,tasset='plate',pL='lames',arm='plate',leg='plate',robe=.62),'#777a7c #4d4a43 #33211a #4d1512 #5a5c5e #6e5c46',.6,.6),
('Splinted Reaver',D(chest='anima',keel=.014,skirt='pter',pL='square',pb=.95,arm='splint',leg='splint',knee='disc',boot='strap',glove='plate',cuff=.7),'#6f7270 #7a6238 #2d1e16 #2c3a36 #54575a #6e5c46',.5,.6),
('Marsh Scalecoat',D(chest='scale',collar='mail',skirt='scale',pL='scale',arm='scale',glove='leather',cuff=.7,leg='leather',knee='cop',boot='strap',robe=.5),'#66736a #6e6a4e #2f271b #2d3327 #525a56 #6e5c46',.45,.6),
('Wolfsworn Harness',D(chest='hide',collar='fur',skirt='fauld',nf=2,tasset='lames',pL='fur',pR='lames',pb=1.15,arm='splint',leg='splint',knee='spike',kspike=.05,boot='strap',cuff=.8),'#6c6f73 #7b756a #3a2618 #332a20 #56595d #5a4a3a',.4,.6),
('Headsman\'s Iron',D(chest='ribbed',keel=.006,lames=2,skirt='long',nf=2,pL='dome',pR='spaul',pb=1.05,arm='plate',leg='half',knee='cop',boot='round',robe=.7,cuff=1.2),'#5d5e60 #4a3a30 #2a1b14 #3a0f0d #4a4c50 #6e5c46',.55,.7),
('Siegebreaker',D(chest='plate',keel=.034,lames=4,riv=1,nf=5,tasset='plate',tl=.5,pL='dome',pb=1.28,haute=1,arm='plate',leg='plate',knee='fan2',cuff=1.4,rim=.0045),'#7f8385 #5a554b #33231a #2b2f33 #5a5c5e #6e5c46',.35,.6),
# --- black iron
('Ashen Vigil',D(chest='plate',keel=.026,fl=7,skirt='fauld',nf=4,tasset='leaf',pL='lames',arm='flute',leg='flute',robe=.7),'#4a4c52 #6a6258 #1e1a18 #191a1f #3a3c42 #4c443a',.15,.4),
('Thornguard',D(chest='plate',keel=.034,riv=1,nf=4,tasset='plate',pL='spike',pb=1.2,haute=1,arm='spike',leg='plate',knee='spike',glove='claw',cuff=1.3,boot='claw',robe=.7),'#3e4046 #6f6558 #1c1614 #141417 #34363b #4c443a',.2,.45),
('Ossuary Plate',D(chest='bone',collar='high',skirt='pter',pL='skull',pb=1.1,arm='half',leg='half',knee='spike',glove='claw',cuff=.8,boot='claw',robe=.6),'#3b3a3c #5c4a3a #1d1714 #17120f #36363a #b5a98c',.3,.6),
('Drakehide',D(chest='dragon',tile='spike',collar='high',skirt='scale',pL='scale',pb=1.2,arm='scale',leg='scale',knee='spike',glove='claw',boot='claw',cuff=.9),'#2f3b38 #6b4a2c #1d1512 #20140f #333a3a #6a5a44',.1,.4),
('Raven Cuirass',D(chest='gothic',keel=.030,fl=0,nf=3,tasset='leaf',pL='leaf',pb=1.15,arm='fin',leg='plate',glove='claw',boot='point',robe=.75),'#34363f #51586a #17161b #14131a #32343b #4c443a',.05,.35),
('Furnace Heart',D(chest='plate',keel=.030,gem=1,runes=1,nf=4,tasset='plate',pL='dome',pb=1.2,haute=1,arm='plate',leg='plate',knee='fan2',cuff=1.3,rim=.004),'#413c3b #6a3a22 #1d1310 #1f0c08 #383535 #4c443a #000000 #ff5a18',.25,.5),
('Hollow King\'s Shell',D(chest='ribbed',keel=.026,collar='high',skirt='long',nf=3,pL='wing',pb=1.15,arm='fin',leg='flute',knee='spike',boot='point',robe=.8,glove='claw'),'#46474b #8a7a52 #1d1714 #221a2a #3b3d41 #4c443a',.15,.45),
('Blood Covenant',D(chest='muscle',collar='high',skirt='pter',ptr=1,pL='leaf',pb=1.1,arm='plate',leg='plate',knee='disc',robe=.8,cuff=1.2,runes=1),'#3a2a2c #7d3a2e #260f0e #4a0b0e #3a3033 #4c443a #000000 #ff2438',.05,.4),
('Widow\'s Carapace',D(chest='anima',keel=.030,collar='high',skirt='fauld',nf=5,tasset='leaf',pL='spike',pR='leaf',pb=1.25,arm='spike',leg='flute',knee='spike',glove='claw',boot='claw'),'#2c2d36 #57406a #17131a #1a1220 #30313a #4c443a',.05,.35),
('Oblivion Dreadplate',D(chest='gothic',keel=.040,lames=4,riv=1,collar='high',nf=5,tasset='plate',tl=.5,pL='spike',pb=1.42,haute=1,arm='spike',leg='plate',knee='spike',kspike=.10,glove='claw',boot='claw',robe=.85,cuff=1.5,rim=.0045,runes=1),'#26272b #55565c #141213 #0d0d10 #2b2c30 #4c443a #000000 #8a5cff',.08,.4),
# --- gilded
('Banneret\'s Harness',D(chest='plate',keel=.016,nf=3,tasset='lames',pL='spaul',arm='plate',leg='plate',robe=.6,torn=0),'#a2a7ab #a8843c #3a281c #1f3d4a #777a7e #6e5c46',.08,.35),
('Pilgrim Saint',D(chest='mail',collar='mail',skirt='mail',pL='spaul',arm='half',leg='half',knee='cop',robe=.95,torn=0,placket=1,glove='leather',cuff=.7),'#b3b4ae #b08a3e #4a3524 #a59c86 #8a8d90 #6e5c46',.06,.4),
('Fluted Gothic',D(chest='gothic',keel=.024,fl=8,nf=4,tasset='leaf',pL='leaf',pb=1.0,arm='flute',leg='flute',knee='fan2',boot='point',cuff=1.2),'#b4babf #9a9a92 #33231a #2a2f38 #7c8084 #6e5c46',.03,.3),
('Lion of Vale',D(chest='muscle',collar='low',skirt='pter',ptr=1,pL='dome',pb=1.1,arm='plate',leg='half',knee='disc',sun=1,boot='strap',cuff=1.1,hose=CL),'#b88a3e #d9b45e #55301c #5a1512 #777a7e #6e5c46',.02,.35),
('Storm Marshal',D(chest='plate',keel=.028,placket=1,nf=4,tasset='plate',pL='wing',pb=1.1,arm='fin',leg='plate',knee='fan2',robe=.7,torn=0,cuff=1.3,gem=1),'#8f9ba6 #c2a052 #2d2320 #14304a #707880 #6e5c46 #000000 #7fd4ff',.02,.3),
('Tidewarden Scale',D(chest='scale',collar='high',skirt='scale',pL='leaf',pb=1.15,arm='fin',leg='scale',knee='fan2',boot='point',cuff=1.2,gem=1),'#5d8a8c #c9a44e #26312e #123a40 #5c7476 #6e5c46 #000000 #58ffe0',.04,.3),
('Gilded Sentinel',D(chest='plate',keel=.030,fl=5,lames=4,nf=5,tasset='leaf',pL='lames',pb=1.35,haute=1,arm='plate',leg='plate',knee='fan2',robe=.75,torn=0,cuff=1.4,rim=.0044),'#a4a9ae #c99a3e #33231a #16333d #7c8084 #6e5c46',.02,.3),
('Sunforged Regalia',D(chest='gothic',keel=.026,collar='high',sun=1,nf=4,tasset='plate',pL='dome',pb=1.3,haute=1,arm='flute',leg='flute',knee='disc',robe=.9,torn=0,cuff=1.4,rim=.0046,runes=1),'#c79a45 #f0d489 #55301c #7a1f16 #8a8170 #6e5c46 #000000 #ffc94a',.0,.28),
('Seraph Plate',D(chest='plate',keel=.034,fl=6,collar='high',nf=5,tasset='leaf',tl=.5,pL='wing',pb=1.4,haute=1,arm='fin',leg='flute',knee='fan2',boot='point',robe=1.0,torn=0,cuff=1.4,gem=1),'#d3d4d0 #d8b45c #4a3a2c #d2c8ae #9a9da0 #6e5c46 #000000 #fff0b8',.0,.22),
('Last King\'s Panoply',D(chest='gothic',keel=.040,fl=9,lames=4,collar='high',placket=1,nf=5,tasset='leaf',tl=.54,pL='wing',pR='dome',pb=1.5,haute=1,arm='fin',leg='flute',knee='spike',kspike=.09,boot='point',robe=1.0,torn=0,cuff=1.6,gem=1,runes=1,rim=.0048),'#6d7076 #e0b452 #2a1c18 #3a0d16 #6c7076 #6e5c46 #000000 #ffd870',.0,.28)]
def lift(h,i):
    if i>=20:return '#%02x%02x%02x'%tuple(int(int(h[k:k+2],16)*.80) for k in(1,3,5))
    if i<10:return h
    v=[int(h[k:k+2],16) for k in(1,3,5)];m=sum(v)/3;return '#%02x%02x%02x'%tuple(int(min(255,max(0,(m+(x-m)*1.25)*[1.75,1.3,1.5,1.5,1.35,1.5,1.7,1.5,1.55,1.15][i-10]))) for x in v)
def build(i):
    n,p,pal,rust,gr=SU[i];random.seed(i);np.random.seed(i);G=Geo();torso(G,p);collar(G,p);skirt(G,p)
    for s,sg in(('l',1),('r',-1)):
        tasset(G,p,s,sg);pauldron(G,p,s,sg,p['pL'] if s=='l' else p.get('pR',p['pL']));armf(G,p,s,sg);legf(G,p,s,sg)
    return finish(G,f'pub/d/armor{i}.json',True,dict(name=n,c=[lift(x,i) if q==0 else x for q,x in enumerate(pal.split())],rust=rust,grime=gr,eng=1 if i>=20 else 0,ham=1 if i in(3,4,8,12) else 0))
if __name__=='__main__':
    for i in (range(30) if len(sys.argv)<2 else map(int,sys.argv[1].split(','))):print(i,SU[i][0],build(i),flush=True)
