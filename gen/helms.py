import sys
from core import *
hv=V[[i for i in bi if W[i,BI['head']]>.5]];crown=hv[:,1].max();cz=(hv[hv[:,1]>crown-.12][:,2].max()+hv[hv[:,1]>crown-.12][:,2].min())/2;Hj=J('head');Y0=Hj[1]-.05;YT=crown+.020;C=A3(0,crown-.095,cz)
P0,P1=A3(0,Y0,cz),A3(0,YT,cz);LH=YT-Y0
def dome(u,k=.55,p=2.1):return 1 if u<k else max(0.0,1-((u-k)/(1-k))**p)**(1/p)
eye_u=(V[sorted(grp['helper-l-eye'])][:,1].mean()-Y0)/LH;print('eye u',round(eye_u,3),'cz',cz,'LH',LH)
class H:
    def __init__(s,G,r,mat=PL,y1=YT,u0=0,u1=1,us=None,As=None,cut=None,ang=(-180,180),rim=.0034,riv=0,nt=22,na=48,w='head',top=None,bot=None,minr=.008,prof=None,rimm=TR,off=0):
        s.r=r;Us=us
        if Us is None:Us=list(np.linspace(0,1,nt+1)**(.9))
        s.P,s.N=loft(G,P0,P1,w,off,t=(u0,u1),ang=ang,nt=nt,na=na,cap=.16,radii=r,minr=minr,outer=True,Us=Us,As=As,cut=cut,rim=rim,riv=riv,mat=mat,top=top,bot=bot,ret=True,prof=prof,rimm=rimm)
        s.t=BVHTree.FromPolygons([tuple(v) for v in s.P.reshape(-1,3)],[(i*s.P.shape[1]+j,i*s.P.shape[1]+j+1,(i+1)*s.P.shape[1]+j+1,(i+1)*s.P.shape[1]+j) for i in range(s.P.shape[0]-1) for j in range(s.P.shape[1]-1)])
    def at(s,d,o=None):
        """true point + normal on this shell in a direction, so add-ons are rooted in it"""
        o=C if o is None else o;d=nrm(d);h=s.t.ray_cast(tuple(o+d*.4),tuple(-d),.4)
        if not h[0]:return o+d*.11,d
        n=np.array(h[1]);n=n if n@d>0 else -n;return np.array(h[0]),n
def grid(a,b,xs): # columns that land exactly on opening edges
    out=[];pts=sorted(set([a,b]+list(xs)))
    for p,q in zip(pts,pts[1:]):n=max(1,int(round((q-p)/.17)));out+=[p+(q-p)*k/n for k in range(n)]
    return out+[b]
def sym(*x):return [v for q in x for v in(q,-q)]
def coif(G,mat=MA,face=True,neck=True):
    """mail hood that follows the skull, leaving the eyes open"""
    a=.72;us=sorted(set(list(np.linspace(0,1,17))+[eye_u-.10,eye_u+.10]))
    h=H(G,lambda t,an:0,mat,us=us,As=grid(-pi,pi,sym(a)),cut=(lambda u,an:eye_u-.10<u<eye_u+.10 and abs(an)<a) if face else None,minr=.006,rim=.0022,rimm=LE,y1=YT)
    if neck:loft(G,nk0-A3(0,.06,0),Hj+A3(0,.0,0),'neck',.010,(0,1.1),nt=5,na=26,cap=.12,smo=3,mat=mat,rim=0,prof=lambda u,an:.03*(1-u)**2)
    return h
nk0=J('neck')
def horn(G,h,d,kind,L=.2,r=.024,mat=EX):
    p,n=h.at(d);sg=1 if d[0]>0 else -1;b=p-n*.016;up=A3(0,1,0);o=A3(sg,0,0)
    f={'bull':lambda t:o*.62*sn(t*1.9)+up*(1.05*t*t-.10*t)+A3(0,0,.25*t),'demon':lambda t:n*.35*t+up*(1.15*t)+A3(0,0,-.55*t*t)+o*.25*sn(t*2.6),'fwd':lambda t:n*.55*sn(t*2)+up*.35*t*t+A3(0,0,.85*t*t+.1*t),
       'back':lambda t:n*.30*t+up*(.75*t-.15*t*t)+A3(0,0,-1.0*t*t),'up':lambda t:n*.25*sn(t*2.4)+up*1.1*t,'down':lambda t:o*.55*sn(t*2.1)-up*(.75*t*t)+A3(0,0,.45*t),
       'ram':lambda t:o*(.16+.30*t)+A3(0,.40*sn(t*6.6+.9)*(1-.45*t)-.30,.42*-cs(t*6.6+.9)*(1-.45*t)+.0)+A3(0,0,.24)}[kind]
    N=18 if kind=='ram' else 12;z=f(0);pts=[b+(f(k/N)-z)*L for k in range(N+1)]
    tube(G,pts,r,mat,'head',n=8,taper=lambda t:max(.04,(1-t)**.75)*(1+.07*(int(round(t*N))%2)),edge=.35)
    tube(G,[p+(nrm(np.cross(n,A3(.2,.3,1)))*cs(a)+nrm(np.cross(n,np.cross(n,A3(.2,.3,1))))*sn(a))*r*1.12+n*.002 for a in np.linspace(0,2*pi,13)[:-1]],.0042,TR,'head',closed=True,n=4)
