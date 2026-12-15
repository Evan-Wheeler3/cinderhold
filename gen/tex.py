# tileable surface detail: rg = normal, b = cavity/wear mask. one strip, 10 layers
import numpy as np,math
from PIL import Image
from numpy.fft import fft2,ifft2
N=512;rs=np.random.RandomState(7);y,x=np.mgrid[0:N,0:N]/N
def noise(b,seed):
    r=np.random.RandomState(seed);f=np.fft.fftfreq(N)*N;k=np.sqrt(f[:,None]**2+f[None]**2);k[0,0]=1;a=k**(-b);a[0,0]=0;n=ifft2(fft2(r.randn(N,N))*a).real;n=(n-n.min())/(n.max()-n.min());return n
def blur(h,s):f=np.fft.fftfreq(N);g=np.exp(-2*(np.pi*s)**2*(f[:,None]**2+f[None]**2));return ifft2(fft2(h)*g).real
def vor(n,seed,jit=1.,m=2):
    r=np.random.RandomState(seed);g=int(round(math.sqrt(n)));p=np.array([((i+.5+(r.rand()-.5)*jit)/g,(j+.5+(r.rand()-.5)*jit)/g) for i in range(g) for j in range(g)]);d=np.full((N,N,2),9.)
    for a,b in p:
        dx=np.abs(x-a);dx=np.minimum(dx,1-dx);dy=np.abs(y-b);dy=np.minimum(dy,1-dy);q=np.hypot(dx,dy);m=q<d[...,0];d[...,1]=np.where(m,d[...,0],np.minimum(d[...,1],q));d[...,0]=np.where(m,q,d[...,0])
    return d[...,0]*g,(d[...,1]-d[...,0])*g
def line(h,pts,w,v):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        n=int(max(abs(x1-x0),abs(y1-y0))*N*1.4)+2;t=np.linspace(0,1,n);X=np.round((x0+(x1-x0)*t)*N).astype(int);Y=np.round((y0+(y1-y0)*t)*N).astype(int)
        for a in range(-w,w+1):
            for b in range(-w,w+1):
                if a*a+b*b<=w*w:h[(Y+a)%N,(X+b)%N]=v
def scratches(n,seed,L=.4):
    h=np.zeros((N,N));r=np.random.RandomState(seed)
    for _ in range(n):a=r.rand()*6.28;l=r.rand()**2*L+.03;x0,y0=r.rand(2);line(h,[(x0,y0),(x0+math.cos(a)*l*.5,y0+math.sin(a)*l*.5),(x0+math.cos(a+.1)*l,y0+math.sin(a+.1)*l)],0,-r.rand())
    return blur(h,.7)
def pack(h,s,mask):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(dx*dx+dy*dy+1);return np.dstack([(-dx/l*.5+.5)*255,(dy/l*.5+.5)*255,np.clip(mask,0,1)*255]).astype('u1')
nn=lambda a:(a-a.min())/(a.max()-a.min());L=[]
big,mid,fin=noise(1.9,1),noise(1.3,2),noise(.8,3)
# 0 battered steel
d0,_=vor(36,4);pit=np.clip((fin-.66)*6,0,1);h=big*.9-np.exp(-(d0*2.6)**2)*.16+scratches(340,5,.10)*.16-pit*.22+scratches(8,6,.06)*.2;L.append(pack(h,5.5,nn(big*.55+mid*.5)*.8+.1-scratches(150,5)*.6*-1*0))
# 1 hammered
d1,_=vor(196,8,.8);h=np.minimum(d1**2*1.1,.55)*1.5+big+scratches(60,9)*.6;L.append(pack(h,6,nn(mid*.6+big*.5)))
# 2 engraved scrollwork
h=np.ones((N,N))
for gx in range(2):
    for gy in range(2):
        for sx in(-1,1):
            for sy in(-1,1):
                cx,cy=(gx+.5)/2,(gy+.5)/2;T=np.linspace(0,1,60);r=.105*(1-T)**.8+.006;a=T*9.5;line(h,[(cx+sx*(.122+r_*math.cos(a_)),cy+sy*(.122+r_*math.sin(a_))) for r_,a_ in zip(r,a)],2,0)
                line(h,[(cx+sx*t*.25,cy+sy*(.018+.05*math.sin(t*3.1))) for t in np.linspace(0,1,20)],2,0)
                for q in range(4):a=q*1.3;line(h,[(cx+sx*(.122+.112*math.cos(a)),cy+sy*(.122+.112*math.sin(a))),(cx+sx*(.122+.145*math.cos(a+.25)),cy+sy*(.122+.145*math.sin(a+.25)))],2,0)
