# bakes the fight's sound set: public-domain recordings, layered, driven and placed in a stone hall
import sys,os,json,base64,subprocess,numpy as np
sys.path.insert(0,'gen')
from feat import load,R
from scipy.signal import fftconvolve,butter,sosfilt
from functools import lru_cache
SR=44100;rg=np.random.default_rng(7)
A='kenney_impactsounds/Audio/';G='kenney_rpgaudio/Audio/';M='100-CC0-wood-metal-SFX/';X='80-CC0-RPG-SFX/';C1='80-CC0-creature-SFX/';C2='80-CC0-creature-sfx-2/';B='75-cc0-breaking-falling-hit-sfx/bfh1_';W='Micro Pack - Organic Wooshes/';K='Micro Pack - Kitchen Knives/'
@lru_cache(None)
def raw(p):
    x=load(R+p);assert len(x),p
    a=abs(x);i=np.argmax(a>a.max()*.06);return (x[max(0,i-60):]/a.max()).astype(np.float64)
def S(p,rate=1.,g=1.,at=0.,hp=0,lp=0,dec=0,cut=0):
    x=raw(p)
    if rate!=1:n=int(len(x)/rate);x=np.interp(np.arange(n)*rate,np.arange(len(x)),x)
    if cut:x=x[:int(cut*SR)].copy();n=min(len(x),600);x[-n:]*=np.linspace(1,0,n)
    x=flt(x,hp,lp)
    if dec:x=x*np.exp(-np.arange(len(x))/SR/dec)
    return(x*g,at)
def flt(x,hp=0,lp=0,o=2):
    if hp:x=sosfilt(butter(o,hp,'hp',fs=SR,output='sos'),x)
    if lp:x=sosfilt(butter(o,lp,'lp',fs=SR,output='sos'),x)
    return x
def mix(*L):
    n=max(int(a*SR)+len(x) for x,a in L);o=np.zeros(n)
    for x,a in L:i=int(a*SR);o[i:i+len(x)]+=x
    return o
def T(d):return np.arange(int(d*SR))/SR
def noise(d,dec,hp=0,lp=0,g=1.,at=0.,atk=.002):t=T(d);return(flt(rg.standard_normal(len(t)),hp,lp)*np.exp(-t/dec)*np.minimum(1,t/atk)*np.minimum(1,(d-t)/(.2*d))*g,at)
def sub(f0,f1,d,g=1.,at=0.):t=T(d*6);f=f1+(f0-f1)*np.exp(-t/(d*.35));return(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/d)*np.minimum(1,t/.002)*g,at)
# a struck steel bar: dense detuned partials that beat against each other, never a clean note
def steel(d,g=1.,base=520,n=26,at=0.,bright=1.):
    t=T(d*4);o=np.zeros(len(t));f=base*np.sort(rg.uniform(1,15,n))**1.04
    for q in f:
        if q>13000:continue
        a=rg.uniform(.35,1)*(q/base)**(-.25/bright);dd=d*rg.uniform(.35,1)*(1.5-.9*min(1,q/9000))
        for s in(1,1+rg.uniform(.0015,.006)):o+=a*np.sin(2*np.pi*q*s*t+rg.uniform(0,6.3))*np.exp(-t/dd)
    o*=1+.35*flt(rg.standard_normal(len(t)),0,220)*6 # grit on the ring
    return(o/abs(o).max()*g,at)
# two edges grinding past each other
def scrape(d,g=1.,at=0.,f=2600):
    t=T(d);e=np.zeros(len(t));p=0
    while p<len(t):e[int(p)]=rg.uniform(.4,1);p+=SR/rg.uniform(170,420)*(1+p/len(t))
    k=np.exp(-T(.006)/.0012);o=flt(fftconvolve(e,k)[:len(t)]*rg.standard_normal(len(t)),f,9500)*np.sin(np.pi*np.minimum(1,t/d)**.55);return(o/abs(o).max()*g,at)
def ir(rt,bright):
    t=T(rt*1.1);o=np.zeros(len(t))
    for lo,hi,k in((120,700,1.),(700,2500,.72),(2500,bright,.38)):o+=flt(rg.standard_normal(len(t)),lo,hi)*np.exp(-6.9*t/(rt*k))*k
    for d,a in((.011,5),(.019,4),(.031,3.4),(.047,2.4)):o[int(d*SR)]+=a*3*o.std()
    o[:int(.008*SR)]=0;return o/np.sqrt((o*o).sum())
