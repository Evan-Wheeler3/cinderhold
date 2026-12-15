import numpy as np,cv2,json,base64,gzip
d=np.load('face.npz');P,U,N,SI,SW,IX,E=[d[k] for k in('P','U','N','SI','SW','IX','e')];T=IX.reshape(-1,3)
U0,U1,V0,V1=.625,1.,.135,.830;W_,H_=768,1424
src=cv2.imread('gen/in/skin_old.png')[:,:,::-1].astype(np.float32)/255;S=2048
cr=src[int((1-V1)*S):int((1-V0)*S),int(U0*S):int(U1*S)];cr=cv2.resize(cr,(W_,H_),interpolation=cv2.INTER_CUBIC).clip(0,1)
A=np.stack([(U[:,0]-U0)/(U1-U0),(V1-U[:,1])/(V1-V0)],1) # image space, y down
ins=(A[:,0]>0)&(A[:,0]<1)&(A[:,1]>.02)&(A[:,1]<.98)&(U[:,0]>.63);red=(~ins)&((U[:,0]<.2)|(U[:,1]<.15));rest=(~ins)&~red
A[red]=[.04,.03];A[rest]=[.965,.5]
# where every texel sits on the head
pos=np.zeros((H_,W_,3),np.float32);nor=np.zeros((H_,W_,3),np.float32);m=np.zeros((H_,W_),bool);px=A*[W_,H_]
for t in T:
    if not ins[t].all():continue
    a,b,c=px[t];x0,y0=np.floor(np.min(px[t],0)-1).astype(int);x1,y1=np.ceil(np.max(px[t],0)+2).astype(int);x0=max(0,x0);y0=max(0,y0);gx,gy=np.meshgrid(np.arange(x0,min(W_,x1)),np.arange(y0,min(H_,y1)))
    dn=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if abs(dn)<1e-9:continue
    w0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/dn;w1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/dn;w2=1-w0-w1;k=(w0>-.05)&(w1>-.05)&(w2>-.05)
    yy,xx=gy[k],gx[k]
    pos[yy,xx]=w0[k][:,None]*P[t[0]]+w1[k][:,None]*P[t[1]]+w2[k][:,None]*P[t[2]];nor[yy,xx]=w0[k][:,None]*N[t[0]]+w1[k][:,None]*N[t[1]]+w2[k][:,None]*N[t[2]];m[yy,xx]=1
rg=np.random.default_rng(5)
def fbm(q,o=4,s0=1.):
    r=np.zeros(q.shape[:2],np.float32);a=1
    for k in range(o):
        n=64;L=rg.standard_normal((n,n,n)).astype(np.float32);z=(q*s0*2**k)%n;i=z.astype(int);f=z-i;f=f*f*(3-2*f)
        g=lambda a,b,c:L[(i[...,0]+a)%n,(i[...,1]+b)%n,(i[...,2]+c)%n]
        l=lambda a,b,t:a+(b-a)*t
        r+=a*l(l(l(g(0,0,0),g(1,0,0),f[...,0]),l(g(0,1,0),g(1,1,0),f[...,0]),f[...,1]),l(l(g(0,0,1),g(1,0,1),f[...,0]),l(g(0,1,1),g(1,1,1),f[...,0]),f[...,1]),f[...,2]);a*=.5
    return r
X,Y,Z=pos[...,0],pos[...,1],pos[...,2];ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));mix=lambda a,b,k:a*(1-k[...,None])+np.array(b,np.float32)*k[...,None]
n1=fbm(pos,4,60);n2=fbm(pos+.7,4,160);n3=fbm(pos+1.9,3,420)
c=cr.copy();lum=c@np.array([.3,.59,.11],np.float32);blur=cv2.GaussianBlur(lum,(0,0),14);hp=lum-cv2.GaussianBlur(lum,(0,0),3.2);lp=lum-blur
g=lum[...,None];c=g+(c-g)*.42;c=c*np.array([.86,.85,.80],np.float32)*.90+ (hp*(1.7-1.0*ss(.22,.10,Z)*0)+lp*.8)[...,None] # deathly
c*=(1+.10*n1+.05*n2)[...,None];c=mix(c,[.36,.30,.22],.30*ss(.2,1.4,n1)) # blotches
c=mix(c,[.30,.12,.11],.40*ss(.3,1.5,fbm(pos+3,3,90))*ss(.06,.13,Z))
H=hp*(.45+.65*ss(.02,.09,Z)*ss(1.83,1.79,Y))+lp*.4+n3*.012+n2*.010
for ex,ey,ez,er in E: # sunken sockets
    dd=np.sqrt(((X-ex)/1.25)**2+((Y-ey+.003)/1.0)**2);k=ss(.034,.011,dd)*ss(.06,.10,Z);c=mix(c,[.115,.060,.058],.80*k);c=mix(c,[.33,.05,.04],.65*ss(.019,.0145,np.sqrt((X-ex)**2+((Y-ey)*1.25)**2))*ss(.08,.11,Z))