def antler(G,h,d,L=.30):
    p,n=h.at(d);sg=1 if d[0]>0 else -1;f=lambda t:p-n*.016+(A3(sg*.55*sn(t*2.2),1.0*t,-.45*t+.35*t*t))*L;pts=[f(k/10) for k in range(11)];tube(G,pts,.013,EX,'head',n=7,taper=lambda t:max(.15,1-t*.85),edge=.3)
    for t,l in((.22,.11),(.45,.13),(.66,.10),(.85,.06)):q=f(t);spikeh(G,q,nrm(A3(sg*.25,.8,.75-.5*t)),l*L/.28,.0085,EX,'head',6,4,bend=A3(0,.02,.0))
def wing(G,h,sg,L=.22,n=5,mat=None,up=1.0,rake=.75):
    p,nn=h.at(A3(sg,.02,-.10));x=A3(0,0,1);o=A3(sg,0,0)
    ball(G,p-o*.002,.030,TR,'head',12,6,(.42,1.1,1.1));rivet(G,[p+o*.011],[o],.012,PL,'head')
    for q in range(n): # every feather starts inside that boss
        l=L*(1-.15*q);a=(1.22*up-.27*q);dr=nrm(A3(sg*.20,sn(a),-cs(a)*rake));w=nrm(np.cross(dr,o));R=[];b=p-o*.004+o*.004*q
        for u in np.linspace(0,1,9):
            wd=.0235*(1-u**3)*(.75+.5*u)+.0010;c=b+dr*l*u+o*(.030*u*u)+A3(0,0,-.05*u*u*L/.2);R.append([c-w*wd,c+o*.0045*(1-u),c+w*wd*.8])
        sheet(G,R,mat if mat is not None else(TR if q%2==0 else PL),'head',edge=.0015)
def comb(G,h,prof,a0=-.9,a1=2.6,n=20,mat=PL,th=.004):
    """fin along the centre line; its foot is sunk into the shell"""
    L=[];R=[]
    for k in range(n+1):
        a=a0+(a1-a0)*k/n;d=A3(0,cs(a),-sn(a));p,_=h.at(d);t=k/n;L.append([p+A3(th,0,0)-d*.010,p+A3(th*.8,0,0)+d*prof(t)*.6,p+d*prof(t)]);R.append([p-A3(th,0,0)-d*.010,p-A3(th*.8,0,0)+d*prof(t)*.6,p+d*prof(t)])
    for S in(L,R):sheet(G,S,mat,'head',edge=0)
    tube(G,[q[2] for q in L],.0032,TR,'head',n=4)
def spikes(G,h,dirs,L,r=.010,mat=TR,bend=None):
    for d in dirs:p,n=h.at(d);spikeh(G,p-n*.010,n+A3(0,.25,0),L if not callable(L) else L(d),r,mat,'head',7,4,bend=bend)
def crown(G,h,u,n=10,hh=.05,kind='spike',mat=TR):
    y=Y0+u*LH;A=np.linspace(0,2*pi,n*3+1)[:-1];lo=[];hi=[]
    for k,a in enumerate(A):
        d=A3(sn(a),0,cs(a));q,_=h.at(d,A3(0,y,cz));q=q+d*.004;pk=(1 if k%3==0 else .12)*hh*(1+.5*(abs(a-0)<.1 or abs(a-2*pi)<.1));lo.append(q-A3(0,.016,0));hi.append(q+A3(0,.006+pk,0)+d*.012*(k%3==0))
    R=[lo+[lo[0]],[(a+b)/2 for a,b in zip(lo,hi)]+[(lo[0]+hi[0])/2],hi+[hi[0]]];sheet(G,R,mat,'head',edge=.0020);tube(G,lo,.0042,mat,'head',closed=True,n=5)
    rivet(G,[lo[k]+A3(sn(A[k]),0,cs(A[k]))*.004+A3(0,.011,0) for k in range(0,len(A),3)],[A3(sn(A[k]),.1,cs(A[k])) for k in range(0,len(A),3)],.0062,GL if kind=='gem' else PL,'head')