HALL=ir(1.5,6000)
def bal(x,lo,hi):
    l=flt(x,0,150);h=flt(x,2600,0);m=x-l-h;ph=flt(np.tanh(l/(abs(l).max()+1e-9)*5),170,900);k=m.std()+1e-9 # weight a phone speaker can actually play
    l=l*min(1,lo*k/(l.std()+1e-9));return l+m+h*np.clip(hi*k/(h.std()+1e-9),.6,5)+ph*k*.55/(ph.std()+1e-9)
def fin(x,drive=1.6,wet=.2,tail=.9,hp=38,lp=0,pk=.89,lo=.75,hi=.5):
    x=bal(x/abs(x).max(),lo,hi) if lo else x;x=x/abs(x).max();x=np.tanh(x*drive+.10)-np.tanh(.10) # asymmetric saturation, like an overdriven desk
    x=flt(x,hp,lp);x/=abs(x).max();x=np.concatenate([x,np.zeros(int(tail*SR))])
    if wet:w=fftconvolve(x,HALL)[:len(x)];x=x+w/abs(w).max()*wet
    n=int(.12*SR);x[-n:]*=np.linspace(1,0,n)**2;e=abs(x);k=len(x)-np.argmax(e[::-1]>e.max()*.004);x=x[:k];x[-400:]*=np.linspace(1,0,400);return x/abs(x).max()*pk
OUT={}
def put(n,x,kb=80):OUT.setdefault(n,[]).append((x,kb))
r=lambda a,b:rg.uniform(a,b);ch=lambda *a:a[rg.integers(len(a))]
for i in range(6): # blade on blade
    put('clash',fin(mix(S(M+f'hammer_0{i%4+1}.ogg',r(.62,.8),.8),S(M+f'metal_hit_0{(1,4,5,2,3,1)[i]}.ogg',r(.55,.7),.7),S(A+f'impactMetal_heavy_00{i%5}.ogg',r(.6,.75),1.1),S(A+f'impactPlate_medium_00{i%5}.ogg',r(.7,.85),.5),steel(r(.13,.2),.42,r(380,560)),scrape(r(.12,.2),.38,.012),noise(.05,.008,1800,0,.8),sub(110,52,.07,.7)),2.4,.20,.9,lo=.5,hi=.95))
for i in range(3): # perfect deflection: bigger, longer, deeper
    put('perfect',fin(mix(S(M+f'hammer_0{i+1}.ogg',.58,1),S(M+f'metal_sheet_0{i+1}.ogg',.62,.6),S(A+f'impactMetal_heavy_00{i}.ogg',.5,1.2),S(A+f'impactPlate_heavy_00{i}.ogg',.7,.8),steel(r(.22,.3),.5,r(300,420),44),scrape(.34,.45,.015),noise(.06,.01,1500,0,.9),sub(120,38,.16,1)),2.8,.30,1.5,lo=.5,hi=.95))
for i in range(4): # boss catches your blade on his
    put('guard',fin(mix(S(A+f'impactMetal_heavy_00{i}.ogg',.52,1.2),S(M+f'metal_sheet_0{(4,5,2,1)[i]}.ogg',.6,.6),S(M+f'hammer_0{i+1}.ogg',.5,.6),steel(r(.09,.14),.35,r(240,330)),scrape(r(.18,.26),.5,.02,1900),S(A+f'impactPunch_heavy_00{i}.ogg',.7,.6),sub(95,44,.09,.8)),2.6,.2,.9,lp=9000,lo=.55,hi=.7))
for i in range(4): # shield
    put('block',fin(mix(S(A+f'impactPlank_medium_00{i}.ogg',.62,1.),S(A+f'impactPlate_heavy_00{i}.ogg',.62,1.),S(A+f'impactPunch_heavy_00{i}.ogg',.62,.8),S(B+f'metal_hit_0{(2,4,5,3)[i]}.ogg',.7,.45),scrape(.14,.25,.02,1500),sub(90,40,.11,.9)),2.5,.2,.8,lp=7500))
for i in range(6): # sword through plate and what is under it
    put('hit',fin(mix(S(A+f'impactPlate_heavy_00{i%5}.ogg',r(.72,.88),.85),S(A+f'impactPunch_heavy_00{(i+2)%5}.ogg',r(.75,.9),.95),S(M+f'metal_hit_0{(1,3,4,5,1,3)[i]}.ogg',r(.6,.75),.5),S(C1+'eat_02.ogg',r(.7,.95),.5,.02,hp=200),S(B+f'breaking_0{i%3+1}.ogg',r(.7,.9),.4,.01,cut=.25),S(X+f'chain_0{i%3+1}.ogg',r(.75,.95),.16,.07),noise(.1,.02,700,5000,.5),sub(105,42,.09,1)),2.6,.15,.8,lo=.6,hi=.7))
