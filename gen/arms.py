import sys
from core import *
X,Y,Z_=A3(1,0,0),A3(0,1,0),A3(0,0,1);R0='pelvis'
# ================= swords. grip at origin, blade runs +y, edge faces x
def blade(G,L,wl,wr,th=.0065,cx=lambda t:0,y0=.078,n=44,fuller=(.08,.62),mat=PL,tipd=0,glow=0,gw=.0035,hole=None):
    rows=[];ed=[]
    for i in range(n+1):
        t=(i/n);c=cx(t);a,b=max(.0004,wl(t)),max(.0004,wr(t));y=y0+L*t;e=th*(1-.55*t)*min(1,(a+b)/.02);f=.42 if fuller[0]<t<fuller[1] else 1
        rows.append([A3(c-a,y,0),A3(c-a*.5,y,e),A3(c-.0045*min(1,a/.01),y,e*f),A3(c+.0045*min(1,b/.01),y,e*f),A3(c+b*.5,y,e),A3(c+b,y,0)])
    for sg in(1,-1):
        P=np.array(rows);P[:,:,2]*=sg;m,k=P.shape[:2];vs=P.reshape(-1,3);F=[(i*k+j,i*k+j+1,(i+1)*k+j+1,(i+1)*k+j) for i in range(m-1) for j in range(k-1)]
        G.add(vs,F,mat,R0,np.c_[vs[:,0]*1.0+.5*sg,vs[:,1]],flat=False,edge=np.tile([1,.15,.05,.05,.15,1],m))
        if glow:
            q=[A3(cx(t)+x*gw*(1-.5*t),y0+L*t,sg*(th*(1-.55*t)*.42+.0007)) for t in np.linspace(fuller[0]+.02,fuller[1]-.03,16) for x in(-1,1)];G.add(q,[(i*2,i*2+1,i*2+3,i*2+2) for i in range(15)],GL,R0)
def grip(G,L=.20,r=.0135,m=LE,wrap=11,two=False):
    tube(G,[A3(0,.078,0),A3(0,.02,0),A3(0,-.05,0),A3(0,.078-L,0)],r,m,R0,n=9,taper=lambda t:1+.10*sn(t*3.1),flatk=.82,edge=.1)
    n=int(wrap*L/.2)
    for k in range(n):y=.066-(L-.02)*k/n;tube(G,[A3(cs(a)*r*1.08,y+.0035*sn(a),sn(a)*r*.9) for a in np.linspace(0,2*pi,9)[:-1]],.0017,TR,R0,closed=True,n=3)
def pommel(G,k,L=.20,s=1):
    c=A3(0,.078-L-.014*s,0)
    if k=='ball':ball(G,c,.023*s,TR,R0,12,8)
    if k=='disc':
        tube(G,[c+A3(0,0,-.011),c+A3(0,0,.011)],.027*s,TR,R0,n=16);[ball(G,c+A3(0,0,z*.011),.0265*s,TR,R0,16,6,(1,1,.22)) for z in(-1,1)];[rivet(G,[c+A3(0,0,z*.015)],[A3(0,0,z)],.010*s,PL,R0) for z in(-1,1)]
    if k=='spike':ball(G,c,.019*s,TR,R0,9,6);spikeh(G,c-Y*.01,-Y,.07*s,.014*s,TR,R0,6,3)
    if k=='gem':ball(G,c,.0165*s,GL,R0,8,5,(1,1.2,1));[tube(G,[c+(A3(cs(a),0,sn(a))*sn(t)+Y*cs(t)*1.2)*.0185*s for t in np.linspace(.0,pi,8)],.0040,TR,R0,n=4) for a in(.8,2.4,4,5.5)]
    if k=='ring':tube(G,[c+A3(cs(a)*.022,sn(a)*.022-.012,0) for a in np.linspace(0,2*pi,19)[:-1]],.0062,TR,R0,closed=True,n=6)
    if k=='claw':ball(G,c,.015,GL,R0,8,5);[spikeh(G,c+A3(cs(a)*.014,.014,sn(a)*.014),A3(cs(a)*.35,-1,sn(a)*.35),.05,.0075,TR,R0,5,4,bend=A3(-cs(a)*.028,0,-sn(a)*.028)) for a in np.linspace(0,2*pi,5)[:-1]]
    if k=='crown':ball(G,c,.020*s,TR,R0,12,7);[spikeh(G,c+A3(cs(a)*.015,-.008,sn(a)*.015),A3(cs(a)*.5,-1,sn(a)*.5),.026,.006,TR,R0,5,2) for a in np.linspace(0,2*pi,9)[:-1]]
    if k=='skull':face(G,c+A3(0,-.012,0),.062,EX,R0,True,1.0)