def plume(G,h,L=.22,n=60,mat=CL,mode='back'):
    rs=np.random.RandomState(2);p,nn=h.at(A3(0,1,-.45 if mode=='back' else -.1));tube(G,[p-nn*.01,p+nn*.028],.012,TR,'head',n=8)
    for q in range(n):
        a=rs.rand(3)-.5;f=nrm(A3(a[0]*.55,.9+.2*a[1],-.45+a[2]*.5));l=L*(.7+.5*rs.rand());pts=[p+nn*.018+f*l*t+A3(0,-1.25*l*t**2.4,-.75*l*t*t) for t in np.linspace(0,1,7)];tube(G,pts,.0052,mat,'head',n=3,taper=lambda t:(.5+1.3*sn(t*2.6))*max(.08,1-t**4),edge=.1,flatk=.35)
def mohawk(G,h,L=.07,mat=CL):
    rs=np.random.RandomState(4);A=np.linspace(-.75,2.3,64);foot=[]
    for a in A:
        d=A3(0,cs(a),-sn(a));p,_=h.at(d);foot.append(p)
        for x in(-1,1):tube(G,[p-d*.006+A3(x*.005,0,0),p+d*L*.55+A3(x*.007,0,0),p+d*L*(.9+.25*rs.rand())+A3(x*.003+(rs.rand()-.5)*.01,0,-.012)],.0058,mat,'head',n=3,taper=lambda t:1-.6*t,edge=.1)
    tube(G,foot,.0085,TR,'head',n=6)
def halo(G,h,r=.15,n=24,mat=TR,rays=.05,glow=0):
    p,_=h.at(A3(0,.25,-1));c=A3(0,C[1]+.045,p[2]-.018);tube(G,[p+A3(0,0,.012),c+A3(0,-.0,0)],.010,mat,'head',n=6)
    for x in(-1,1):tube(G,[c,c+A3(x*r*.98,0,0)],.005,mat,'head',n=5)
    tube(G,[c,c+A3(0,r*.98,0)],.005,mat,'head',n=5)
    tube(G,[c+A3(cs(a)*r,sn(a)*r,0) for a in np.linspace(0,2*pi,41)[:-1]],.0075,mat,'head',closed=True,n=6,flatk=1);tube(G,[c+A3(cs(a)*r*.82,sn(a)*r*.82,0) for a in np.linspace(0,2*pi,41)[:-1]],.0040,GL if glow else mat,'head',closed=True,n=5)
    for q in range(n):a=q/n*2*pi;d=A3(cs(a),sn(a),0);spikeh(G,c+d*(r-.004),d,rays*(1 if q%2 else 1.7),.0085,mat,'head',5,2)
def aventail(G,mat=MA,ln=.17):loft(G,A3(0,Y0-ln,cz-.015),A3(0,Y0+.065,cz),chainw,.018,(0,1),nt=8,na=34,cap=.30,smo=5,mat=mat,rim=.0028,rimm=mat if mat==MA else TR,prof=lambda u,an:(.004*sn(an*9))*(1-u),top=lambda an:1.0)
def chainw(vs,t=None):
    o=np.zeros((len(vs),len(BONES)));
    for i,v in enumerate(vs):k=sst(nk0[1]-.02,Hj[1]+.02,v[1]);q=sst(nk0[1]-.12,nk0[1]+.01,v[1]);o[i,BI['head']]=k;o[i,BI['neck']]=(1-k)*q;o[i,BI['chest']]=(1-k)*(1-q)
    return o
def breaths(G,h,u0=.16,rows=3,cols=6,both=True,r=.0042,da=.11,a0=.24,du=.06):
    for sg in((-1,1) if both else(1,)):
        ps,ns=[],[]
        for i in range(rows):
            for j in range(cols):a=sg*(a0+da*j+.05*(i%2));p,n=h.at(A3(sn(a),0,cs(a)),A3(0,Y0+(u0+du*i)*LH,cz));ps.append(p);ns.append(n)
        rivet(G,ps,ns,r,BK,'head',.15)