ch=np.exp(-(((np.abs(X)-.047)/.017)**2+((Y-1.69)/.026)**2))*ss(.04,.09,Z);c=mix(c,[.17,.12,.105],.62*ch)
li=np.exp(-((X/.026)**4+((Y-1.668)/.0085)**2))*ss(.12,.15,Z)
vn=np.abs(fbm(pos+9,3,75));vk=ss(.10,.0,vn)*(ss(.045,.06,np.abs(X))*ss(1.70,1.75,Y)+.6*ss(1.68,1.64,Y))*ss(-.02,.06,Z);c=mix(c,[.20,.21,.25],.50*np.clip(vk,0,1));H+=vk*.03
# the crown has sat there for longer than he remembers: a raw band where it bit
band=np.exp(-((Y-1.800-.10*(Z-.15)*0-n1*.0035)/.0085)**2)*ss(-.06,-.02,Z);raw=band*ss(-.5,.7,n2+n1*.7);c=mix(c,[.24,.035,.025],.92*raw);c=mix(c,[.50,.36,.28],.45*band*(1-raw));H-=raw*.10;H+=band*.05*n3
def poly(pts,r,j=.0016):
    q=pos+np.stack([n2,n3,n2*0],-1)*j;b=np.full(X.shape,9.,np.float32)
    for a,e in zip(pts[:-1],pts[1:]):a,e=np.array(a),np.array(e);t=np.clip(((q-a)@(e-a))/((e-a)@(e-a)),0,1);b=np.minimum(b,np.linalg.norm(q-a-t[...,None]*(e-a),axis=-1))
    return np.clip(1-b/r,0,1)
def near(x,y,zmin=.06):k=np.where((m)&(Z>zmin),(X-x)**2+(Y-y)**2,9);i=np.unravel_index(k.argmin(),k.shape);return pos[i]
def scar(pts,r,fresh=0):
    global c,H
    p3=[near(*q) for q in pts];s=poly(p3,r);o=poly(p3,r*2.4);c=mix(c,[.30,.11,.095],.75*ss(0,.6,o));c=mix(c,[.60,.42,.36] if not fresh else [.22,.02,.015],.85*ss(.15,.7,s));H+=ss(.3,0,np.abs(s-.12))*.0-ss(.1,.8,s)*.16+ss(0,.5,o)*.07
scar([(.040,1.822),(.034,1.778),(.028,1.745),(.034,1.712),(.041,1.678),(.036,1.650)],.0036)
scar([(-.052,1.735),(-.040,1.700),(-.024,1.682)],.0026);scar([(-.010,1.690),(-.013,1.668),(-.010,1.645)],.0024);scar([(.012,1.83),(-.004,1.81)],.0026)
scar([(-.030,1.80),(-.042,1.772)],.003,1)
# blood run down from the band
for x0,yl,w in((-.034,1.700,.0030),(-.046,1.665,.0026),(.016,1.765,.0022),(.052,1.69,.0026),(.003,1.772,.0018)):
    k=np.exp(-((X-x0-.004*np.sin(Y*140+x0*90))/w)**2)*ss(yl-.004,yl+.01,Y)*ss(1.806,1.798,Y)*ss(.03,.07,Z);c=mix(c,[.165,.012,.010],.93*ss(.25,.6,k));H+=ss(.25,.7,k)*.05
dirt=ss(.15,1.2,n1+n2*.5);c=mix(c,[.10,.085,.07],.38*dirt)
c*=(.72+.28*ss(.30,.95,nor[...,1]*.5+.65))[...,None] # light only from above, baked faintly
for i in range(40): # bleed islands
    if m.all():break
    k=cv2.dilate(m.astype(np.uint8),np.ones((3,3)))>0;ad=k&~m
    if not ad.any():break
    w=cv2.blur(m.astype(np.float32),(3,3))+1e-6;b=cv2.blur(c*m[...,None],(3,3))/w[...,None];h=cv2.blur(H*m,(3,3))/w;c[ad]=b[ad];H[ad]=h[ad];m=k