def guard(G,k,w=.11,r=.0085):
    y=.078
    def bar(f,r=r,e=1):
        P=[A3(x*w,y+f(x),0) for x in np.linspace(-1,1,17)];tube(G,P,r,TR,R0,n=7,taper=lambda t:1.15-.45*abs(2*t-1))
        if e:[ball(G,A3(s*w,y+f(s),0),r*1.45*e,TR,R0,9,6) for s in(-1,1)]
    if k=='bar':bar(lambda x:0)
    if k=='up':bar(lambda x:.045*x*x)
    if k=='down':bar(lambda x:-.05*x*x)
    if k=='s':bar(lambda x:.04*sn(x*2.4))
    if k=='v':bar(lambda x:.06*abs(x)**1.2,e=0);[spikeh(G,A3(s*w,y+.06,0),A3(s*.5,1,0),.045,r*.8,TR,R0,6,3) for s in(-1,1)]
    if k=='disc':tube(G,[A3(0,y-.004,0),A3(0,y+.006,0)],.046,TR,R0,n=22);G.add([A3(cs(a)*.046*q,y+z,sn(a)*.046*q) for z,q in((-.005,1),(-.005,.2),(.006,1),(.006,.2)) for a in np.linspace(0,2*pi,23)],[(i*23+j,i*23+j+1,(i+1)*23+j+1,(i+1)*23+j) for i in(0,2) for j in range(22)],TR,R0)
    if k=='wing':
        for s in(-1,1):
            for q in range(4):
                R=[];d=nrm(A3(s*1,.25+.42*q,0));n_=np.cross(d,Z_);l=w*(1.15-.17*q)
                for u in np.linspace(0,1,7):h=.015*(1-u**2.6)*(.7+.5*u)+.0008;c=A3(s*.004,y-.004+.004*q,0)+d*l*u+Y*.02*u*u;R.append([c-n_*h,c+Z_*.006*(1-u),c+n_*h])
                for z in(1,-1):sheet(G,np.array(R)*A3(1,1,z),TR,R0,edge=.0013)
        ball(G,A3(0,y,0),.020,TR,R0,10,6,(1.1,.9,.8))
    if k=='claw':bar(lambda x:0,r*1.1,0);[spikeh(G,A3(s*w*q,y,0),A3(s*.5,1,0),.075*(.6+.4*q),.0075,TR,R0,6,5,bend=A3(-s*.035,0,0)) for s in(-1,1) for q in(.45,1)]
    if k=='moon':tube(G,[A3(sn(a)*w,y-.010+(1-cs(a))*w*.95,0) for a in np.linspace(-1.7,1.7,25)],r*1.25,TR,R0,n=7,taper=lambda t:max(.1,1-abs(2*t-1)**2.2))
    if k=='spikes':bar(lambda x:0,r,0);[spikeh(G,A3(x*w,y,0),A3(x*.4,s,0),.030+.03*abs(x),.0065,TR,R0,5,2) for x in(-1,-.6,.6,1) for s in(-1,1)]
    if k=='ringx':bar(lambda x:0);[tube(G,[A3(cs(a)*.036,y+.002,s*.030+sn(a)*.028) for a in np.linspace(0,2*pi,19)[:-1]],.0045,TR,R0,closed=True,n=5) for s in(-1,1)]
    if k=='skull':bar(lambda x:.03*x*x);[face(G,A3(0,y+.014,z*.004),.085,EX,R0,True,.9,np.diag([z,1.,z]),True) for z in(-1,1)]
    if k=='gem':bar(lambda x:.035*x*x);[ball(G,A3(0,y+.004,z*.010),.015,GL,R0,8,5,(1,1.3,.7)) for z in(-1,1)];tube(G,[A3(cs(a)*.020,y+.004+sn(a)*.024,0) for a in np.linspace(0,2*pi,17)[:-1]],.0075,TR,R0,closed=True,n=5)
tap=lambda w,tip=.90,k=.35,p=.8:(lambda t:w*(1-k*t)*(1 if t<tip else max(0,(1-t)/(1-tip))**p))
def both(G,L,f,**k):blade(G,L,f,f,**k)
def s0(G):
    rs=np.random.RandomState(3);j=rs.rand(50);blade(G,.60,lambda t:.026*(1-.2*t)*(1-.12*j[int(t*44)]) if t<.95 else .012,lambda t:.026*(1-.2*t)*(1-.16*j[int(t*44)+3]) if t<.86 else .022*(1-t)/.14,n=44,fuller=(.05,.8));guard(G,'bar',.085);grip(G);pommel(G,'ball')