def eyes(G,h,u=None,x=.033,s=1.):
    for sg in(-1,1):c=A3(sg*x,Y0+(u or eye_u)*LH,cz);d=A3(sg*.12,0,1);p=c+A3(0,0,.088);G.add([p+A3(-.014*s,0,0),p+A3(0,.0042*s,.002),p+A3(.014*s,0,0),p+A3(0,-.0042*s,.002)],[(0,1,2,3)],GL,'head')
def band(G,h,a0,a1,u0,u1=None,r=.0042,mat=TR,n=18):
    u1=u0 if u1 is None else u1;tube(G,[h.at(A3(sn(a),0,cs(a)),A3(0,Y0+(u0+(u1-u0)*k/n)*LH,cz))[0] for k,a in enumerate(np.linspace(a0,a1,n+1))],r,mat,'head',n=5)
def ridge(G,h,a0=-1.2,a1=2.5,r=.0055,mat=TR):tube(G,[h.at(A3(0,cs(a),-sn(a)))[0] for a in np.linspace(a0,a1,30)],r,mat,'head',n=5)
E=eye_u
# ---- shells
def base(r0=.100,f=.022,b=.016,k=.55,p=2.1,pk=0,pkc=.36,taper=.12):
    return lambda t,an:max(.0015,((r0+f*max(0,cs(an))**2+b*max(0,-cs(an))+pk*gz(an,0,.30)*gz(t,pkc,.26))*dome(t,k,p)*(1-taper*max(0,.25-t)/.25)))
def closed(G,r,slit=(.05,.85),sh=.030,rise=.03,vert=0,riv=14,rim=.0034,nt=24,na=46,u0=-.02):
    a,b=slit;U=lambda t:(t-u0)/(1-u0);e0,e1=U(E-sh*.5),U(E+sh*.5);us=sorted(set([0]+list(np.linspace(0,e0,9))+[e1]+list(np.linspace(e1,1,15))));vs=sym(a,b) if a else sym(b)
    if vert:vs+=sym(vert);
    def cut(u,an):
        if e0<u<e1 and a<abs(an)<b:return True
        return bool(vert) and abs(an)<vert and U(.02)<u<e0
    return H(G,r,us=us,As=grid(-pi,pi,vs),cut=cut,u0=u0,riv=riv,rim=rim,prof=lambda u,an:0)
def openface(G,r,u_=.66,a=.95,cheek=.0,rim=.0038,riv=14,mat=PL,nt=15,back=.18):
    """skull cap; the front edge sits above the brow, cheeks and nape come down"""
    def bot(an):x=abs(an);return u_-(u_-back)*sst(a,a+.35,x)+cheek*0
    return H(G,r,mat=mat,bot=bot,top=lambda an:1,riv=riv,rim=rim,nt=nt)
def mask_face(G,mat=PL,off=.017,grim=1,rim=.003):
    """a forged face that follows the wearer's own features"""
    a0,a1=.13,.62;e0,e1=E-.045,E+.040;us=lambda t:(t+.06)/.90;U=sorted(set(list(np.linspace(0,1,22))+[us(e0),us(e1)]))
    m0,m1=us(E-.34),us(E-.30)
    U=sorted(set(U+[m0,m1]));P,N=loft(G,P0,P1,'head',off,t=(-.06,.84),ang=(-105,105),nt=10,cap=.16,smo=1,outer=True,Us=U,As=grid(-1.85,1.85,sym(a0,a1,.38)),cut=lambda u,an:(us(e0)<u<us(e1) and a0<abs(an)<a1) or (grim and m0<u<m1 and abs(an)<.38),rim=rim,mat=mat,ret=True)
    for sg in(-1,1):
        q=[]
        for x in np.linspace(0,1,10):
            an=sg*(.10+.62*x);o=A3(*P0)+A3(0,LH*(E+.065+.03*sn(x*2.4)),0);d=A3(sn(an),0,cs(an));h_=bvh.ray_cast(tuple(o+d*.2),tuple(-d),.2);q.append(np.array(h_[0])+d*(off+.002))
        tube(G,q,.0062,mat,'head',n=5,taper=lambda t:1-.6*t)