for i in range(3): # crits and combos
    put('hitbig',fin(mix(S(A+f'impactPlate_heavy_00{i}.ogg',.55,1),S(A+f'impactPunch_heavy_00{i}.ogg',.6,1),S(A+f'impactMining_00{i}.ogg',.8,.7),S(M+f'metal_slam_01.ogg',.8,.5),S(C1+'eat_02.ogg',.6,.6,.02,hp=180),S(B+f'breaking_0{i+1}.ogg',.6,.6,.01,cut=.4),S(M+f'metal_falling_0{i%2+1}.ogg',.75,.25,.12),noise(.16,.035,500,4500,.6),sub(115,34,.2,1.1)),3,.26,1.2,lo=.8,hi=.65))
for i in range(3): # you are hit
    put('hurt',fin(mix(S(A+f'impactPunch_heavy_00{i+1}.ogg',.62,1.2),S(A+f'impactPlate_heavy_00{i+1}.ogg',.6,.8),S(B+f'metal_falling_0{i+1}.ogg',.75,.35,.05),S(M+f'metal_sheet_0{i+1}.ogg',.6,.3),sub(90,36,.16,1.1),noise(.1,.03,150,2200,.5)),3,.16,.8,lp=6500))
sw=['Swish 1','Swish 6','Classic Swish 2','Slash','Swish 4','Swish 2']
for i in range(5): # your sword through air
    put('cut',fin(mix(S(W+sw[i]+'.wav',r(.62,.8),1,hp=140,dec=.11),S(X+f'blade_0{i%3+1}.ogg',r(.7,.85),.10),(noise(.26,.06,260,1500,.35,0,.05))),1.5,.07,.35,hp=90,lo=0),64)
for i in range(4): # two metres of iron through air
    t=T(.5);e=np.sin(np.pi*np.minimum(1,t/.42))**2.2;n=flt(rg.standard_normal(len(t)),90,900)*e;n/=abs(n).max()
    put('heavy',fin(mix(S(W+sw[i]+'.wav',r(.34,.42),.9,.09,hp=70,dec=.2),(n*.75,0),S(W+'Twirl Smol 3.wav',.6,.25,0,cut=.6,dec=.3)),2,.10,.5,hp=45,lo=.8,hi=.3),64)
for i in range(3): # the edge catching light: parry now
    put('glint',fin(mix(S(K+f'Big Knife - Tap {i+1}.wav',r(.72,.8),.6,dec=.16),S(K+'Small Knife - Unsheath 2.wav',.8,.4,0,hp=1800,cut=.3),steel(.09,.22,900,18)),1.6,.16,.6,hp=700,lo=0),64)
def voice(L,p,drive=4,rough=31,wet=.2,tail=.9,lp=3800):
    x=mix(*[S(q,p*s,g,a) for q,s,g,a in L]);x/=abs(x).max();t=np.arange(len(x))/SR
    env=np.sqrt(np.maximum(0,flt(x*x,0,18)));env/=env.max()
    am=.62+.38*np.abs(np.sin(np.pi*rough*t+2.2*np.sin(2*np.pi*3.1*t)));br=rg.standard_normal(len(x));b=sum(flt(br,f*.8,f*1.2)*g for f,g in((430,1.),(1050,.8),(2300,.45)));b=b/b.std()*.2*env
    return fin(np.tanh(x*drive)*am+b*am*1.1+np.sin(2*np.pi*np.cumsum(48+14*env)/SR)*env*.35,1.7,wet,tail,60,lp,lo=.6,hi=.35)