def s1(G):both(G,.78,tap(.023));guard(G,'bar',.095);grip(G);pommel(G,'ball')
def s2(G):blade(G,.66,lambda t:.014,lambda t:(.022+.026*sst(.2,.78,t))*(1 if t<.84 else max(0,(1-t)/.16)**.7),fuller=(.05,.5),cx=lambda t:-.01*t);guard(G,'bar',.07);grip(G);pommel(G,'ring')
def s3(G):both(G,.76,lambda t:(.026 if t<.1 else .028)*(1-.22*t)*(1 if t<.88 else max(0,(1-t)/.12)**.6),fuller=(.02,.80));guard(G,'up',.055,.014);grip(G,.17);pommel(G,'disc',.17,.95)
def s4(G):both(G,.92,tap(.027,.93,.45,.7),fuller=(.04,.55));guard(G,'bar',.115);grip(G,.23);pommel(G,'disc',.23)
def s5(G):both(G,.80,tap(.040,.97,.05,.5),fuller=(.03,.85),th=.008);guard(G,'bar',.075,.012);grip(G,.24);pommel(G,'ball',.24,1.1)
def s6(G):blade(G,.76,lambda t:.020*(1-.3*t)*(1 if t<.9 else (1-t)/.1),lambda t:.020*(1-.2*t)*(1 if t<.8 else max(0,(1-t)/.2)**.7),cx=lambda t:-.11*t*t+.02*t,fuller=(.05,.7));guard(G,'s',.07);grip(G);pommel(G,'spike')
def s7(G):both(G,.98,lambda t:(.026+.0075*sn(t*44))*(1-.35*t)*(1 if t<.92 else max(0,(1-t)/.08)**.8),n=90,fuller=(.03,.25));guard(G,'ringx',.12);grip(G,.27);pommel(G,'ball',.27)
def s8(G):blade(G,.70,lambda t:.012,lambda t:(.040+.028*sn(min(1,t*1.1)*pi*.62))*(1 if t<.90 else .75+.25*(1-t)/.1),fuller=(.04,.4),th=.008);guard(G,'claw',.06);grip(G,.19);pommel(G,'ring',.19)
def s9(G):both(G,1.10,tap(.034,.92,.28,.8),fuller=(.18,.60),th=.0085);[spikeh(G,A3(s*.026,.215,0),A3(s,.35,0),.055,.011,PL,R0,5,3) for s in(-1,1)];guard(G,'v',.12,.010);grip(G,.29);pommel(G,'disc',.29,1.1)
def jag(w,n,d=.4,tip=.88,k=.2):return lambda t:w*(1-k*t)*(1-d*((t*n)%1))*(1 if t<tip else max(0,(1-t)/(1-tip)))
def s10(G):both(G,.94,jag(.042,9,.40),n=90,fuller=(.06,.72),glow=1);guard(G,'claw',.10);grip(G,.23);pommel(G,'claw',.23)
def s11(G):both(G,.86,lambda t:(.024+.022*gz(t,.80,.13))*(1 if t<.86 else max(0,(1-t)/.14)**.9),fuller=(.04,.70));guard(G,'down',.10);grip(G,.22);pommel(G,'spike',.22)
def s12(G):blade(G,.92,lambda t:.018*(1 if t<.86 else (1-t)/.14),lambda t:.034*(1-.55*(1-((t*15)%1)))*(1 if t<.86 else (1-t)/.14)+.004*(t<.86),n=120,fuller=(.03,.8));guard(G,'spikes',.08);grip(G,.22);pommel(G,'spike',.22)
def s13(G):
    both(G,.86,lambda t:(.030-.008*abs(sn(t*pi*7)))*(1-.3*t)*(1 if t<.9 else max(0,(1-t)/.1)),n=80,mat=EX,fuller=(0,0),th=.011);guard(G,'skull',.10);grip(G,.22,m=LE);pommel(G,'skull',.22)
def s14(G):
    for s in(-1,1):blade(G,.92,(lambda t:.013*(1-.4*t)*(1 if t<.86 else (1-t)/.14)) if s>0 else (lambda t:.020*(1-.4*t)*(1 if t<.86 else (1-t)/.14)),(lambda t:.020*(1-.4*t)*(1 if t<.86 else (1-t)/.14)) if s>0 else (lambda t:.013*(1-.4*t)*(1 if t<.86 else (1-t)/.14)),cx=lambda t,s=s:s*(.019+.014*sn(t*pi)),fuller=(0,0))
    tube(G,[A3(0,.10+.8*t,0) for t in np.linspace(0,1,12)],.0028,GL,R0,n=4);guard(G,'down',.10);grip(G,.24);pommel(G,'gem',.24)
def s15(G):blade(G,.88,lambda t:.010,lambda t:(.030+.022*sn(t*2.6))*(1 if t<.78 else max(0,(1-t)/.22)**.55),cx=lambda t:-.05*sn(t*pi)-.06*t*t,fuller=(.05,.6),glow=1,gw=.0025);guard(G,'wing',.085);grip(G,.23);pommel(G,'claw',.23)
def s16(G):
    both(G,1.12,jag(.062,6,.28,.84,.1),n=96,fuller=(.05,.78),th=.011,glow=1,gw=.006);guard(G,'claw',.13,.011);grip(G,.30);pommel(G,'skull',.30)
def s17(G):
    rs=np.random.RandomState(5);j=rs.rand(40);both(G,.90,lambda t:.036*(1-.45*t)*(.72+.5*j[int(t*16)])*(1 if t<.9 else max(0,(1-t)/.1)),n=16,fuller=(0,0),th=.013,mat=EX);tube(G,[A3(0,.09+.75*t,.0) for t in np.linspace(0,1,8)],.006,GL,R0,n=4);guard(G,'spikes',.09);grip(G,.22);pommel(G,'gem',.22)
def s18(G):blade(G,.98,lambda t:.016+.004*sst(.6,.8,t),lambda t:(.024+.050*gz(t,.80,.10))*(1 if t<.86 else max(0,(1-t)/.14)**.6),cx=lambda t:.17*max(0,(t-.62)/.38)**2.2-.03*t,n=70,fuller=(.05,.6));spikeh(G,A3(-.012,.74,0),A3(-1,.55,0),.085,.013,PL,R0,5,4,bend=A3(0,-.03,0));guard(G,'moon',.07);grip(G,.25);pommel(G,'ring',.25)
def s19(G):
    both(G,1.16,lambda t:(.044+.016*gz(t,.10,.08)+.012*gz(t,.72,.10))*(1-.18*t)*(1 if t<.86 else max(0,(1-t)/.14)**.9),fuller=(.05,.80),th=.011,glow=1,gw=.0055);[spikeh(G,A3(s*.040,.16+.17*q,0),A3(s,.9,0),.075,.013,PL,R0,5,3) for s in(-1,1) for q in range(3)];guard(G,'claw',.145,.012);grip(G,.31);pommel(G,'claw',.31)