PAL={'g':['#777a7c','#57524a','#33211a','#4d1512','#5a5c5e','#8a7a5c'],'b':['#3c3e44','#5f574c','#1c1614','#17161b','#34363b','#3a3029'],'o':['#a6abb0','#c99a3e','#33231a','#16333d','#7c8084','#b9aa88']}
def kettle(G,rr=.085,dz=.02,k=.60):
    h=H(G,base(.103,.018,.016,k,2.0),bot=lambda an:.64,top=lambda an:1,nt=12,riv=16);R=[]
    for a in np.linspace(-pi,pi,41):p,_=h.at(A3(sn(a),0,cs(a)),A3(0,Y0+.655*LH,cz));d=A3(sn(a),0,cs(a));R.append([p-d*.004,p+d*rr*.55-A3(0,.010,0),p+d*rr-A3(0,.030+dz*abs(sn(a)),0)])
    sheet(G,np.array(R),PL,'head',edge=.0038);return h
def wrapcloth(G):
    for q in range(4):loft(G,P0,P1,'head',.009+.002*(q%2),(-.10+.11*q,.03+.11*q),nt=2,na=26,cap=.16,smo=3,outer=True,mat=CL,rim=0,prof=lambda u,an,q=q:.003*sn(an*3+q*2))
    loft(G,nk0-A3(0,.05,0),Hj,chainw,.013,(0,1.0),nt=5,na=26,cap=.14,smo=4,mat=CL,rim=0,prof=lambda u,an:.028*(1-u)**2+.003*sn(an*4))
def h0(G):coif(G);wrapcloth(G)
def h1(G):
    coif(G,LE);h=H(G,lambda t,an:0,CL,bot=lambda an:.0-.1*0+(.80 if abs(an)<.72 else .80-.72*sst(.72,1.0,abs(an))),top=lambda an:1.0,nt=14,na=44,minr=.020,rim=.004,rimm=CL,prof=lambda u,an:.004*sn(an*7)*(1-u)+.018*max(0,cs(an))*(1-u));wrapcloth(G)
def h2(G):coif(G);wrapcloth(G);h=kettle(G)
def h3(G):
    aventail(G);coif(G,neck=False);h=openface(G,base(.103,.020,.018,.50,1.75),.70,1.0);band(G,h,-pi,pi,.72,r=.0058);ridge(G,h)
    for a in(-pi/2,pi/2):tube(G,[h.at(A3(sn(a)*sn(t),cs(t),0))[0] for t in np.linspace(0,1.3,10)],.0055,TR,'head',n=5)
    p,_=h.at(A3(0,0,1),A3(0,Y0+.715*LH,cz));sheet(G,[[p+A3(x*w,-y,.006+y*.10)for x in(-1,0,1)] for y,w in((-.01,.017),(.03,.012),(.07,.010),(.095,.016))],PL,'head',edge=.0028)
def h4(G):
    h=H(G,lambda t,an:max(.0015,(base(.104,.020,.016,.50,2.1)(t,an)+.005*gz(an,0,.09))),bot=lambda an:.36+.0*an,top=lambda an:1,us=sorted(set([0,(E-.015-.36)/.64,(E+.018-.36)/.64]+list(np.linspace((E+.018-.36)/.64,1,15)))),As=grid(-pi,pi,sym(.98)),cut=lambda u,an:(E-.015-.36)/.64<u<(E+.018-.36)/.64 and abs(an)<.98,prof=lambda u,an:(.07*max(0,-cs(an))**2*max(0,.3-u)/.3,-.018*max(0,-cs(an))*(u<.25)))
    H(G,lambda t,an:.108+.026*max(0,cs(an))**2+.012*gz(an,0,.15)-.015*max(0,.1-t),bot=lambda an:-.16,top=lambda an:.46,ang=(-112,112),nt=9,na=34,riv=2,minr=.008)
    for sg in(-1,1):p,n=h.at(A3(sg,-.2,0));rivet(G,[p],[n],.012,TR,'head')
def h5(G):h=closed(G,base(.106,.012,.012,.90,3.5,taper=0),(.04,.80),.028);band(G,h,-1.7,1.7,E+.04,r=.006);band(G,h,-1.7,1.7,E-.04,r=.006);tube(G,[h.at(A3(0,0,1),A3(0,Y0+u*LH,cz))[0] for u in np.linspace(0,.86,12)],.007,TR,'head',n=5);breaths(G,h)
def tslot(G,r,a=.10,riv=14,w=.80):
    U=lambda t:(t+.02)/1.02;us=sorted(set(list(np.linspace(0,U(E-.05),9))+[U(E+.045)]+list(np.linspace(U(E+.045),1,14))));return H(G,r,us=us,As=grid(-pi,pi,sym(a,w,.07)),cut=lambda u,an:(U(E-.05)<u<U(E+.045) and .07<abs(an)<w) or (u<U(E-.05) and abs(an)<a),u0=-.02,riv=riv,rim=.0042)