h=blur(h,1.1);L.append(pack(h*1.5+big*.6+scratches(60,11)*.5,3.2,.35+.65*h*nn(mid+.6)))
# 3 chain mail: overlapping rings
h=np.zeros((N,N));g=16
for row in range(2*g):
    for col in range(g):
        cx=(col+.5*(row%2))/g;cy=row/(2*g);dx=x-cx;dx-=np.round(dx);dy=y-cy;dy-=np.round(dy);m=(abs(dx)<1.3/g)&(abs(dy)<1.3/g);r=np.hypot(dx,dy*1.05)*g;t=np.clip(1-((r-.56)/.135)**2,0,None)**.5*(1+.45*dy*g*(1 if row%2 else -1));h=np.where(m,np.maximum(h,t),h)
L.append(pack(h,5,nn(h)**.7))
# 4 leather
_,e=vor(1100,12);h=np.minimum(e*1.8,.5)+mid*1.5+scratches(60,13)*.7;L.append(pack(blur(h,.8),4.5,nn(np.minimum(e*2,.5)*.5+mid+big*.5)))
# 5 cloth weave
k=64;h=np.where(((x*k).astype(int)+(y*k).astype(int))%2==0,np.abs(np.sin(x*k*math.pi)),np.abs(np.sin(y*k*math.pi)))*.8+mid*2.4;L.append(pack(h,3.2,nn(h*.25+big+mid*.5)))
# 6 wood planks
pl=(x*4)%1;gr=np.sin((x*4+.35*noise(2.2,14)*3+.2*(x*4).astype(int))*2*math.pi*5)*.25;h=np.minimum(np.minimum(pl,1-pl)*16,1)*1.2+gr+fin*.4+np.repeat(np.repeat(rs.rand(1,4),N,0),N//4,1)*.2;L.append(pack(blur(h,.7),5,nn(gr+mid)*np.minimum(np.minimum(pl,1-pl)*14,1)))
# 7 bone/horn
h=noise(1.6,15);f=np.fft.fftfreq(N)*N;st=ifft2(fft2(np.random.RandomState(16).randn(N,N))*np.exp(-(f[None]/40)**2-(f[:,None]/5)**2)).real;h=nn(st)*1.2+mid*.8+np.clip((.36-fin)*4,0,1)*-.5;L.append(pack(h,5,nn(h)))
# 8 skin / worn organic
h=mid*1.2+fin*.25;L.append(pack(h,2.4,nn(big*.6+mid)))
# 9 cut stone
bx,by=3,5;row=(y*by).astype(int);u=(x*bx+.5*(row%2)+.0)%1;v=(y*by)%1;ed=np.minimum(np.minimum(u,1-u)/bx,np.minimum(v,1-v)/by);ed=ed+(mid-.5)*.012;h=np.clip(ed*70,0,1)*1.6+big*1.4+mid*1.1+fin*.3;L.append(pack(h,4.5,np.clip(ed*60,0,1)*(.35+.65*nn(mid+big*.8))))
Image.fromarray(np.concatenate(L)).save('pub/d/tex.webp',quality=90,method=6)