V=[(C2+'grunt_07.ogg',C1+'grunt_03.ogg'),(C1+'grunt_01.ogg',C2+'misc_10.ogg'),(C2+'monster_08.ogg',X+'creature_hurt_01.ogg'),(C2+'misc_11.ogg',C1+'grunt_03.ogg')]
for a,b in V:put('grunt',voice([(a,1,1,0),(b,.9,.7,.02)],.72))
for a,b in(V[2],V[0],(X+'creature_hurt_01.ogg',C2+'monster_08.ogg')):put('effort',voice([(a,1.1,1,0),(b,1,.5,.03)],.82,4,37,.14,.6))
for q,a in((.55,X+'creature_monster_03.ogg'),(.6,C2+'monster_20.ogg')):put('growl',voice([(a,1,1,0),(C1+'roar_02.ogg',.9,.7,.1)],q,3.5,24,.22,.9,2600))
for p in(.52,.46):put('roar',voice([(C2+'roar_05.ogg',1,1,0),(X+'creature_roar_03.ogg',.8,.9,.05),(C1+'monster_07.ogg',.8,.6,0),(C2+'roar_06.ogg',.85,.8,.35),(C2+'monster_20.ogg',.8,.5,.2)],p,5,27,.42,1.7,4600),96)
put('dying',voice([(C2+'monster_20.ogg',.8,1,0),(X+'creature_die_01.ogg',.7,.8,.5),(C1+'grunt_01.ogg',.7,.6,.9)],.55,3.5,21,.4,1.8,2600))
for i in range(3): # greatsword into flagstones
    put('slam',fin(mix(S(A+f'impactMining_00{i}.ogg',.55,1.2),S(M+'metal_slam_01.ogg',.6,.8),S(A+f'impactMetal_heavy_00{i}.ogg',.45,.8),S(B+f'rock_breaking_01.ogg',.6,.6,.02),S(B+f'rock_falling_0{(1,3,1)[i]}.ogg',.7,.35,.16),S(X+f'stones_0{i+1}.ogg',.65,.3,.22),steel(.16,.2,210,16),noise(.5,.11,60,1400,.6),sub(88,27,.34,1.3)),3,.35,1.7,hp=28),96)
for i in range(2): # his guard gives way
    put('break',fin(mix(S(M+f'metal_sheet_0{i*2+1}.ogg',.45,1),S(A+f'impactMetal_heavy_00{i+1}.ogg',.42,1.1),S(M+f'hammer_0{i+1}.ogg',.45,.9),steel(.34,.5,230,46),scrape(.5,.5,.03,1600),S(M+'metal_falling_01.ogg',.62,.45,.18),S(B+'metal_falling_01.ogg',.6,.4,.3),sub(100,30,.4,1.2),noise(.3,.07,300,4000,.6)),3,.42,2),96)