def h6(G):coif(G);h=tslot(G,base(.106,.020,.016,.52,2.2));ridge(G,h,-.9,2.4,.0045)
def h7(G):coif(G);wrapcloth(G);h=openface(G,base(.103,.018,.016,.5,2),.69,1.0);ridge(G,h);[horn(G,h,A3(sg,.32,.05),'bull',.24,.026) for sg in(-1,1)];band(G,h,-pi,pi,.70,r=.006)
def h8(G):h=closed(G,base(.103,.020,.014,.5,1.35,pk=.062,pkc=.28),(.10,.62),.022);breaths(G,h,.12,3,5);aventail(G);[rivet(G,[h.at(A3(sg,0,0))[0]],[A3(sg,0,0)],.017,TR,'head') for sg in(-1,1)]
def h9(G):
    h=H(G,lambda t,an:max(.0015,(.110+.050*max(0,cs(an))**2*(1-sst(E-.02,E+.03,t))*sst(-.1,.5,t)+.004*max(0,cs(an)))*dome(t,.80,2.6)),us=sorted(set([0]+list(np.linspace(0,E-.015,10))+[E+.02]+list(np.linspace(E+.02,1,12)))),As=grid(-pi,pi,sym(.85)),cut=lambda u,an:E-.015<u<E+.02 and abs(an)<.85,riv=18,rim=.0046);ridge(G,h,-.3,2.0,.006)
def h10(G):h=closed(G,base(.101,.026,.014,.55,2.0,pk=.022),(.06,.80),.034,vert=.028);breaths(G,h);band(G,h,-1.2,1.2,E+.045);[horn(G,h,A3(sg,.42,.02),'demon',.26,.026) for sg in(-1,1)];crown(G,h,.74,9,.045);eyes(G,h)
def h11(G):coif(G,LE);h=openface(G,base(.104,.016,.016,.55,2),.80,1.1);mask_face(G);ridge(G,h,-.4,2.2);eyes(G,h,x=.034)
def h12(G):h=closed(G,base(.104,.030,.014,.52,1.9,pk=.030,pkc=.34),(.10,.75),.026);comb(G,h,lambda t:.018+.085*sn(t*2.7)*abs(sn(t*14))**.5);[horn(G,h,A3(sg,.1,-.2),'back',.2,.018) for sg in(-1,1)];breaths(G,h);eyes(G,h)
def h13(G):
    coif(G,LE);h=H(G,base(.106,.016,.020,.55,2.1),bot=lambda an:.60-.42*sst(.8,1.3,abs(an)),top=lambda an:1,nt=14,mat=EX,rim=.0045,rimm=EX)
    mask_face(G,EX,.018,1,.0035);[horn(G,h,A3(sg,.15,.35),'down',.15,.016) for sg in(-1,1)];spikes(G,h,[A3(0,cs(a),-sn(a)) for a in np.linspace(-.5,1.8,7)],.045,.011,EX);eyes(G,h,x=.034)
def h14(G):
    coif(G,LE);h=openface(G,base(.105,.018,.018,.5,1.7),.72,1.0);p0,_=h.at(A3(0,0,1),A3(0,Y0+.70*LH,cz));R=[]
    for a in np.linspace(-1.15,1.15,15):
        r=[]
        for v in np.linspace(0,1,7):q,_=h.at(A3(sn(a),0,cs(a)),A3(0,Y0+.73*LH,cz));pk=.20*gz(a,0,.38);c=q*(1-v)+(A3(q[0]*(.75-.55*v),Y0+(.30-.02*abs(a))*LH-.035*v,cz+.098+pk*v+.02) if 1 else 0)*v;r.append(c+A3(0,.02*sn(v*pi),.030*sn(v*pi)))
        R.append(r)
    sheet(G,R,LE,'head',edge=.0035)
    for sg in(-1,1):c=A3(sg*.037,Y0+E*LH+.008,cz+.128);tube(G,[c+A3(cs(a)*.020,sn(a)*.020,-.002*abs(cs(a))) for a in np.linspace(0,2*pi,15)[:-1]],.005,TR,'head',closed=True);ball(G,c-A3(0,0,.006),.0185,GL,'head',10,6,(1,1,.4))
    sheet(G,[[A3(sn(a)*(.17+.0*a),Y0+.80*LH-.02*abs(sn(a)),cz+cs(a)*.18),h.at(A3(sn(a),0,cs(a)),A3(0,Y0+.80*LH,cz))[0]-A3(sn(a),0,cs(a))*.004] for a in np.linspace(-pi,pi,37)],LE,'head',edge=.003)