def s20(G):both(G,.88,tap(.025,.92,.4));guard(G,'up',.10);grip(G,.22);pommel(G,'disc',.22)
def s21(G):both(G,.90,tap(.013,.96,.55),th=.007,fuller=(0,0));guard(G,'ringx',.08,.006);[tube(G,[A3(.0+.052*sn(a)*1.0,.078-.075+.075*cs(a),z*.018*sn(a)) for a in np.linspace(.1,pi-.1,12)],.0038,TR,R0,n=5) for z in(-1,0,1)];grip(G,.17);pommel(G,'ball',.17)
def s22(G):both(G,.80,lambda t:(.020+.022*sn(min(1,t*1.12)*pi))*(1 if t<.85 else max(0,(1-t)/.15)**.8),fuller=(.04,.66));guard(G,'up',.09);grip(G,.20);pommel(G,'gem')
def s23(G):both(G,.98,tap(.032,.93,.35),fuller=(.04,.7),glow=1);guard(G,'wing',.12);grip(G,.25);pommel(G,'disc',.25)
def s24(G):both(G,.94,lambda t:(.024+.006*sn(t*31))*(1-.3*t)*(1 if t<.92 else max(0,(1-t)/.08)),n=80,fuller=(.04,.8),glow=1,gw=.0028);guard(G,'moon',.10);grip(G,.24);pommel(G,'gem',.24)
def s25(G):blade(G,.86,lambda t:.012,lambda t:(.024+.020*t)*(1 if t<.82 else max(0,(1-t)/.18)**.6),cx=lambda t:.13*t*t-.06*t,fuller=(.05,.7),glow=1,gw=.0026);guard(G,'gem',.085);grip(G,.23);pommel(G,'crown',.23)
def s26(G):
    both(G,1.0,lambda t:(.036-.012*sn(t*pi))*(1 if t<.84 else max(0,(1-t)/.16)),fuller=(.05,.75),glow=1,gw=.004);[[spikeh(G,A3(s*.028,.13+.045*q,0),A3(s,.8,0),.05+.02*q,.0085,TR,R0,5,3) for q in range(3)] for s in(-1,1)];guard(G,'gem',.12);grip(G,.26);pommel(G,'crown',.26)
def s27(G):
    both(G,1.02,lambda t:(.030+.020*gz(t,.16,.10)+.014*gz(t,.70,.14))*(1 if t<.86 else max(0,(1-t)/.14)**.8),fuller=(.22,.82),glow=1,gw=.005);tube(G,[A3(cs(a)*.030,.235+sn(a)*.030,0) for a in np.linspace(0,2*pi,25)[:-1]],.0065,TR,R0,closed=True,n=6);[spikeh(G,A3(cs(a)*.032,.235+sn(a)*.032,0),A3(cs(a),sn(a),0),.030,.006,TR,R0,5,2) for a in np.linspace(0,2*pi,13)[:-1]];ball(G,A3(0,.235,0),.016,GL,R0,9,6,(1,1,.8));guard(G,'wing',.13);grip(G,.27);pommel(G,'gem',.27)
def s28(G):
    both(G,1.06,lambda t:(.028+.018*sn(min(1,t*1.05)*pi)**2)*(1 if t<.84 else max(0,(1-t)/.16)**.85),fuller=(.05,.84),glow=1,gw=.0055)
    for s in(-1,1):
        for q in range(5):
            R=[];d=nrm(A3(s*.55,1,0));l=.13-.016*q
            for u in np.linspace(0,1,7):h=.012*(1-u**2.4)+.0007;c=A3(s*.022,.12+.075*q,0)+d*l*u+A3(-s*.02*u*u,0,0);R.append([c-A3(h,0,0),c+Z_*.005*(1-u),c+A3(h,0,0)])
            for z in(1,-1):sheet(G,np.array(R)*A3(1,1,z),TR,R0,edge=.0011)
    guard(G,'wing',.15);grip(G,.28);pommel(G,'crown',.28)
def s29(G):
    both(G,1.14,lambda t:(.040+.020*gz(t,.06,.06)-.010*sn(t*pi)+.014*gz(t,.78,.08))*(1 if t<.88 else max(0,(1-t)/.12)**.9),fuller=(.05,.86),th=.010,glow=1,gw=.0065);[tube(G,[A3(s*(.014+.006*sn(t*18)),.12+.8*t,z*.0075*(1-.5*t)) for t in np.linspace(0,1,40)],.0024,TR,R0,n=4) for s in(-1,1) for z in(-1,1)];guard(G,'wing',.16,.011);[spikeh(G,A3(s*.05,.078,0),A3(s*.4,1,0),.11,.010,TR,R0,6,5,bend=A3(-s*.02,0,0)) for s in(-1,1)];grip(G,.30);pommel(G,'crown',.30,1.15)