for i in range(5):put('armor',fin(mix(S(X+f'metal_0{i%3+1}.ogg',r(.7,.85),.5),S(G+'metalClick.ogg',r(.7,.9),.4,.02),S(X+f'chain_0{i%3+1}.ogg',r(.7,.9),.3),S(G+'dropLeather.ogg',r(.7,.9),.5)),1.6,.1,.4,lp=6500),56)
for i in range(5):put('step',fin(mix(S(A+f'footstep_concrete_00{i}.ogg',r(.6,.75),1),S(A+f'impactPlate_light_00{i}.ogg',r(.6,.8),.35,.01),S(X+f'chain_0{i%3+1}.ogg',r(.7,.9),.12,.03),sub(80,45,.05,.6)),1.9,.12,.4,lp=5500),56)
for i in range(2):put('magic',fin(mix(S(X+f'spell_fire_0{i+3}.ogg',.62,1,hp=60),S(X+f'spell_fire_05.ogg',.5,.7),S(C1+'misc_09.ogg',.5,.5),noise(1.1,.5,70,700,.5,0,.4),sub(70,40,.5,.5)),2.6,.3,1.2,lp=7000))
for i in range(2):put('boom',fin(mix(S(A+f'impactMining_00{i+3}.ogg',.5,1.2),S(X+'spell_fire_06.ogg',.5,.9),S(X+'spell_01.ogg',.5,.5),S(B+'rock_falling_01.ogg',.7,.3,.2),noise(.8,.2,50,2400,.8),sub(92,26,.4,1.3)),3,.36,1.6,hp=28),96)
put('fall',fin(mix(S(M+'metal_falling_01.ogg',.6,.7),S(B+'metal_falling_02.ogg',.55,.6,.1),S(A+'impactPlate_heavy_004.ogg',.5,1),S(A+'impactPunch_heavy_002.ogg',.5,1,.02),S(B+'metal_falling_01.ogg',.6,.5,.35),S(X+'chain_03.ogg',.7,.3,.3),sub(75,34,.2,.9)),2.4,.3,1.4))
put('stab',fin(mix(S(X+'blade_02.ogg',.55,.5),S(G+'knifeSlice.ogg',.55,.7,hp=300),S(C1+'eat_02.ogg',.5,.9,.05,hp=120),S(C1+'eat_01.ogg',.6,.3,.09),S(A+'impactPlate_heavy_001.ogg',.55,.9,.02),scrape(.4,.35,.05,1300),sub(95,34,.22,1,.02)),2.8,.22,1.1))
put('drum',fin(mix(S(A+'impactPunch_heavy_002.ogg',.42,1),S(A+'impactPlank_medium_002.ogg',.36,.7),noise(.2,.05,50,500,.5),sub(84,38,.3,1.3)),2.2,.4,1.6,lp=1800,hp=28))
Z=X+'creature_slime_0'
for i in range(4):put('gore',fin(mix(S(Z+f'{i+1}.ogg',r(.6,.8),1,.01),S(C1+'eat_02.ogg',r(.5,.7),.8,0,hp=120),S(C1+'eat_04.ogg',r(.5,.65),.4,.04),S(B+f'breaking_0{i%3+1}.ogg',r(.5,.65),.35,0,cut=.2),noise(.12,.03,300,2600,.5),sub(95,40,.07,.6)),2.4,.12,.6,hi=.5))
for i in range(2):put('sever',fin(mix(S(A+f'impactPlate_heavy_00{i+1}.ogg',.5,1),S(G+'knifeSlice2.ogg',.55,.7,hp=250),S(M+f'wood_cracking_0{i+1}.ogg',.6,.9,.02),S(M+'wood_breaking_01.ogg',.55,.8,.03),S(C1+'eat_02.ogg',.42,1.1,.03,hp=90),S(Z+'1.ogg',.45,1,.10),S(Z+'3.ogg',.5,.7,.3),S(A+f'impactPunch_heavy_00{i}.ogg',.45,1.1),noise(.3,.06,200,3000,.6),sub(105,30,.3,1.1)),3,.3,1.6),96)
for i in range(3):put('spurt',fin(mix((lambda t:(flt(rg.standard_normal(len(t)),500,3200)*np.sin(np.pi*np.minimum(1,t/.3))**1.4*np.exp(-t/.16)*.3,0))(T(.4)),S(Z+f'{i+2}.ogg',r(.7,.95),.6,0),S(C1+'eat_03.ogg',.6,.2,.1)),1.6,.08,.3,hp=160,lo=0),64)
for i in range(2):put('helm',fin(mix(S(M+f'metal_falling_0{i+1}.ogg',.55,1),S(M+f'metal_sheet_0{i+3}.ogg',.5,.9),S(A+f'impactMetal_heavy_00{i}.ogg',.5,1),steel(.22,.4,310,26)),2.4,.34,1.4))
# the hall: wind through stone, embers, a low rumble. loops seamlessly
n=SR*9;t=np.arange(n)/SR;ss=lambda k:sum(np.sin(2*np.pi*h*t/9+p)*a for h,p,a in k)
def lp_noise(lo,hi):z=np.fft.irfft(np.fft.rfft(rg.standard_normal(n))*((np.fft.rfftfreq(n,1/SR)>lo)&(np.fft.rfftfreq(n,1/SR)<hi))*1/np.maximum(40,np.fft.rfftfreq(n,1/SR))**.7,n);return z/z.std()
am=lp_noise(30,120)*.10*(1+.4*ss([(1,0,1)]))+lp_noise(180,520)*.045*(1+.7*ss([(1,1,.6),(2,3,.4)]))+lp_noise(700,1100)*.012*(1+.9*ss([(1,4,.6),(3,2,.4)]))
for _ in range(60):
    i=rg.integers(0,n-900);am[i:i+600]+=flt(rg.standard_normal(600),1500,7000)*np.exp(-np.arange(600)/rg.uniform(25,120))*rg.uniform(.01,.05)
put('hall',am/abs(am).max()*.8,64)
J={};tot=0;os.makedirs('snd',exist_ok=True)
for k,L in OUT.items():
    J[k]=[]
    for i,(x,kb) in enumerate(L):
        p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout
        J[k].append(base64.b64encode(p).decode());tot+=len(x)/SR;x.astype(np.float32).tofile(f'snd/{k}_{i}.f32')
json.dump(J,open('pub/d/snd.json','w'));print({k:(len(v),round(len(OUT[k][0][0])/SR,2)) for k,v in OUT.items()},round(tot),'s',os.path.getsize('pub/d/snd.json')//1024,'KB')