def h15(G):h=closed(G,base(.102,.028,.014,.50,1.8,pk=.030),(.08,.70),.030,vert=.02);comb(G,h,lambda t:.015+.05*t);[wing(G,h,sg,.24,5,PL,.75,1.1) for sg in(-1,1)];breaths(G,h,rows=2);eyes(G,h)
def h16(G):h=closed(G,base(.104,.020,.014,.55,2.0,pk=.018),(.0,.82),.026);breaths(G,h,.10,4,3,r=.005);[horn(G,h,A3(sg,.22,.0),'ram',.23,.034) for sg in(-1,1)];ridge(G,h);eyes(G,h)
def h17(G):coif(G,LE);h=openface(G,base(.103,.018,.016,.55,2),.78,1.15);mask_face(G,PL,.017,0);crown(G,h,.80,12,.085,'gem');eyes(G,h,x=.034)
def h18(G):h=closed(G,base(.102,.034,.014,.5,1.7,pk=.045,pkc=.30),(.12,.68),.024);spikes(G,h,[A3(sg*.75*cs(t),sn(t)+.15,.25-.5*t) for sg in(-1,1) for t in(.1,.5,.95,1.4)],.085,.013);[horn(G,h,A3(sg,-.25,.55),'fwd',.10,.014) for sg in(-1,1)];eyes(G,h,s=1.2)
def h19(G):h=closed(G,base(.104,.026,.016,.55,1.9,pk=.026),(.06,.80),.036,vert=.030,rim=.0045);[horn(G,h,A3(sg,.50,.1),'up',.34,.030) for sg in(-1,1)];[horn(G,h,A3(sg,.08,-.1),'bull',.18,.020) for sg in(-1,1)];crown(G,h,.78,12,.075);comb(G,h,lambda t:.01+.03*sn(t*3),.4,2.6);breaths(G,h);eyes(G,h,s=1.25)
def h20(G):h=closed(G,base(.102,.026,.014,.56,2.4,pk=.032),(.05,.90),.030);ridge(G,h,-1.0,2.5,.006);band(G,h,-1.35,1.35,E+.045);band(G,h,-1.2,1.2,E-.05,r=.003);breaths(G,h,rows=2);[rivet(G,[h.at(A3(sg,.05,0))[0]],[A3(sg,0,0)],.016,TR,'head') for sg in(-1,1)]
def h21(G):
    coif(G);h=openface(G,base(.104,.018,.018,.55,2.2),.70,1.0);comb(G,h,lambda t:.012+.050*max(0,sn(t*pi))**.7,-.7,2.3);R=[]
    for a in np.linspace(-1.0,1.0,13):p,_=h.at(A3(sn(a),0,cs(a)),A3(0,Y0+.71*LH,cz));R.append([p-A3(sn(a),0,cs(a))*.004,p+A3(sn(a),0,cs(a))*.060*cs(a*.9)-A3(0,.012,0)])
    sheet(G,R,PL,'head',edge=.0035)
    for sg in(-1,1):loft(G,P0,P1,'head',.012,ang=sorted((sg*50,sg*115)),bot=lambda an:.10,top=lambda an:.60,nt=6,na=8,cap=.16,smo=2,rim=.0032,riv=5)