SN=["Broken Oath","Levy Sword","Butcher's Falchion","Barrow Blade","Gallows Longsword","Headsman","Corsair Sabre","Flamberge","Bone Cleaver","Ditchmaker",
"Ember Saw","Wolfspear Blade","Gravetooth","Femur of Saint Ode","Split Tongue","Raven's Talon","Night's Cleaver","Obsidian Shard","Reaper's Hook","Oblivion",
"Banneret","Duelist's Needle","Vale Leaf","Storm Marshal","Serpent Tide","Crescent Sun","Kingsguard","Daystar","Seraph's Feather","Last Daylight"]
SGL={10:'#ff5a18',14:'#8fd0ff',15:'#b48cff',16:'#ff2a12',17:'#c04cff',19:'#8a5cff',22:'#7fffc8',23:'#7fd4ff',24:'#58ffe0',25:'#ffb040',26:'#ffd870',27:'#fff0b8',28:'#ffe9b0',29:'#ffdf80',13:'#9dff6a'}
# ================= shields. centre origin, faces +z, up +y
def outline(k,n=56):
    A=np.linspace(0,2*pi,n+1)[:-1];P=[]
    for a in A:
        c,s=sn(a),cs(a) # a=0 top, clockwise
        if k=='round':r=.30
        elif k=='buckler':r=.19
        elif k=='oval':P.append((c*.23,s*.37));continue
        elif k=='hex':r=.30/ max(abs(cs((a+pi/6)%(pi/3)-pi/6)),.1)*.92
        elif k=='oct':r=.30/cs((a+pi/8)%(pi/4)-pi/8)*.95
        elif k=='star':r=.23+.085*abs(cs(a*4))**2.5
        elif k=='sun':r=.25+.055*abs(cs(a*8))
        P.append((c*r,s*r)) if k in('round','buckler','hex','oct','star','sun') else None
    if len(P)==n:return np.array(P)
    def poly(pts):
        pts=np.array(pts,float);q=np.r_[pts,pts[:1]];d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];t=np.linspace(0,d[-1],n+1)[:-1];return np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
    cv=lambda f,a,b,m=12:[f(t) for t in np.linspace(a,b,m)]
    half={'heater':cv(lambda t:(.25*t,.30-.0*t),0,1,4)+cv(lambda t:(.25*(1-t**2.3),.30-.68*t),.05,1),
     'kite':cv(lambda t:(.24*sn(t),.16+.20*cs(t)),0,1.5)+cv(lambda t:(.24*(1-t**1.5),.16-.68*t),.05,1),
     'tower':cv(lambda t:(.23*t,.42-.04*t*t),0,1,5)+[(.235,.2),(.235,-.2),(.23,-.38)]+cv(lambda t:(.23*(1-t),-.38-.04*(1-(1-t)**2)),.1,1,5),
     'pavise':[(0,.44),(.10,.43),(.19,.39),(.22,.36),(.235,0),(.215,-.40),(0,-.42)],
     'gothic':[(0,.31),(.06,.285),(.12,.32),(.20,.335),(.26,.30)]+cv(lambda t:(.26*(1-t**2.0)+.012*sn(t*9),.30-.74*t),.08,1),
     'bat':[(0,.20),(.05,.27),(.12,.25),(.20,.33),(.31,.38),(.27,.24),(.29,.10),(.21,.04),(.19,-.12),(.11,-.16),(.07,-.32),(0,-.46)],
     'wing':[(0,.26),(.10,.30),(.24,.43),(.30,.40),(.27,.28),(.28,.14),(.23,.05),(.22,-.08),(.15,-.16),(.12,-.28),(0,-.44)],
     'claw':[(0,.22),(.08,.26),(.13,.40),(.20,.26),(.27,.30),(.26,.05),(.30,-.06),(.18,-.16),(.14,-.36),(.06,-.28),(0,-.46)],
     'drake':[(0,.34),(.07,.27),(.17,.30),(.25,.40),(.26,.20),(.32,.14),(.25,.02),(.28,-.08),(.17,-.18),(.16,-.30),(.07,-.34),(0,-.50)],
     'lantern':[(0,.36),(.08,.26),(.23,.24),(.25,.0),(.21,-.2),(.09,-.28),(0,-.42)],
     'crescent':[(0,.14),(.10,.17),(.18,.27),(.22,.40),(.30,.24),(.31,.02),(.25,-.18),(.13,-.32),(0,-.38)]}[k]
    return poly(half+[(-x,y) for x,y in half[::-1] if x>1e-6])
