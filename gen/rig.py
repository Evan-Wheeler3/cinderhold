from core import *
R3=lambda ax,d:np.array(M.Rotation(math.radians(d),3,Ve(ax)))
def fr(a,b):
    a=nrm(a);b=np.asarray(b,float);b=nrm(b-a*(a@b));return np.array([a,b,np.cross(a,b)]).T
def to(a,b,a0,b0):return fr(a,b)@fr(a0,b0).T
BP={b[0]:b[1] for b in BONES}
def hand(s,kind):
    """local finger rotations; every joint folds toward the palm, never away"""
    L={};pn=PALM[s];ax=nrm(np.cross(FD[s],pn));sg=1 if s=='l' else -1
    C={'grip':[(68,84,42),(72,86,44),(74,86,44),(74,82,42)],'fist':[(76,92,50)]*4,'relax':[(18,28,16),(24,34,20),(28,38,22),(32,40,22)],'open':[(2,8,5),(0,6,4),(2,7,4),(5,10,6)],'flat':[(4,6,4)]*4}[kind]
    for f in range(2,6):
        d=nrm(J(f'{s}-finger-{f}-2')-J(f'{s}-finger-{f}-1'));n_=nrm(pn-d*(pn@d));a=nrm(np.cross(d,n_))
        for q in range(1,4):L[f'{s}f{f}{q}']=R3(a,C[f-2][q-1])
        if kind=='open':L[f'{s}f{f}1']=R3(pn,(f-3.5)*-7*sg)@L[f'{s}f{f}1']
    t={'grip':(34,30,38),'fist':(34,36,44),'relax':(12,14,14),'open':(-8,4,4),'flat':(4,4,4)}[kind]
    d=nrm(J(s+'-finger-1-3')-J(s+'-finger-1-1'));across=nrm(J(s+'-finger-5-1')-J(s+'-finger-2-1')) # thumb sweeps across, then folds
    a1=nrm(np.cross(d,nrm(pn*.9+across*.5)));a2=nrm(np.cross(d,nrm(across*.9+pn*.35)))
    L[s+'f11']=R3(a1,t[0]);L[s+'f12']=R3(a2,t[1]);L[s+'f13']=R3(a2,t[2]);return L
def fk(L,root=A3(0,0,0)):
    G={};O={}
    for n,p,h in BONES:
        l=L.get(n,np.eye(3))
        if p is None:G[n]=l;O[n]=h+root
        else:G[n]=G[p]@l;O[n]=O[p]+G[p]@(h-HEAD[p])
    return G,O
# where a held grip really sits: the hollow of the closed fist
GRIP={}
for s in'lr':
    G,O=fk(hand(s,'grip'));P=[]
    pt=lambda j,b:O[b]+G[b]@(j-HEAD[b])
    for f in range(2,6):P.append((O[f'{s}f{f}1']+O[f'{s}f{f}2']+O[f'{s}f{f}3']+pt(J(f'{s}-finger-{f}-4'),f'{s}f{f}3'))/4)
    P=np.array(P);c=P.mean(0);a=nrm(P[0]-P[3]);GRIP[s]=(c,a)