def h22(G):h=closed(G,base(.102,.026,.014,.56,2.4,pk=.034),(.05,.85),.030);ridge(G,h);plume(G,h);band(G,h,-1.3,1.3,E+.045);breaths(G,h,rows=2)
def h23(G):h=tslot(G,base(.106,.024,.018,.52,2.2),.085);coif(G);mohawk(G,h,.085);band(G,h,.95,pi,.5,.62,r=.0035);band(G,h,-pi,-.95,.62,.5,r=.0035)
def h24(G):h=closed(G,base(.102,.028,.014,.56,2.4,pk=.034),(.05,.85),.030);[wing(G,h,sg,.23,5) for sg in(-1,1)];ridge(G,h,r=.006);band(G,h,-1.3,1.3,E+.045);breaths(G,h)
def h25(G):coif(G,LE);h=openface(G,base(.104,.018,.016,.55,2.1),.79,1.15);mask_face(G,PL,.017,0);halo(G,h,.165,20)
def h26(G):h=closed(G,base(.103,.028,.014,.50,1.55,pk=.036),(.07,.80),.028);comb(G,h,lambda t:.02+.07*sn(t*pi),-.9,2.5);[[sheet(G,[[h.at(A3(sg,.25-.45*q+v*.0,-.2))[0]+A3(sg*.0-sg*.008,0,0),h.at(A3(sg,.25-.45*q,-.2))[0]+A3(sg*.035*u+.0,.02*u+.03*v*(1-u),-.085*u)] for u,v in((0,1),(.5,.5),(1,0))],TR,'head',edge=.0022) for q in range(3)] for sg in(-1,1)];breaths(G,h);eyes(G,h)
def h27(G):coif(G);h=openface(G,base(.103,.018,.016,.55,2),.70,1.0);crown(G,h,.74,10,.075,'gem');[antler(G,h,A3(sg,.55,.0)) for sg in(-1,1)];aventail(G);ridge(G,h)
def h28(G):h=closed(G,base(.102,.030,.014,.56,2.3,pk=.036),(.05,.88),.030);[wing(G,h,sg,.31,7,None,1.05,.65) for sg in(-1,1)];halo(G,h,.135,18,TR,.035,1);ridge(G,h,r=.006);band(G,h,-1.3,1.3,E+.045);breaths(G,h);eyes(G,h,s=1.1)
def h29(G):h=closed(G,base(.103,.030,.016,.56,2.2,pk=.034),(.05,.85),.032,vert=.022,rim=.0045);crown(G,h,.76,14,.105,'gem');[horn(G,h,A3(sg,.30,.1),'demon',.22,.022,TR) for sg in(-1,1)];plume(G,h,.30,80);band(G,h,-1.3,1.3,E+.045,r=.005);breaths(G,h);eyes(G,h,s=1.15)
L=[("Mourner's Wrap",'g',1),("Penitent Hood",'g',1),("Ditch Kettle",'g',1),("Raider's Spangenhelm",'g',1),("Gallows Sallet",'g',0),("Bucket of Saint Ode",'g',0),("Corsair Barbute",'g',1),("Bullhorn Cap",'g',1),("Houndskull",'g',0),("Frogmouth",'g',0),
("Black Iron Crown",'b',0),("The Weeping Face",'b',0),("Saw-Crest",'b',0),("Ossuary Mask",'b',0),("Plague Warden",'b',0),("Ravenwing",'b',0),("Ram of Karth",'b',0),("Drowned Queen",'b',0),("Thornsnout",'b',0),("Dread Sovereign",'b',0),
("Tourney Armet",'o',0),("Captain's Burgonet",'o',1),("Plumed Close Helm",'o',0),("Legate's Crest",'o',1),("Winged Armet",'o',0),("Martyr's Halo",'o',0),("Tidefin",'o',0),("Stag King",'o',1),("Seraph",'o',0),("The Last Crown",'o',0)]
GLW={10:'#ff4a12',11:'#8fd0ff',12:'#ff3018',13:'#9dff6a',14:'#ffb040',15:'#b48cff',16:'#ff6a1c',17:'#58e0ff',18:'#ff2438',19:'#8a5cff',26:'#58ffe0',27:'#7dffa0',28:'#fff0b8',29:'#ffd870'}
CLO={22:'#7a1414',23:'#8a1a16',29:'#4a0d1c',1:'#2c2a27',0:'#3a352e',2:'#3d3a30'}
if __name__=='__main__':
    for i in (range(30) if len(sys.argv)<2 else map(int,sys.argv[1].split(','))):
        G=Geo();globals()[f'h{i}'](G);n,f,fc=L[i];c=list(PAL[f]);c[3]=CLO.get(i,c[3]);
        if i in(26,):c[0]='#5d8a8c'
        if i==13:c[5]='#b5a98c'
        if i==28:c[0]='#a4a5a1'
        if i==29:c[0]='#6d7076'
        if i==17:c[0]='#6c8488'
        print(i,n,finish(G,f'pub/d/helm{i}.json',False,dict(name=n,c=c+['#000000',GLW.get(i,'#ffffff')],rust=.5 if f=='g' else .12 if f=='b' else .02,grime=.6 if f=='g' else .4 if f=='b' else .28,face=fc,eng=1 if i>=22 else 0,ham=1 if i in(2,5,9) else 0)),flush=True)