H=H.astype(np.float32)
# eye, painted into an unused corner
ES=150;gy,gx=np.mgrid[0:ES,0:ES];rx=(gx-ES/2)/(ES/2);ry=(gy-ES/2)/(ES/2);r=np.hypot(rx,ry);an=np.arctan2(ry,rx);q=np.stack([np.cos(an)*3,np.sin(an)*3,r*2],-1).astype(np.float32)
ve=np.abs(fbm(q,3,3.2));e=np.ones((ES,ES,3),np.float32)*np.array([.62,.56,.47],np.float32);e=mix(e,[.48,.06,.04],.85*ss(.14,.0,ve)*ss(.35,.8,r));e=mix(e,[.42,.10,.07],.6*ss(.6,1.,r))
ir=fbm(np.stack([np.cos(an)*9,np.sin(an)*9,r*1.2],-1).astype(np.float32),2,2.);ik=ss(.50,.46,r);e=mix(e,[.46,.52,.54],ik);e*=(1+.22*ir*ik)[...,None];e=mix(e,[.05,.06,.07],ss(.40,.49,r)*ik);e=mix(e,[.10,.11,.12],ss(.17,.13,r)*.9);e=mix(e,[.62,.66,.66],.35*ss(.5,.1,r))
EX0,EY0=20,H_-ES-20;c[EY0-12:EY0+ES+12,EX0-12:EX0+ES+12]=[.42,.12,.09];c[EY0:EY0+ES,EX0:EX0+ES]=e;H[EY0-12:EY0+ES+12,EX0-12:EX0+ES+12]=0
c[0:70,0:70]=[.10,.012,.010];H[0:70,0:70]=0
gx_=cv2.Sobel(H,cv2.CV_32F,1,0,ksize=3)*3.2;gy_=cv2.Sobel(H,cv2.CV_32F,0,1,ksize=3)*3.2;nn=np.stack([-gx_,gy_,np.ones_like(H)],-1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
out=np.concatenate([c.clip(0,1),nn*.5+.5],1);cv2.imwrite('pub/d/face.webp',(out[:,:,::-1]*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]);cv2.imwrite('facetex.png',(out[:,:,::-1]*255).astype(np.uint8))
# eyeballs
Pl,Nl,Al,Sl,Wl,Tl=[P],[N],[A],[SI],[SW],[T];o=len(P);hb=4 # head bone index
for ex,ey,ez,er in E:
    n,k=18,12;vs=[];
    for i in range(k+1):
        for j in range(n+1):
            t=np.pi*i/k*.62;f=2*np.pi*j/n;vs.append((np.sin(t)*np.cos(f),np.sin(t)*np.sin(f),np.cos(t)))
    v=np.array(vs);rr=er*.985;Pl.append(v*rr+[ex,ey,ez]);Nl.append(v);Al.append(np.stack([(EX0+ES/2+v[:,0]*ES*.5*.98)/W_,(EY0+ES/2-v[:,1]*ES*.5*.98)/H_],1));Sl.append(np.tile([hb,0,0,0],(len(v),1)));Wl.append(np.tile([1.,0,0,0],(len(v),1)))
    Tl.append(np.array([[a,a+n+1,a+1] if q==0 else [a+1,a+n+1,a+n+2] for i in range(k) for j in range(n) for a in[i*(n+1)+j] for q in(0,1)])+o);o+=len(v)
P2,N2,A2,S2,W2,T2=[np.concatenate(x) for x in(Pl,Nl,Al,Sl,Wl,Tl)]
b=lambda a,t:base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
w8=np.round(W2*255).astype(int);w8[:,0]+=255-w8.sum(1)
json.dump(dict(n=len(P2),p=b(P2,np.float32),r=b(np.round(N2*127),np.int8),u=b(A2,np.float32),i=b(T2,np.uint16),s=b(S2,np.uint8),w=b(w8,np.uint8)),open('pub/d/face.json','w'))
np.savez('face2.npz',P=P2,A=A2,T=T2);import os;print(len(P2),len(T2),os.path.getsize('pub/d/face.webp')//1024,os.path.getsize('pub/d/face.json')//1024,'KB')