def pose(p):
    L={};root=A3(*p.get('root',(0,0,0)))
    for b in('pelvis','spine','chest','neck','head','lclav','rclav'):
        r=np.eye(3)
        for ax,d in p.get(b,()):r=r@R3({'x':(1,0,0),'y':(0,1,0),'z':(0,0,1)}[ax],d)
        L[b]=r
    G,O=fk(L,root);GL_={b:G[b] for b in L}
    def limb(a,b,c,tg,flex,pole):
        A,B,C_=HEAD[a],HEAD[b],HEAD[c];S=O[a];l1,l2=np.linalg.norm(B-A),np.linalg.norm(C_-B);v=A3(*tg)-S;D=min(np.linalg.norm(v),(l1+l2)*.995);v=nrm(v);ca=(l1*l1+D*D-l2*l2)/(2*l1*D);ca=max(-1,min(1,ca))
        pl=A3(*pole);pl=nrm(pl-v*(pl@v));E=S+(v*ca+pl*math.sqrt(1-ca*ca))*l1;T=S+v*D;du,df=nrm(B-A),nrm(C_-B);n0=nrm(np.cross(du,flex));d1,d2=nrm(E-S),nrm(T-E);n1=np.cross(d1,d2);n1=nrm(n1) if np.linalg.norm(n1)>1e-3 else nrm(np.cross(d1,-pl))
        return to(d1,n1,du,n0),to(d2,n1,df,n0),d2
    for s,sg in(('l',1),('r',-1)):
        tg,pole=p[s+'foot'];U,F,_=limb(s+'th',s+'sh',s+'ft',tg,A3(0,0,-1),pole);GL_[s+'th'],GL_[s+'sh']=U,F;yaw,pit=p.get(s+'toe',(sg*12,0));GL_[s+'ft']=R3((0,1,0),yaw)@R3((1,0,0),pit)
        tg,pole=p[s+'hand'];U,F,d2=limb(s+'ua',s+'fa',s+'ha',tg,A3(0,.0,1),pole);GL_[s+'ua']=U;df0=nrm(HEAD[s+'ha']-HEAD[s+'fa']);o=p[s+'or'];dorsal=-PALM[s]
        if o[0]=='sword':
            c,a=GRIP[s];Dr=nrm(A3(*o[1]));H=to(Dr,d2,a,FD[s])
            if abs(Dr@d2)>.97:H=to(Dr,dorsal,a,dorsal)
            # forearm carries most of the roll
            x=F@nrm(np.cross(df0,A3(.2,.9,.3)));y=H@nrm(np.cross(df0,A3(.2,.9,.3)));x,y=nrm(x-d2*(x@d2)),nrm(y-d2*(y@d2));ang=math.degrees(math.atan2(np.cross(x,y)@d2,x@y));F=R3(d2,ang*.7)@F;GL_[s+'fa']=F;GL_[s+'ha']=H
        else:
            N=A3(*o[1]);x=F@nrm(dorsal-df0*(dorsal@df0));N=nrm(N-d2*(N@d2));ang=math.degrees(math.atan2(np.cross(x,N)@d2,x@N));F=R3(d2,ang)@F;GL_[s+'fa']=F;h=F
            if len(o)>2:h=R3(np.cross(d2,N),o[2])@h
            GL_[s+'ha']=h
        for n,r in hand(s,p[s+'grip']).items():L[n]=r
    full={}
    for n,pa,h in BONES:
        if n in GL_:full[n]=GL_[n];L[n]=(full[pa].T@GL_[n]) if pa else GL_[n]
        elif pa in full:full[n]=full[pa]@L.get(n,np.eye(3));L.setdefault(n,np.eye(3))
    # half-bend helpers keep plates from shearing through each other
    def half(R,k):q=Q((1,0,0,0)).slerp(M(R.tolist()).to_quaternion(),k);return np.array(q.to_matrix())
    for s in'lr':L[s+'pd']=half(L[s+'ua'],.52);L[s+'el']=half(L[s+'fa'],.5);L[s+'kn']=half(L[s+'sh'],.5);L[s+'ts']=half(L[s+'th'],.62)
    G,O=fk(L,root);lo=min((O[s+'ft']+G[s+'ft']@(A3(HEAD[s+'ft'][0],.0,z)-HEAD[s+'ft']))[1] for s in'lr' for z in(-.05,.16));
    return L,root,G,O