class Sh:
    def __init__(s,G,k,d=.05,mat=PL,rim=.008,rimm=TR,riv=18,chip=0,seed=1,inner=.93,scl=1.0,ring=True,cur=0):
        s.G=G;o=outline(k)*scl;rs=np.random.RandomState(seed)
        if chip:
            for _ in range(chip):i=rs.randint(len(o));o[i]*=.90-.06*rs.rand()
        s.o=o;s.R=np.abs(o).max();s.d=d;s.cur=cur;m=9;rows=[]
        for i in range(m+1):q=i/m;rows.append([s.p(x*q,y*q) for x,y in np.r_[o,o[:1]]])
        P=np.array(rows);N=P.shape[1];vs=P.reshape(-1,3);F=[(i*N+j,i*N+j+1,(i+1)*N+j+1,(i+1)*N+j)[::-1] for i in range(m) for j in range(N-1)]
        G.add(vs,F,mat,R0,vs[:,:2],edge=np.repeat([0]*m+[.5],N));G.add(vs-A3(0,0,.010),[f[::-1] for f in F],LE if mat!=EX else EX,R0,vs[:,:2])
        if rim:tube(G,[s.p(x,y)-A3(0,0,.004) for x,y in o],rim,rimm,R0,closed=True,n=6,flatk=1)
        if riv:
            L=[s.p(x*inner,y*inner) for x,y in o[::max(1,len(o)//riv)]];rivet(G,L,[Z_]*len(L),.0065,rimm,R0)
        Sh.last=(float(d),float(s.R))
    def p(s,x,y):r=math.hypot(x,y)/s.R;return A3(x,y,s.d*(1-r*r)-s.cur*x*x)
    def strip(s,pts,w,h=.009,mat=TR,closed=False):
        """raised band following the dome"""
        Q=[s.p(x,y) for x,y in pts];n=len(Q);R=[]
        for i in range(n):
            a,b=Q[(i-1)%n if closed else max(0,i-1)],Q[(i+1)%n if closed else min(n-1,i+1)];d=nrm(b-a);t=nrm(np.cross(Z_,d));ww=w(i/(n-1)) if callable(w) else w;R.append([Q[i]+t*ww-Z_*.003,Q[i]+t*ww*.86+Z_*h,Q[i]+Z_*h*1.25,Q[i]-t*ww*.86+Z_*h,Q[i]-t*ww-Z_*.003])
        if closed:R.append(R[0])
        sheet(s.G,R,mat,R0,edge=0)
    def boss(s,r=.06,h=.05,mat=TR,spike=0,at=(0,0),gem=0):
        c=s.p(*at);tube(s.G,[c+A3(cs(a)*r*1.12,sn(a)*r*1.12,0) for a in np.linspace(0,2*pi,25)[:-1]],.007,TR,R0,closed=True,n=5);vs=[c+A3(cs(a)*r*sn(t),sn(a)*r*sn(t),h*cs(t)-.004) for t in np.linspace(0,pi/2,7) for a in np.linspace(0,2*pi,21)];s.G.add(vs,[(i*21+j,i*21+j+1,(i+1)*21+j+1,(i+1)*21+j)[::-1] for i in range(6) for j in range(20)],mat,R0)
        if spike:spikeh(s.G,c+Z_*h*.8,Z_,spike,r*.36,TR,R0,8,4)
        if gem:ball(s.G,c+Z_*h*.9,r*.5,GL,R0,9,6,(1,1,.7))
    def ring(s,r,w=.006,mat=TR,sc=(1,1)):s.strip([(sn(a)*r*sc[0],cs(a)*r*sc[1]) for a in np.linspace(0,2*pi,33)[:-1]],w,.006,mat,True)
    def rays(s,n,r0,r1,w,mat=TR,alt=.7):
        for q in range(n):a=q/n*2*pi;l=r1*(1 if q%2==0 else alt);s.strip([(sn(a)*(r0+(l-r0)*t),cs(a)*(r0+(l-r0)*t)) for t in np.linspace(0,1,5)],lambda t:w*(1-t)+.0008,.010,mat)
    def skull(s,at=(0,0),r=.075,mat=EX,glow=0):
        face(s.G,s.p(*at)+A3(0,-r*.1,-.004),r*2.5,mat,R0,True,.85,None,bool(glow),.03)
    def spikes(s,n,r,L,w=.012,mat=TR):
        for q in range(n):a=q/n*2*pi;p=s.p(sn(a)*r,cs(a)*r);spikeh(s.G,p-Z_*.004,nrm(A3(sn(a)*.4,cs(a)*.4,1)),L,w,mat,R0,7,3)
LN=lambda a,b,n=9:[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in np.linspace(0,1,n)]
def d0(G):s=Sh(G,'round',.02,EX,.005,LE,0,6,2);[s.strip(LN((x*.10,.27*(1-.2*abs(x))),(x*.10,-.27*(1-.2*abs(x)))),.0022,.001,BK) for x in(-2,-1,0,1,2)];s.boss(.055,.035);s.strip(LN((-.28,.0),(.28,.0)),.016,.004,LE)
def d1(G):s=Sh(G,'buckler',.035,PL,.006);s.boss(.06,.05)
def d2(G):s=Sh(G,'heater',.05,CL,.006,TR,20,5,3);s.strip(LN((0,.29),(0,-.35)),.018,.005);s.strip(LN((-.24,.10),(.24,.10)),.018,.005)
def d3(G):s=Sh(G,'kite',.06,EX,.007,LE,16,4,4);s.boss(.055,.04);s.strip(LN((0,.34),(0,.07)),.012,.005);s.strip(LN((0,-.07),(0,-.48)),.012,.005);[s.strip(LN((0,0.05),(x*.21,.22)),.009,.004) for x in(-1,1)]
def d4(G):s=Sh(G,'tower',.03,EX,.008,TR,24,3,5,cur=1.3);[s.strip(LN((-.225,y),(.225,y)),.016,.006) for y in(.27,-.27)];s.boss(.075,.055);s.strip(LN((0,.40),(0,-.40)),.012,.005)
def d5(G):s=Sh(G,'round',.07,PL,.009,TR,0);s.ring(.22);s.boss(.07,.06,spike=.08);s.rays(8,.08,.21,.016,alt=1)
def d6(G):s=Sh(G,'oval',.06,EX,.008,TR,18,3,6);s.ring(.17,sc=(1,1.6));s.strip([(.10*sn(t*6.3)*(1-.2*t),.26-.52*t) for t in np.linspace(0,1,40)],lambda t:.015*sn(min(1,t*1.1)*2.9)+.003,.012)
def d7(G):s=Sh(G,'pavise',.03,CL,.008,TR,22,2,7,cur=.9);s.strip(LN((0,.43),(0,-.41)),.045,.018,PL);[s.strip([(x*.05,.28-.18*q),(x*.12,.20-.18*q),(x*.19,.28-.18*q)],.014,.006) for x in(-1,1) for q in range(4)]
def d8(G):s=Sh(G,'hex',.05,PL,.009,TR,0,3,8);s.rays(6,.06,.27,.020,alt=1);s.boss(.06,.05);s.spikes(6,.20,.045)
def d9(G):s=Sh(G,'heater',.07,PL,.011,TR,20,4,9,scl=1.1);s.strip(LN((-.24,.28),(.14,-.18)),.022,.007);s.strip(LN((.24,.28),(-.14,-.18)),.022,.007);s.boss(.075,.06,PL);s.ring(.10,.008)
def d10(G):s=Sh(G,'gothic',.07,PL,.009);s.strip(LN((0,.30),(0,-.40)),.010,.010);s.skull((0,.05),.095,EX)
def d11(G):s=Sh(G,'star',.08,PL,.008,TR,0);s.spikes(8,.28,.07,.015);s.ring(.17);s.boss(.08,.06,spike=.12)
def d12(G):s=Sh(G,'bat',.06,PL,.007,TR,0);[s.strip(LN((0,-.10),e),.007,.007) for x in(-1,1) for e in((x*.29,.35),(x*.26,.08),(x*.17,-.10),(x*.08,-.28))];s.skull((0,.05),.06,EX,1)
def d13(G):
    s=Sh(G,'oval',.05,LE,.011,EX,0,0,3)
    for x in(-1,1):
        for q in range(7):tube(G,[s.p(x*(.01+.20*sn(t*1.7)),.27-.082*q-.05*sn(t*pi)+.02*t)+Z_*.014 for t in np.linspace(0,1,10)],.011,EX,R0,n=6,taper=lambda t:1-.45*t)
    tube(G,[s.p(0,y)+Z_*.016 for y in np.linspace(.30,-.33,16)],.017,EX,R0,n=7,taper=lambda t:1-.35*t);s.skull((0,.16),.06,EX,1)
def d14(G):s=Sh(G,'claw',.08,PL,.008,TR,0);[s.strip([(x*.02,-.20+.07*q),(x*.12,-.10+.09*q),(x*.23,.0+.085*q)],lambda t:.012*(1-t)+.003,.010) for x in(-1,1) for q in range(4)];s.boss(.055,.05,gem=1)
def d15(G):s=Sh(G,'crescent',.06,PL,.009,TR,0);s.ring(.12,.007);s.boss(.07,.04,gem=1);s.rays(10,.08,.135,.010,alt=.8)
def d16(G):
    s=Sh(G,'tower',.04,PL,.011,TR,24,3,5,cur=1.1,scl=1.05);[s.strip(LN((-.22,y),(.22,y)),.013,.007) for y in(.30,.0,-.30)];[spikeh(G,s.p(x,y),A3(0,.1,1),.065,.014,TR,R0,7,3) for x in(-.15,.15) for y in(.15,-.15)];s.skull((0,.0),.105,EX,1)
def d17(G):s=Sh(G,'round',.06,PL,.010,TR,0);c=s.p(0,0);ball(G,c,.070,GL,R0,18,10,(1.2,.8,.40));[sheet(G,[[c+A3(x*.135,sg*(.085*(1-x*x)),.004),c+A3(x*.122,sg*(.052*(1-x*x)),.034*(1-x*x)+.006),c+A3(x*.112,sg*(.013*(1-x*x)+.004),.042*(1-x*x)+.004)] for x in np.linspace(-1,1,17)],PL,R0,edge=.0035) for sg in(-1,1)];spikeh(G,c+Z_*.026-Y*.028,Y,.056,.0075,BK,R0,4,4);s.ring(.16);s.rays(14,.17,.27,.014,alt=.8)
def d18(G):s=Sh(G,'drake',.08,PL,.008,TR,0);[s.strip([(x*.02,.10-.10*q),(x*.10,.16-.10*q),(x*.20,.15-.11*q)],lambda t:.020*(1-t)+.003,.014) for x in(-1,1) for q in range(4)];s.strip(LN((0,.32),(0,-.46)),lambda t:.016*(1-t)+.004,.020);s.boss(.045,.05,gem=1,at=(0,.12))
def d19(G):s=Sh(G,'bat',.09,PL,.011,TR,0,scl=1.22);s.spikes(6,.20,.10,.016);[s.strip(LN((0,-.14),e),.010,.010) for x in(-1,1) for e in((x*.35,.42),(x*.31,.10),(x*.21,-.12),(x*.10,-.34))];s.skull((0,.04),.11,EX,1);crown_(G,s.p(0,.17)+Z_*.02,.07)
def crown_(G,c,w,n=5):
    R=[[],[],[]]
    for k in range(n*2-1):
        x=(k/(n*2-2)*2-1);z=.035*(1-x*x);h=(.055 if k%2==0 else .022)*(1.3 if k==n-1 else 1);R[0].append(c+A3(x*w,-.02,z));R[1].append(c+A3(x*w*1.04,.0,z));R[2].append(c+A3(x*w*1.15,h,z))
    sheet(G,R,TR,R0,edge=.0026);rivet(G,[q+Z_*.003-Y*.01 for q in R[1][::2]],[Z_]*n,.006,GL,R0)
def d20(G):s=Sh(G,'heater',.06,CL,.009,TR,0);s.strip([(0,.27),(.21,.27),(.19,-.05),(.0,-.33),(-.19,-.05),(-.21,.27),(0,.27)],.006,.005);[s.strip([(-.19,.05+.0-.12*q),(0,.17-.12*q),(.19,.05-.12*q)],.018,.008) for q in range(2)]
def d21(G):s=Sh(G,'round',.07,PL,.010);[s.ring(.07+.05*q,.004) for q in range(4)];s.boss(.05,.05);s.rays(16,.06,.25,.008,alt=.75)
def d22(G):s=Sh(G,'kite',.07,PL,.010,TR,18);s.strip(LN((0,.33),(0,-.48)),lambda t:.022-.010*t,.010);s.strip(LN((-.21,.14),(.21,.14)),.022,.010);s.boss(.06,.05,gem=1,at=(0,.14))
def d23(G):s=Sh(G,'oval',.08,PL,.010,TR,0);s.rays(18,.07,.22,.013,alt=.7);s.ring(.20,.006,sc=(1,1.62));sun(G,s,.075)
def sun(G,s,r):face(G,s.p(0,0)+A3(0,0,-.004),r*2.5,TR,R0,False,.8,None,False,.03)
def d24(G):s=Sh(G,'lantern',.07,PL,.010,TR,16);s.ring(.13,.007);s.boss(.09,.05,gem=1);[s.strip(LN((sn(a)*.14,cs(a)*.14),(sn(a)*.23,cs(a)*.24)),lambda t:.014*(1-t)+.003,.010) for a in(.5,-.5,2.5,-2.5,1.57,-1.57)]
def d25(G):s=Sh(G,'gothic',.08,PL,.010,TR,16);[s.strip([(x*.03,-.28+.08*q),(x*.11,-.17+.10*q),(x*.21,-.10+.115*q)],lambda t:.016*sn(.3+t*2.6)+.002,.013) for x in(-1,1) for q in range(4)];s.strip(LN((0,.28),(0,-.40)),.010,.014);s.boss(.05,.05,gem=1,at=(0,.12))
def d26(G):s=Sh(G,'crescent',.08,PL,.010,TR,0,scl=1.08);s.strip([(.10*sn(t*7.5),.10-.40*t) for t in np.linspace(0,1,44)],lambda t:.017*sn(min(1,t*1.05)*2.9)+.003,.016);s.boss(.05,.05,gem=1,at=(0,.06));[s.strip([(x*.16,.0+.07*q),(x*.24,.07+.07*q)],lambda t:.012*(1-t)+.003,.010) for x in(-1,1) for q in range(3)]
def d27(G):s=Sh(G,'sun',.09,PL,.009,TR,0,scl=1.08);s.rays(16,.10,.31,.018,alt=.8);s.ring(.115,.010);sun(G,s,.10)
def feathers(G,s,n,L,mat=TR):
    for x in(-1,1):
        for q in range(n):
            a=1.25-.27*q;d=A3(x*cs(a-.15),sn(a-.15),0);w=np.cross(d,Z_);b=s.p(x*.05,.06-.045*q)+Z_*.006*(n-q);l=L*(1-.07*q);R=[]
            for u in np.linspace(0,1,9):h=.026*(1-u**3)*(.6+.6*u)+.001;p=b+d*l*u;p[2]=s.p(p[0]*.9,p[1]*.9)[2]+.010+.004*(n-q);R.append([p-w*h,p+Z_*.007,p+w*h])
            sheet(G,R,mat if q%2==0 else PL,R0,edge=.0016)
def d28(G):s=Sh(G,'wing',.08,PL,.010,TR,0,scl=1.10);feathers(G,s,7,.36);s.boss(.065,.06,gem=1)
def d29(G):s=Sh(G,'wing',.10,PL,.012,TR,0,scl=1.22);feathers(G,s,8,.34,TR);s.rays(12,.07,.17,.014,alt=.75);sun(G,s,.085);crown_(G,s.p(0,.12)+Z_*.05,.085,7);s.strip([(0,-.12),(0,-.50)],lambda t:.018*(1-t)+.004,.016)
DN=["Barn Door","Street Buckler","Levy Heater","Pilgrim Kite","Siege Tower","Iron Round","Marsh Serpent","Field Pavise","Hexguard","Gallows Wall",
"Death's Escutcheon","Morningstar","Nightwing","Ribcage","Talon","Eclipse","Gate of Skulls","The Watcher","Drakescale","Oblivion's Maw",
"Banneret's Heater","Rings of Vale","Crusader Kite","Sunface","Lantern of Ode","Golden Bough","Leviathan","Solar Disc","Seraph Wings","The Last Bulwark"]
DGL={12:'#ff4a12',13:'#9dff6a',14:'#b48cff',15:'#ffb040',16:'#ff2a12',17:'#ffd040',18:'#ff5a18',19:'#8a5cff',22:'#7fd4ff',24:'#ffd27a',25:'#9dffb0',26:'#58ffe0',28:'#fff0b8',29:'#ffd870'}
from helms import PAL
def pal(i,kind):
    f='g' if i<10 else 'b' if i<20 else 'o';c=list(PAL[f])
    if kind=='sword':c[0]={'g':'#8d9092','b':'#5a5c62','o':'#c6ccd0'}[f];c[5]='#b5a98c' if i==13 else '#1a1420' if i==17 else '#b5a98c'
    else:
        c[5]={'g':'#5a4330','b':'#b5a98c','o':'#b5a98c'}[f]
        if f=='g':c[3]='#4d1a15' if i==2 else '#2e3d3a';c[0]='#7d8082'
        if i==20:c[3]='#1d4152'
    if i in(26,) and kind=='shield' or i==24 and kind=='sword':c[0]='#5d8a8c'
    if i==28:c[0]='#a4a5a1'
    if i==29:c[0]='#70747a'
    if i==27 and kind=='shield':c[0]='#a8823a'
    return c
if __name__=='__main__':
    a=sys.argv[1] if len(sys.argv)>1 else 'sd';r=range(30) if len(sys.argv)<3 else map(int,sys.argv[2].split(','));r=list(r)
    for t,fn,N,GLX in(('s','sword',SN,SGL),('d','shield',DN,DGL)):
        if t not in a:continue
        for i in r:
            G=Geo();globals()[f'{t}{i}'](G);f=0 if i<10 else 1 if i<20 else 2
            print(fn,i,N[i],finish(G,f'pub/d/{fn}{i}.json',False,dict(name=N[i],c=pal(i,fn)+['#000000',GLX.get(i,'#ffffff')],rust=[.5,.12,.02][f],grime=[.6,.4,.25][f],eng=1 if f==2 else 0,ham=1 if i in(1,5,9) else 0,wood=1 if fn=='shield' and i in(0,3,4,6) else 0,gem=1 if i==17 and fn=='sword' else 0,**(dict(d=Sh.last[0],R=Sh.last[1]) if fn=='shield' else {})),ao_d=.07,nobone=True),flush=True)