PO=[('Stand',dict(root=(0,-.012,0),chest=[('y',-6)],head=[('y',8),('x',4)],lfoot=((.17,.077,.05),(.15,0,1)),rfoot=((-.17,.077,-.06),(-.35,0,1)),ltoe=(14,0),rtoe=(-24,0),lhand=((.42,.98,.14),(.6,0,-1)),lor=('n',(1,.1,.45)),lgrip='fist',rhand=((-.42,.93,.16),(-.6,0,-1)),ror=('sword',(-.12,-.62,.78)),rgrip='grip')),
('T-pose',dict(lfoot=((.16,.077,.0),(0,0,1)),rfoot=((-.16,.077,.0),(0,0,1)),ltoe=(6,0),rtoe=(-6,0),lhand=((.80,1.489,.03),(0,-.2,-1)),lor=('n',(0,.15,1)),lgrip='fist',rhand=((-.80,1.489,.03),(0,-.2,-1)),ror=('sword',(0,.98,.2)),rgrip='grip')),
('Guard',dict(root=(0,-.095,.0),pelvis=[('y',-24)],spine=[('y',-6),('x',4)],chest=[('y',-10),('x',3)],neck=[('y',16)],head=[('y',18),('x',3)],lclav=[('z',4)],rclav=[('z',-6)],lfoot=((.16,.077,.26),(.25,0,1)),rfoot=((-.22,.085,-.24),(-.7,0,.8)),ltoe=(2,0),rtoe=(-52,0),lhand=((.10,1.27,.47),(.8,-.6,0)),lor=('n',(.18,.10,1)),lgrip='fist',rhand=((-.46,1.43,-.02),(-.6,-.8,-.3)),ror=('sword',(.10,.80,.58)),rgrip='grip')),
('Strike',dict(root=(0,-.17,.10),pelvis=[('y',-14),('x',6)],spine=[('x',4),('y',-8)],chest=[('y',-14),('x',-6)],neck=[('y',12),('x',4)],head=[('y',14),('x',6)],rclav=[('z',-20)],lclav=[('z',6)],lfoot=((.15,.077,.46),(.2,0,1)),rfoot=((-.22,.125,-.42),(-.35,-.2,1)),ltoe=(4,0),rtoe=(-30,26),lhand=((.46,1.22,.40),(.7,-.8,0)),lor=('n',(.30,.05,1)),lgrip='fist',rhand=((-.20,1.83,.17),(-1,-.1,.35)),ror=('sword',(.42,.62,-.66)),rgrip='grip')),
('Cast',dict(root=(0,-.085,.03),pelvis=[('y',-20)],spine=[('y',-6)],chest=[('y',-12),('x',3)],neck=[('y',14)],head=[('y',18)],lclav=[('z',5),('y',-8)],rclav=[('z',-2)],lfoot=((.16,.077,.30),(.25,0,1)),rfoot=((-.22,.085,-.28),(-.6,0,.8)),ltoe=(4,0),rtoe=(-48,0),lhand=((.20,1.53,.62),(.6,-.9,0)),lor=('n',(.25,.95,-.1),-52),lgrip='open',rhand=((-.50,1.02,-.10),(-.8,.1,-.7)),ror=('sword',(-.42,-.52,.35)),rgrip='grip'))]
def quat(R):q=M(np.asarray(R).tolist()).to_quaternion();return [round(x,5) for x in(q.x,q.y,q.z,q.w)]
out=dict(bones=[[n,-1 if p is None else BI[p],h.round(5).tolist()] for n,p,h in BONES],poses=[])
c,a=GRIP['r'];H=HEAD['rha'] # sword frame inside the hand: +y along the blade, thin side to the palm
F_=fr(a,FD['r']);S=np.array([F_[:,1],F_[:,0],-F_[:,2]]).T
if np.linalg.det(S)<0:S[:,2]*=-1
out['sword']=[(c-H).round(5).tolist(),quat(S)]
for n,p in PO:
    L,root,G,O=pose(p);df=nrm(O['lha']-O['lfa']);do=G['lfa']@nrm(-PALM['l']);N=nrm(do-df*(do@df));up=A3(0,1,0);up=up-N*(up@N);
    if np.linalg.norm(up)<.3:up=-df
    up=nrm(up);W_=np.array([np.cross(up,N),up,N]).T;loc=G['lfa'].T@W_;pos=G['lfa'].T@((O['lha']-O['lfa'])*.72+N*.088)
    out['poses'].append(dict(n=n,r=root.round(4).tolist(),q=[quat(L.get(b[0],np.eye(3))) for b in BONES],sh=[pos.round(4).tolist(),quat(loc)]))
    print(n,'hands',O['lha'].round(2),O['rha'].round(2),'feet',O['lft'].round(2),O['rft'].round(2))
json.dump(out,open('pub/d/rig.json','w'),separators=(',',':'))
# bare head for open helms
G=Geo();hs={i for i in bi if W[i,BI['head']]+W[i,BI['neck']]>.55 or V[i][1]>nrm(1)*0+1.56 and abs(V[i][0])<.12};hf=[f for f in bf if all(i in hs for i in f)];us=sorted({i for f in hf for i in f});rm={v:i for i,v in enumerate(us)}
G.add(V[us],[[rm[i] for i in f] for f in hf],EX,W[us])
for f in fg:pass
es=sorted({i for f in fg for i in f});rm={v:i for i,v in enumerate(es)};G.add(V[es],[[rm[i] for i in f] for f in fg],BK,'head');print('head',finish(G,'pub/d/head.json',False,dict(name='head',c=['#8d6a55']*5+['#86604a','#0c0b0a','#ffffff'],rust=0,grime=.5)))
