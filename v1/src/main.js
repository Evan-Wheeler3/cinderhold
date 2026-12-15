import * as THREE from 'three';
import {loadAll,Fighter,makeWeapon,lib} from './fighter.js';
import {Arena,THEMES,glowTex} from './arena.js';
import * as D from './data.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {sfx,audio} from './audio.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
const fmt=n=>n<1e4?Math.round(n).toLocaleString('en-US'):n<1e6?(n/1e3).toFixed(1)+'k':(n/1e6).toFixed(2)+'m';
// ---------- save
const KEY='cinderhold.v1',fresh=()=>({gold:120,lvl:1,xp:0,pts:0,stats:{hp:0,atk:0,shd:0,mag:0},own:{},eq:{weapon:'w1',shield:'s1',ring:null,helm:'helm_vow',body:'body_vow',arms:'arms_vow',legs:'legs_vow'},look:{face:0,dye:1,metal:0,cape:1,helm:1,metals:[0,1]},best:0,run:0,start:1,tut:0,snd:1,fx:1});
let S=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.eq)S={...S,...o,stats:{...S.stats,...o.stats},look:{...S.look,...o.look}}}catch(e){}
for(const i of D.ITEMS)if(D.price(i)===0&&!S.own[i.id])S.own[i.id]={l:0,x:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- stats from build
function build(eq=S.eq){
  const b={cls:D.BY[eq.weapon].c,el:D.BY[eq.weapon].el,sets:{}};const v=k=>eq[k]?D.val(D.BY[eq[k]],S.own[eq[k]]?.l||0):0;
  for(const k of['helm','body','arms','legs'])if(eq[k]){const s=D.BY[eq[k]].set;b.sets[s]=(b.sets[s]||0)+1}
  const h=(s,n)=>(b.sets[s]||0)>=n;b.h=h;const c=D.CLASS[b.cls];b.c=c;
  b.armor=(v('helm')+v('body')+v('arms')+v('legs'))*(h('vow',2)?1.12:1);
  b.atk=v('weapon')*c.dmg*(1+S.stats.atk*.07)*(h('wild',2)?1.1:1);b.hp=Math.round(70+S.stats.hp*14+b.armor*1.5);
  b.shield=b.cls==='dual'?0:Math.round((v('shield')*(1+S.stats.shd*.09))*(b.cls==='heavy'?.55:1));
  b.mag=(eq.ring?v('ring'):0)*(1+S.stats.mag*.1)*(h('star',2)?1.3:1);
  b.crit=.06+(h('bone',2)?.12:0)+(b.el==='light'?.1:0);b.gold=h('shade',2)?1.2:1;b.win=.2+(h('shade',4)?.06:0);return b}
// ---------- renderer
const cv=$('#gl');const gl=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.08;gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,600);
const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}),comp=new EffectComposer(gl,rt);comp.addPass(new RenderPass(scene,cam));
const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.3,.5,1.1);comp.addPass(bloom);comp.addPass(new OutputPass());
let W=1,H=1,dpr=Math.min(devicePixelRatio||1,1.75),port=true;
function size(){W=innerWidth||1;H=innerHeight||1;port=H>W;gl.setPixelRatio(dpr);gl.setSize(W,H,false);comp.setPixelRatio(dpr);comp.setSize(W,H);bloom.setSize(W*dpr*.5,H*dpr*.5);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',size);
let arena,hero,foe,foeDef;const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
// ---------- hero look
function dress(f,eq=S.eq,look=S.look){
  const dye=D.DYES[look.dye][1],metal=D.METALS[look.metal][1],o=id=>{const s=D.SETS[D.BY[id].set];return{dye,metal:look.metal?metal:s.metal}};
  const P=(slot,names)=>{const it=D.BY[eq[slot]],s=D.SETS[it.set];names.forEach(n=>f.part(n,s.f,s.P+'_'+n,o(it.id)))};
  P('body',['Body']);P('arms',['ArmLeft','ArmRight']);P('legs',['LegLeft','LegRight']);
  const fc=D.FACES[look.face],hs=D.SETS[D.BY[eq.helm].set];f.clear('helm');f.clear('eyes');
  if(look.helm&&hs.helm[1]==='Rogue_Head_Hooded')f.part('head',...hs.helm,o(eq.helm));
  else{f.part('head',fc[0],fc[1],{metal:'#d8cfc0'});if(fc[0]==='warrior')f.part('eyes','warrior','Skeleton_Warrior_Eyes');if(look.helm)f.part('helm',...hs.helm,o(eq.helm))}
  const cp=D.CAPES[look.cape];cp[1]?f.part('cape',cp[1],cp[2],{dye,metal}):f.clear('cape');
  const w=D.BY[eq.weapon];f.hold('w',makeWeapon(w.v));f.hold('w2',w.c==='dual'?makeWeapon(w.v):null,1);
  const sh=D.BY[eq.shield];if(w.c==='sword')f.part('shield',sh.m[0],sh.m[1],{dye,metal:sh.metal||metal});else f.clear('shield');
  f.idle=w.c==='heavy'?'2H_Melee_Idle':'Idle_Combat';
}
function makeFoe(def,dark){const f=new Fighter(),o={dye:def.dye,metal:def.metal||'#8f8a80',dark:(def.dark||0)+(dark||0),glow:def.glow,rim:'#9fb4bc',eyes:def.eyes||'#ffb050'};
  for(const p of['Body','ArmLeft','ArmRight','LegLeft','LegRight',...(def.ex||[])])f.part(p,def.f,def.P+'_'+p,o);
  f.part('head',def.f,def.P+'_Head',def.P.startsWith('Skel')?o:{...o,dark:.82});if(def.P.startsWith('Skel'))for(const p of['Eyes','Jaw'])f.part(p,def.f,def.P+'_'+p,o);
  if(def.hat)f.part('hat',def.f,def.hat,o);if(def.cape)f.part('cape',def.f,def.cape,o);
  f.hold('w',makeWeapon(def.w));if(def.dual)f.hold('w2',makeWeapon(def.w),1);if(def.sh)f.part('sh','knight','Spike_Shield',{metal:'#77716a'});
  if(!def.P.startsWith('Skel')){const g=new THREE.MeshBasicMaterial({color:'#ff8a4a'});for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.05,6,4),g);e.position.set(s*.17,.5,.47);f.bones.head.add(e)}}
  f.root.scale.setScalar(def.sc);f.idle=def.two?'2H_Melee_Idle':'Idle_Combat';return f}
// ---------- learn each attack from its own animation: when it lands and which way it travels
const AT={};
function analyse(){const f=new Fighter(),tip=new THREE.Object3D();tip.position.y=1.2;f.handR.add(tip);const tl=new THREE.Object3D();tl.position.y=1.2;f.handL.add(tl);
  for(const k in D.ATK){const a=D.ATK[k],c=lib.clips[a.c];f.mix.stopAllAction();f.cur=null;f.play(a.c,{loop:false,fade:0});const pts=[];const n=Math.round(c.duration*60);f.mix.update(0);
    for(let i=0;i<=n;i++){f.root.updateMatrixWorld(true);pts.push((a.foot?f.bones.footr:tip).getWorldPosition(V()));f.mix.update(1/60)}
    let b=0,t=0,v=V();for(let i=3;i<n-2;i++){const d=pts[i+1].clone().sub(pts[i-1]),s=d.length()*(pts[i].z>.35?1:.25);if(s>b){b=s;t=i/60;v=d}}
    const dir=a.dir||(Math.abs(v.x)>Math.abs(v.y)*.9?(v.x>0?'L':'R'):(v.y<0?'U':'D'));AT[k]={...a,k,t,dir,dur:c.duration}}
  f.dispose()}
// ---------- particles, trails
const PN=260,pg=new THREE.BufferGeometry(),pp=new Float32Array(PN*6),pc=new Float32Array(PN*6),ps=[];for(let i=0;i<PN;i++)ps.push({l:0,p:V(),v:V(),c:new THREE.Color()});
pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3));const sparks=new THREE.LineSegments(pg,new THREE.LineBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));sparks.frustumCulled=false;let pi=0;
function burst(p,n,col,sp=5,g=9){const c=new THREE.Color(col);for(let i=0;i<n;i++){const q=ps[pi=(pi+1)%PN];q.l=q.m=.25+R()*.45;q.g=g;q.p.copy(p);q.v.set(R()-.5,R()-.25,R()-.3).normalize().multiplyScalar(sp*(.4+R()));q.c.copy(c).multiplyScalar(1.5+R()*2)}}
function stepParts(dt){for(let i=0;i<PN;i++){const q=ps[i],j=i*6;if(q.l>0){q.l-=dt;q.v.y-=q.g*dt;q.p.addScaledVector(q.v,dt);if(q.p.y<.02){q.p.y=.02;q.v.y*=-.4}const k=Math.max(0,q.l/q.m);pp[j]=q.p.x;pp[j+1]=q.p.y;pp[j+2]=q.p.z;pp[j+3]=q.p.x-q.v.x*.035;pp[j+4]=q.p.y-q.v.y*.035;pp[j+5]=q.p.z-q.v.z*.035;for(let c=0;c<3;c++){const v=[q.c.r,q.c.g,q.c.b][c]*k;pc[j+c]=v;pc[j+3+c]=v*.1}}else pc.fill(0,j,j+6)}pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}
const flashes=[];function flash(p,s,col,t=.16){let f=flashes.find(f=>f.l<=0);if(!f){f={s:new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}))};scene.add(f.s);flashes.push(f)}f.s.position.copy(p);f.s.material.color.set(col);f.l=f.m=t;f.z=s;f.s.visible=true}
class Trail{constructor(col){this.n=16;this.h=[];const g=new THREE.BufferGeometry();this.p=new Float32Array(this.n*6);this.c=new Float32Array(this.n*6);g.setAttribute('position',new THREE.BufferAttribute(this.p,3));g.setAttribute('color',new THREE.BufferAttribute(this.c,3));const ix=[];for(let i=0;i<this.n-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);this.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,transparent:true,depthWrite:false}));this.m.frustumCulled=false;this.on=0;this.col=new THREE.Color(col);scene.add(this.m)}
  step(hand,len,dt){this.on=Math.max(0,this.on-dt);const a=V(0,len*.35,0),b=V(0,len*1.03,0);hand.updateWorldMatrix(true,false);hand.localToWorld(a);hand.localToWorld(b);this.h.unshift([a,b,this.on>0?1:0]);this.h.length>this.n&&this.h.pop();for(let i=0;i<this.n;i++){const q=this.h[Math.min(i,this.h.length-1)],k=q[2]*Math.pow(1-i/this.n,1.6)*.75;q[0].toArray(this.p,i*6);q[1].toArray(this.p,i*6+3);for(let c=0;c<3;c++){const v=[this.col.r,this.col.g,this.col.b][c]*k;this.c[i*6+c]=v*.15;this.c[i*6+3+c]=v}}for(const k in this.m.geometry.attributes)this.m.geometry.attributes[k].needsUpdate=true}
  kill(){this.m.removeFromParent();this.m.geometry.dispose()}}
let hT,hT2,fT,fT2;
// ---------- state
let mode='load',G=null,tm=0,slow=0,slowK=1,hitstop=0,shake=0,camK=0,coins=[];
const cp=V(0,2,6),cl=V(0,1,0),cpT=V(),clT=V();
const heroZ=1.35;let foeZ=-1.5;
const msg=(t,c='',d=900)=>{const e=$('#msg');e.textContent=t;e.className='on '+c;clearTimeout(msg.t);msg.t=setTimeout(()=>e.className='',d)};
const hint=t=>{const e=$('#hint');if(e.textContent!==t)e.textContent=t;e.classList.toggle('on',!!t)};
function proj(p){const q=p.clone().project(cam);return[(q.x*.5+.5)*W,(-q.y*.5+.5)*H]}
function num(p,t,c=''){const [x,y]=proj(p),e=document.createElement('b');e.className='num '+c;e.textContent=t;e.style.left=clamp(x+(R()-.5)*70,40,W-40)+'px';e.style.top=y-20-R()*40+'px';$('#nums').append(e);setTimeout(()=>e.remove(),900)}
const chest=f=>{const p=V();f.bones.chest.getWorldPosition(p);return p};
function buzz(n){try{navigator.vibrate&&S.snd&&navigator.vibrate(n)}catch(e){}}
// ---------- run flow
function startRun(){const b=build();S.run++;save();G={d:S.start,b,hp:b.hp,sh:b.shield,sup:0,mg:.4,gold:0,xp:0,kills:0,parry:0,items:[]};show('hud');enterGate()}
const isBoss=d=>d%5===0;
function enterGate(){
  mode='enter';tm=0;arena.theme((G.d-1)%5);foe&&foe.dispose();fT&&fT.kill();fT2&&fT2.kill();fT2=null;
  const boss=isBoss(G.d);foeDef=boss?D.BOSSES[(G.d/5-1)%3]:D.FOES[G.d<3?G.d-1:(G.d*7+Math.floor(R()*5))%Math.min(D.FOES.length,2+Math.floor(G.d/2))];
  foe=makeFoe(foeDef);foeZ=-.95-foeDef.sc*.55;foe.root.position.set(0,0,foeZ);scene.add(foe.root);foe.play(foe.idle);
  fT=new Trail(foeDef.w.glow||'#ffb089');if(foeDef.dual)fT2=new Trail(foeDef.w.glow||'#ffb089');
  const hp=D.foeHP(G.d)*foeDef.hp;G.f={hp,max:hp,poise:0,pmax:boss?9:4+Math.min(4,G.d*.25),st:'wait',t:0,q:[],dmg:D.foeDmg(G.d)*(boss?1.15:1),burn:0};
  G.p={act:0,dodge:-9,dir:1,block:false,parryLock:0,par:null,x:0,seq:'',seqT:0,hurt:0};
  hero.root.position.set(0,0,11);hero.root.rotation.y=Math.PI;hero.play('Running_A',{speed:1.15});cp.set(1.8,2.2,15);cl.set(0,1.4,6);
  clearCoins();const n=2+Math.floor(R()*3);for(let i=0;i<n;i++)coin(V((R()<.5?-1:1)*(1.5+R()*1.8),0,7-i*2.2-R()));
  $('#fname').textContent=foeDef.n;$('#gate').textContent='Gate '+G.d;$('#place').textContent=THEMES[(G.d-1)%5].name;$('#title').className='on';setTimeout(()=>$('#title').className='',2300);$('#foebar').classList.remove('on');
  $('#fade').className='';syncHud();sfx.drone((G.d-1)%5)}
function coin(p){const m=lib.g.coins.scene.clone(true);m.scale.setScalar(.62);m.position.copy(p);scene.add(m);m.traverse(o=>{if(o.isMesh)o.castShadow=true});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:'#ffd27a',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(1.5);s.position.y=.35;m.add(s);coins.push({m,s})}
function clearCoins(){coins.forEach(c=>c.m.removeFromParent());coins=[]}
function tapCoin(x,y){for(const c of coins){const[a,b]=proj(c.m.position.clone().add(V(0,.3,0)));if(Math.hypot(a-x,b-y)<64){const g=Math.ceil(D.foeGold(G.d)*.16*G.b.gold);gain(g);num(c.m.position,'+'+g,'gold');burst(c.m.position.clone().add(V(0,.3,0)),14,'#ffcf6a',3);c.m.removeFromParent();coins=coins.filter(q=>q!==c);sfx.coin();return true}}}
const gain=g=>{G.gold+=g;S.gold+=g;$('#gold').textContent=fmt(S.gold)};
function syncHud(){if(!G)return;const p=G.b;$('#hp i').style.width=clamp(G.hp/p.hp*100,0,100)+'%';$('#hp span').textContent=Math.max(0,Math.ceil(G.hp))+' / '+p.hp;$('#sh').style.display=p.shield?'':'none';$('#sh i').style.width=clamp(G.sh/Math.max(1,p.shield)*100,0,100)+'%';
  $('#fhp i').style.width=$('#fhp u').style.width=clamp(G.f.hp/G.f.max*100,0,100)+'%';$('#fpo i').style.width=clamp(G.f.poise/G.f.pmax*100,0,100)+'%';
  $('#bSup').style.setProperty('--k',G.sup);$('#bSup').classList.toggle('rdy',G.sup>=1);$('#bMag').style.display=S.eq.ring?'':'none';$('#bMag').style.setProperty('--k',G.mg);$('#bMag').classList.toggle('rdy',G.mg>=1);$('#bBlk').style.visibility=p.cls==='dual'?'hidden':'';$('#gold').textContent=fmt(S.gold)}
// ---------- enemy brain
function setF(st,t=0){G.f.st=st;G.f.t=t}
function beginCombo(){const f=G.f,[a,b]=foeDef.cb,n=Math.min(b,a+Math.floor(R()*(b-a+1)));f.q=[];for(let i=0;i<n;i++)f.q.push(AT[G.d<2&&!S.tut?'slice':pick(foeDef.atk)]);nextAtk()}
function nextAtk(){const f=G.f;if(!f.q.length){setF('open',f.lastN>=3?1.9:1.6);foe.play(foe.idle,{fade:.2});if(S.tut<4)hint('Its guard is down. Swipe anywhere to strike!');return}
  const a=f.at=f.q.shift();f.lastN=(f.lastN||0)+1;
  const base=clamp(1.12-G.d*.012,.72,1.1)*(foeDef.fast||1)*(a.red?1.18:1)*(G.b.el==='frost'?1.12:1)*(S.tut<3?1.3:1);f.wind=base;f.ph=0;setF('wind',base);G.p.par=null;
  f.act=foe.play(a.c,{loop:false,fade:.14});const tele=$('#tele');tele.className='on '+(a.red?'red':'');$('#tele .ar').style.transform=`rotate(${{U:0,R:90,D:180,L:270}[a.dir]}deg)`;sfx.wind(a.red)}
function hitPlayer(a){const f=G.f,p=G.p;let dm=f.dmg*(a.m||1)*(.9+R()*.2);dm*=100/(100+G.b.armor*1.35);
  const pos=chest(hero);fT.on=.12;
  if(tm-p.dodge<(G.b.cls==='dual'?.62:.5)&&tm-p.dodge>=0){f.poise+=.7;G.sup=Math.min(1,G.sup+.05);sfx.whoosh(.7);if(S.tut===1)S.tut=2;num(pos,'Dodged','soft');after();return}
  if(p.par&&!a.red){const q=p.par;G.parry++;f.poise+=q.perf?2.4:1.4;G.sup=Math.min(1,G.sup+(q.perf?.16:.09));G.mg=Math.min(1,G.mg+.05);if(S.tut===0)S.tut=1;
    const m=chest(foe).lerp(pos,.5);burst(m,q.perf?46:24,q.perf?'#ffe3a0':'#ffb066',7);flash(m,q.perf?3.6:2.2,q.perf?'#fff0c8':'#ffb27a',.2);sfx.clang(q.perf);hitstop=q.perf?.11:.06;shake=q.perf?.2:.12;buzz(q.perf?[18,20,18]:15);num(m,q.perf?'Perfect':'Parry',q.perf?'crit':'');
    f.act.timeScale=-.6;setTimeout(()=>{if(f.act)f.act.timeScale=1},120);after();return}
  if(p.block&&!a.red&&G.sh>0){G.sh-=dm*.8*(G.b.h('vow',4)?.6:1);G.hp-=dm*.08;f.poise+=.5;hero.play('Block_Hit',{loop:false,fade:.03,speed:1.5});p.act=.35;sfx.block();shake=.12;burst(pos.clone().add(V(0,.1,-.6)),14,'#ffd0a0',4);buzz(12);if(S.tut===2)S.tut=3;if(G.sh<=0){G.sh=0;p.block=false;msg('Shield broken','bad')}after();return}
  G.hp-=dm;num(pos,'-'+Math.ceil(dm),'bad');sfx.hurt();shake=.34;hitstop=.07;buzz(40);hero.play('Hit_A',{loop:false,fade:.04,speed:1.3});p.act=.42;p.hurt=.4;p.seq='';burst(pos,16,'#ff4a2a',4);$('#vig').classList.add('on');setTimeout(()=>$('#vig').classList.remove('on'),180);
  if(G.hp<=0)return die();after()}
function after(){const f=G.f;$('#tele').className='';syncHud();if(f.poise>=f.pmax){f.poise=0;breakFoe(3.6)}else{setF('rec',f.q.length?.16:.34)}}
function breakFoe(t,txt='Guard broken'){const f=G.f;f.q=[];f.lastN=0;$('#tele').className='';setF('broken',t);foe.play('Hit_B',{loop:false,speed:.8});sfx.brk();msg(txt,'good',1100);slow=.35;slowK=.4;flash(chest(foe),4,'#ffd9a0',.35);syncHud()}
// ---------- player actions
function swipe(dir){
  if(mode!=='fight')return;const f=G.f,p=G.p;audio.start();
  if(f.st==='wind'){const to=f.t,w=G.b.win;
    if(p.parryLock>tm)return;hero.play(swing(dir),{loop:false,fade:.04,speed:1.9,at:.16});p.act=.32;hT.on=.2;sfx.whoosh(1.2);
    if(f.at.red){p.parryLock=tm+.4;num(chest(hero),'Dodge red blows','soft');return}
    if(dir===f.at.dir&&to<w+.1)p.par={perf:to<.1};else{p.parryLock=tm+.36;num(chest(hero),dir===f.at.dir?'Too early':'Wrong way','soft')}return}
  if(p.act>.06||p.block)return;
  const c=G.b.c;p.act=c.cd;p.side=(p.side||0)^1;hero.play(swing(dir),{loop:false,fade:.05,speed:G.b.cls==='heavy'?1.75:2.1,at:G.b.cls==='heavy'?.28:.2});hT.on=.22;hT2&&(hT2.on=.22);sfx.whoosh(G.b.cls==='heavy'?.8:1.1);
  p.pend={t:G.b.cls==='heavy'?.17:.1,dir}}
const swing=d=>{const c=G.b.cls;if(c==='heavy')return d==='U'||d==='D'?'2H_Melee_Attack_Chop':'2H_Melee_Attack_Slice';if(c==='dual')return d==='U'||d==='D'?'Dualwield_Melee_Attack_Chop':'Dualwield_Melee_Attack_Slice';return d==='D'?'1H_Melee_Attack_Chop':d==='L'?'1H_Melee_Attack_Slice_Horizontal':'1H_Melee_Attack_Slice_Diagonal'};
function land(dir){const f=G.f,p=G.p;if(f.st==='dead')return;const open=f.st==='open'||f.st==='broken'||f.st==='frozen',at=chest(foe).add(V((R()-.5)*.3,(R()-.4)*.4,.45*foeDef.sc));
  if(!open){hurtFoe(G.b.atk*.12,at,'soft');sfx.clang();burst(at,12,'#ffc890',5);p.seq='';return}
  if(tm-p.seqT>1.3)p.seq='';p.seqT=tm;p.seq=(p.seq+dir).slice(-4);let m=1,crit=R()<G.b.crit;
  const cb=D.COMBOS.filter(c=>p.seq.endsWith(c.s)).sort((a,b)=>b.s.length-a.s.length)[0];if(cb){m*=cb.m;msg(cb.n,'combo',800);p.seq='';sfx.combo()}
  if(f.st!=='open')m*=1.45*(G.b.h('bone',4)?1.35:1);if(crit)m*=1.9;
  hitstop=cb||crit?.085:.035;shake=cb?.22:.08;flash(at,cb?3:1.6,G.b.el==='frost'?'#9fe4ff':'#ffdcb0',.14);burst(at,cb?40:16,{fire:'#ff6a2a',frost:'#7fdcff',light:'#fff0b8',drain:'#ff4f6a'}[G.b.el]||'#ffd2a0',cb?7:5);sfx.slash(cb);buzz(cb?25:8);
  foe.play(p.side?'Hit_A':'Hit_B',{loop:false,fade:.04,speed:1.7});G.sup=Math.min(1,G.sup+.018*G.b.c.br);G.mg=Math.min(1,G.mg+.03*(G.b.h('star',4)?1.4:1));f.poise+=f.st==='open'?.12*G.b.c.br:0;
  hurtFoe(G.b.atk*m*(.92+R()*.16),at,crit||cb?'crit':'');if(G.b.el==='fire'){f.burn=2;f.burnD=G.b.atk*m*.125}
  if(S.tut<4&&S.tut>=1){S.tut=Math.max(S.tut,S.tut);if(S.tut===3)S.tut=4}}
function hurtFoe(d,at,c){const f=G.f;f.hp-=d;num(at,Math.max(1,Math.round(d)),c);foe.hit(1);f.fl=.12;const ls=(G.b.h('wild',4)?.03:0)+(G.b.el==='drain'?.04:0);if(ls)G.hp=Math.min(G.b.hp,G.hp+d*ls);syncHud();if(f.hp<=0)win()}
function dodge(s){if(mode!=='fight')return;const p=G.p;if(p.act>.14||tm-p.dodge<.55)return;audio.start();p.block=false;p.dodge=tm;p.dir=s;p.act=.42;hero.play(s<0?'Dodge_Left':'Dodge_Right',{loop:false,fade:.05,speed:1});sfx.whoosh(.6);buzz(6)}
function block(v){if(mode!=='fight'||!G)return;const p=G.p;if(v&&(G.b.cls==='dual'||G.sh<=0||p.act>.2))return;if(p.block===v)return;p.block=v;hero.play(v?'Blocking':hero.idle,{fade:.08});$('#bBlk').classList.toggle('dn',v)}
function sup(){if(mode!=='fight'||G.sup<1||G.f.st==='dead')return;G.sup=0;burst(chest(foe),60,'#ffe0a0',9);shake=.3;G.f.poise=0;breakFoe(4.2,'Judgement')}
function magic(){if(mode!=='fight'||G.mg<1||!S.eq.ring)return;G.mg=0;const r=D.BY[S.eq.ring],p=G.b.mag;hero.play('Spellcast_Shoot',{loop:false,fade:.05,speed:1.4});G.p.act=.4;const at=chest(foe),col=r.col;flash(at,r.sp==='heal'?.1:5,col,.4);sfx.magic();
  const base=D.foeHP(G.d)*.12*Math.min(2.2,.8+p*.5);
  if(r.sp==='heal'){G.hp=Math.min(G.b.hp,G.hp+G.b.hp*Math.min(.75,.28+.07*p));flash(chest(hero),4,col,.5);burst(chest(hero),40,col,3,-3)}
  if(r.sp==='fire'){burst(at,70,col,8);hurtFoe(base*1.7,at,'crit')}
  if(r.sp==='frost'){burst(at,60,col,6);foe.set('uGlow','#1c5a78');G.f.ice=1;G.f.q=[];$('#tele').className='';if(G.f.st!=='broken')setF('frozen',3);hurtFoe(base*.7,at,'crit')}
  if(r.sp==='drain'){burst(at,60,col,7);G.hp=Math.min(G.b.hp,G.hp+G.b.hp*.22);hurtFoe(base*1.15,at,'crit')}syncHud()}
function win(){const f=G.f;if(f.st==='dead')return;const boss=isBoss(G.d);setF('dead');G.f.hp=0;hint('');$('#tele').className='';foe.play('Death_B',{loop:false,fade:.06,speed:1.25});sfx.kill();slow=.7;slowK=.25;shake=.3;burst(chest(foe),70,'#ffb36a',8);G.kills++;mode='won';tm=0;G.drop=null;S.tut=Math.max(S.tut,1);
  const g=Math.round(D.foeGold(G.d)*(boss?3.2:1)*(.9+R()*.2)*G.b.gold),x=Math.round(D.foeXP(G.d)*(boss?2.5:1));G.lg=g;G.lx=x;
  const pool=D.ITEMS.filter(i=>!S.own[i.id]&&i.t<=1+Math.floor(G.d/5));if(pool.length&&R()<(boss?1:.13)){G.drop=pick(pool);S.own[G.drop.id]={l:0,x:0};G.items.push(G.drop.id)}
  S.xp+=x;G.xp+=x;let up=0;while(S.xp>=D.needXP(S.lvl)){S.xp-=D.needXP(S.lvl);S.lvl++;S.pts+=2;up++}G.up=up;
  let ms=[];for(const k in S.eq){const id=S.eq[k];if(!id)continue;const o=S.own[id];if(o&&!o.m){o.x+=x;if(o.x>=D.masterXP(D.BY[id])){o.m=1;S.pts++;ms.push(D.BY[id].n)}}}G.ms=ms;
  if(G.d>=3)S.tut=4;S.best=Math.max(S.best,G.d);if(boss)G.ck=G.d+1;save()}
function die(){mode='dead';tm=0;G.hp=0;syncHud();$('#tele').className='';hint('');hero.play('Death_A',{loop:false,fade:.06});foe.play('Taunt',{loop:false});sfx.die();slow=1;slowK=.3;S.best=Math.max(S.best,G.d);save()}
function endRun(){show('end');mode='end';const g=G;$('#end h2').textContent=g.quit?'You walked away':'You fell at gate '+g.d;
  $('#endstats').innerHTML=[['Gates cleared',g.kills],['Gold taken',fmt(g.gold)],['Parries',g.parry],['Best gate',S.best]].map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('');
  $('#endloot').textContent=g.items.length?'Found: '+g.items.map(i=>D.BY[i].n).join(', '):'Your gold, levels and gear are kept.'}
// ---------- main step
function step(raw){
  let dt=Math.min(raw,.05);if(hitstop>0){hitstop-=raw;dt*=.04}if(slow>0){slow-=raw;dt*=slowK}tm+=dt;
  arena.update(dt);const c=G;
  if(mode==='hub'){hero.mix.update(dt);hero.root.rotation.y+=((hubRot)-hero.root.rotation.y)*Math.min(1,dt*8)}
  else if(c){const f=c.f,p=c.p;
    hero.mix.update(dt);foe.mix.update(f.ice?dt*.06:dt);
    if(f.fl>0){f.fl-=dt;foe.hit(clamp(f.fl/.12,0,1))}
    p.act=Math.max(0,p.act-dt);
    if(mode==='enter'){const z=Math.max(heroZ,11-tm*4.3);hero.root.position.z=z;if(tm>1.2&&foe.curName!=='Taunt'&&!f.tnt){f.tnt=1;foe.play('Taunt',{loop:false,fade:.2})}
      if(z<=heroZ){mode='fight';setF('idle',.9);hero.play(hero.idle,{fade:.2});foe.play(foe.idle,{fade:.25});$('#foebar').classList.add('on');if(S.tut===0)hint('When it swings, swipe the way the arrow points.')}}
    else if(mode==='fight'){
      if(p.pend){p.pend.t-=dt;if(p.pend.t<=0){const d=p.pend.dir;p.pend=null;land(d)}}
      if(mode==='fight'){if(p.act<=0&&!p.block&&hero.curName!==hero.idle)hero.play(hero.idle,{fade:.16});if(p.block&&p.act<=0&&hero.curName!=='Blocking')hero.play('Blocking',{fade:.08});
      if(f.burn>0){f.burn-=dt;f.bt=(f.bt||0)-dt;if(f.bt<0){f.bt=.5;burst(chest(foe),8,'#ff6a2a',2,-4);hurtFoe(f.burnD,chest(foe),'soft')}}
      const dk=clamp((tm-p.dodge)/.42,0,1);p.x=Math.sin(Math.PI*Math.pow(dk,.75))*1.05*p.dir*(tm-p.dodge<.42?1:0);hero.root.position.x=p.x;
      if(mode==='fight')think(f,p,dt)}}
    else if(mode==='won'){if(tm>.55&&!c.paid){c.paid=1;gain(c.lg);reward()}
      if(tm>2.1&&tm<2.2&&hero.curName!=='Running_A'&&!c.go){c.go=1;hero.play('Running_A',{speed:1.15,fade:.2})}
      if(c.go){hero.root.position.z-=dt*4.4;hero.root.position.x=lerp(hero.root.position.x,foe.root.position.x-1.25,dt*3);if(hero.root.position.z<-5&&!c.fd){c.fd=1;$('#fade').className='on'}if(hero.root.position.z<-8){c.go=c.fd=c.paid=0;c.hp=Math.min(c.b.hp,c.hp+c.b.hp*(isBoss(c.d)?1:.4));c.sh=Math.min(c.b.shield,c.sh+c.b.shield*(isBoss(c.d)?1:.6));if(c.ck&&!S.gates?.includes(c.ck))S.gates=[...(S.gates||[1]),c.ck];c.d++;$('#loot').className='';save();enterGate()}}}
    else if(mode==='dead'&&tm>1.5)endRun();
    const heavy=foeDef.w.len||1;if(foe)fT.step(foe.handR,heavy,dt);fT2&&fT2.step(foe.handL,heavy,dt);
  }
  const wl=D.BY[S.eq.weapon].v.len;hT.step(hero.handR,wl,dt);hT2&&hT2.step(hero.handL,wl,dt);
  for(const f of flashes)if(f.l>0){f.l-=raw;const k=f.l/f.m;f.s.scale.setScalar(f.z*(1.3-k*.5));f.s.material.opacity=k;f.s.visible=f.l>0}
  for(const q of coins){q.s.material.opacity=.55+Math.sin(tm*6+q.m.position.x)*.3}
  stepParts(dt);camera(raw);tele()}
function think(f,p,dt){f.t-=dt;
  if(f.st==='idle'){if(f.t<=0){f.lastN=0;beginCombo()}}
  else if(f.st==='wind'){const a=f.at,el=f.wind-f.t,lead=.2,pre=Math.max(.05,f.wind-lead),ct=Math.max(.02,a.t-lead*1.05);
    // wind up slowly, then strike at full speed
    if(el<pre){const k=el/pre,e=1-Math.pow(1-k,2.2);f.act.time=ct*e;f.act.paused=true}else{if(f.act.paused){f.act.paused=false;f.act.timeScale=1.05;fT.on=.34;fT2&&(fT2.on=.34);sfx.whoosh(.55);flash(chest(foe).add(V(0,.5,.3)),1,a.red?'#ff3a20':'#fff',.12)}}
    const lunge=clamp((el-pre+.12)/.3,0,1);foe.root.position.z=foeZ+lunge*.35;
    if(S.tut<3&&f.t<.4&&f.t>0&&!p.par&&tm-p.dodge>.5&&!p.block){slow=.03;slowK=.28;hint(a.red?'Red blows cannot be parried. Tap a dodge arrow!':S.tut===1?'Now try a dodge: tap an arrow button.':S.tut===2&&c2()?'Hold the shield to block.':'Swipe the way the arrow points!')}
    if(f.t<=0)hitPlayer(a)}
  else if(f.st==='rec'){foe.root.position.z=lerp(foe.root.position.z,foeZ,dt*8);if(f.t<=0)nextAtk()}
  else if(f.st==='open'||f.st==='broken'||f.st==='frozen'){foe.root.position.z=lerp(foe.root.position.z,foeZ,dt*8);if(foe.curName.startsWith('Hit')&&!foe.cur.isRunning())foe.play(foe.idle,{fade:.2,speed:f.st==='open'?1:.45});
    if(f.t<=0){if(f.ice){f.ice=0;foe.set('uGlow',foeDef.glow||'#000')}foe.play(foe.idle,{fade:.2});setF('idle',.45+R()*.5);hint('')}}}
const c2=()=>G.b.cls!=='dual';
function reward(){const b=$('#loot');const l=[`<b class="g">+${fmt(G.lg)} gold</b>`,`<span>+${G.lx} XP</span>`];if(G.up)l.push(`<b>Level ${S.lvl}. +${G.up*2} skill points</b>`);G.ms.forEach(m=>l.push(`<b>${m} mastered. +1 point</b>`));if(G.drop)l.push(`<b class="it">Found ${G.drop.n}</b>`);b.innerHTML=l.join('');b.className='on';sfx.coin();if(G.up||G.drop)sfx.combo()}
let hubRot=.35;
function camera(dt){let k=4;const fov=port?58:42;
  if(mode==='hub'||mode==='end'||mode==='load'){const side=port?0:1;cpT.set(0,1.75,port?6.1:5.4);clT.set(0,1.28,0);cam.setViewOffset(W,H,side?W*.23:0,port?H*.235:0,W,H);k=6}
  else{cam.clearViewOffset();const s=foeDef?foeDef.sc:1;const hz=hero.root.position.z;
    if(mode==='enter'){const q=clamp((tm-.9)/1.3,0,1);cpT.set(lerp(1.9,1.5,q),lerp(1.9,2.25,q),hz+lerp(3.2,port?3.35:3.2,q));clT.set(0,1.5,hz-4);k=5}
    else if(mode==='won'){cpT.set(G.go?1.2:2.5,G.go?2.1:1.5,hz+(G.go?3.6:2.9));clT.set(0,G.go?1.5:.9,G.go?hz-5:foeZ);k=2.4}
    else if(mode==='dead'){cpT.set(-2.6,1.1,3.4);clT.set(0,.8,0);k=1.5}
    else{const x=G.p.x;cpT.set(1.5+x*.35,2.3+(s-1)*.25,heroZ+(port?3.4:3.15)+(s-1)*.9);clT.set(-.05+x*.2,1.28+(s-1)*.95,-1.1);if(G.f.st==='broken'){cpT.z-=.45;cpT.x-=.25}k=5}}
  cam.fov+=((fov+(G&&G.f?.st==='broken'?-4:0))-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix();
  const e=1-Math.exp(-dt*k);cp.lerp(cpT,e);cl.lerp(clT,e);cam.position.copy(cp);shake=Math.max(0,shake-dt*.9);const q=shake*shake*2.2;cam.position.x+=(R()-.5)*q;cam.position.y+=(R()-.5)*q;cam.lookAt(cl);
  arena.sky.position.copy(cam.position).setY(0)}
function tele(){const e=$('#tele');if(!G||G.f?.st!=='wind')return;const[x,y]=proj(chest(foe));const k=clamp(G.f.t/G.f.wind,0,1);e.style.transform=`translate(${x}px,${y}px)`;$('#tele .ring').style.transform=`scale(${.62+k*1.25})`;e.classList.toggle('now',G.f.t<G.b.win+.08&&!G.f.at.red)}
// ---------- input
let pt=null;const tr=$('#trail'),tx=tr.getContext('2d');let tps=[];
const ui=e=>e.target.closest('button,.panel,input,label');
addEventListener('pointerdown',e=>{audio.start();if(ui(e))return;if(mode==='hub'){pt={hub:1,x:e.clientX,r:hubRot};return}if(G&&tapCoin(e.clientX,e.clientY))return;pt={x:e.clientX,y:e.clientY,id:e.pointerId,last:null,t:performance.now()};tps=[[e.clientX,e.clientY,performance.now()]]},{passive:true});
addEventListener('pointermove',e=>{if(!pt)return;if(pt.hub){hubRot=pt.r+(e.clientX-pt.x)*.012;return}if(e.pointerId!==pt.id)return;tps.push([e.clientX,e.clientY,performance.now()]);
  const dx=e.clientX-pt.x,dy=e.clientY-pt.y,l=Math.hypot(dx,dy),th=Math.min(W,H)*.085;
  if(l>th){const d=Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U');if(d!==pt.last){pt.last=d;swipe(d)}pt.x=e.clientX;pt.y=e.clientY}},{passive:true});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(pt&&(pt.hub||e.pointerId===pt.id))pt=null});
document.addEventListener('touchmove',e=>{if(!e.target.closest('.scr'))e.preventDefault()},{passive:false});document.addEventListener('contextmenu',e=>e.preventDefault());
function drawTrail(){const n=performance.now();tps=tps.filter(p=>n-p[2]<170);if(tr.width!==W||tr.height!==H){tr.width=W;tr.height=H}else if(drawTrail.d)tx.clearRect(0,0,W,H);drawTrail.d=tps.length>1;if(tps.length<2)return;tx.lineCap='round';for(let i=1;i<tps.length;i++){const k=1-(n-tps[i][2])/170;tx.strokeStyle=`rgba(255,236,205,${k*.85})`;tx.lineWidth=1+k*9;tx.beginPath();tx.moveTo(tps[i-1][0],tps[i-1][1]);tx.lineTo(tps[i][0],tps[i][1]);tx.stroke()}}
const dn=(s,f,u)=>{const b=$(s);b.addEventListener('pointerdown',e=>{f();if(u)try{b.setPointerCapture(e.pointerId)}catch(_){}});if(u)for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,u)};
dn('#bL',()=>dodge(-1));dn('#bR',()=>dodge(1));dn('#bBlk',()=>block(true),()=>block(false));dn('#bSup',sup);dn('#bMag',magic);
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='a')dodge(-1);if(k==='d')dodge(1);if(k==='s')block(true);if(k==='q')sup();if(k==='e')magic();const a={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R'}[k];if(a&&mode==='fight'){e.preventDefault();swipe(a)}if(k==='escape'&&G)pause()});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='s')block(false)});
let paused=false;function pause(v=!paused){if(!['fight','enter','won'].includes(mode))return;paused=v;$('#pause').hidden=!v;block(false)}
$('#bPause').onclick=()=>pause(true);$('#resume').onclick=()=>pause(false);$('#quit').onclick=()=>{pause(false);G.quit=1;hint('');$('#tele').className='';endRun()};document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
$('#again').onclick=()=>{refit();startRun()};$('#toHub').onclick=hub;
// ---------- armory
function show(id){for(const s of['hud','hub','end'])$('#'+s).hidden=s!==id;$('#loot').className='';$('#title').className=''}
function refit(){dress(hero);hT&&hT.kill();hT2&&hT2.kill();const w=D.BY[S.eq.weapon],col=w.v.glow||'#cfe6ee';hT=new Trail(col);hT2=w.c==='dual'?new Trail(col):null;hero.root.position.set(0,0,0)}
let tab='weapon',sel=null;
function hub(){mode='hub';G=null;foe&&(foe.dispose(),foe=null);fT&&(fT.kill(),fT=null);fT2&&(fT2.kill(),fT2=null);clearCoins();$('#fade').className='';arena.theme(0);refit();hero.play(hero.idle,{fade:.2});hubRot=.35;show('hub');sel=null;draw();sfx.drone(0);cp.set(.6,1.6,7)}
const TABS=[['weapon','Weapon'],['shield','Shield'],['ring','Ring'],['helm','Helm'],['body','Chest'],['arms','Arms'],['legs','Legs'],['look','Look'],['skills','Skills']];
const prim=(i,l)=>i.slot==='weapon'?['Attack',D.val(i,l)*D.CLASS[i.c].dmg]:i.slot==='shield'?['Guard',D.val(i,l)]:i.slot==='ring'?['Power',D.val(i,l)*100]:['Armor',D.val(i,l)];
function draw(){
  $('#hGold').textContent=fmt(S.gold);$('#hLvl').textContent='Level '+S.lvl;$('#hXp').style.width=S.xp/D.needXP(S.lvl)*100+'%';
  const b=build();$('#sum').innerHTML=[['Attack',b.atk],['Armor',b.armor],['Health',b.hp],['Guard',b.shield]].map(([a,v])=>`<div><b>${fmt(v)}</b><span>${a}</span></div>`).join('');
  $('#tabs').innerHTML=TABS.map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}${k==='skills'&&S.pts?`<em>${S.pts}</em>`:''}</button>`).join('');
  const L=$('#list'),st=L.scrollTop;
  if(tab==='skills'){L.innerHTML=`<p class="note">${S.pts?`<b>${S.pts} point${S.pts>1?'s':''} to spend.</b> `:''}You earn 2 per level and 1 for every piece of gear you master by fighting in it.</p>`+[['hp','Vigor','+14 health'],['atk','Might','+7% attack'],['shd','Bulwark','+9% guard'],['mag','Focus','+10% spell power']].map(([k,n,d])=>`<div class="row"><div><b>${n}</b><span>${d} per point</span></div><strong>${S.stats[k]}</strong><button class="sm" data-sk="${k}" ${S.pts?'':'disabled'} aria-label="Add a point to ${n}">+</button></div>`).join('')+`<h3>Strike combos</h3><p class="note">Swipe these in order while a guard is down.</p>`+D.COMBOS.map(c=>`<div class="row"><div><b>${c.n}</b><span>${Math.round(c.m*100)}% damage on the last hit</span></div><strong class="ars">${[...c.s].map(x=>({U:'↑',D:'↓',L:'←',R:'→'}[x])).join(' ')}</strong></div>`).join('')}
  else if(tab==='look'){const sw=(k,arr,f)=>`<div class="sws">${arr.map((a,i)=>f(a,i)).join('')}</div>`;
    L.innerHTML=`<h3>Cloth</h3>`+sw('dye',D.DYES,(a,i)=>`<button class="sw ${S.look.dye===i?'on':''}" data-l="dye" data-i="${i}" style="--c:${a[1]||'linear-gradient(135deg,#7b5bb5 50%,#2c8a5e 50%)'}"><i></i>${a[0]}</button>`)+`<h3>Metal</h3>`+sw('metal',D.METALS,(a,i)=>`<button class="sw ${S.look.metal===i?'on':''}" data-l="metal" data-i="${i}" style="--c:${a[1]}"><i></i>${a[0]}${S.look.metals.includes(i)?'':`<small>${fmt(a[2])} gold</small>`}</button>`)+`<h3>Cape</h3>`+sw('cape',D.CAPES,(a,i)=>`<button class="sw tx ${S.look.cape===i?'on':''}" data-l="cape" data-i="${i}">${a[0]}</button>`)+`<h3>Face</h3>`+sw('face',D.FACES,(a,i)=>`<button class="sw tx ${S.look.face===i?'on':''}" data-l="face" data-i="${i}">${a[2]}</button>`)+`<div class="sws"><button class="sw tx ${S.look.helm?'on':''}" data-l="helm">${S.look.helm?'Helm shown':'Helm hidden'}</button></div>`}
  else{const items=D.ITEMS.filter(i=>i.slot===tab).sort((a,b)=>a.t-b.t);
    L.innerHTML=(tab==='shield'&&b.cls!=='sword'?`<p class="note">${b.cls==='dual'?'Dual blades leave no hand for a shield.':'With a heavy weapon you block with the blade, at about half your shield’s guard.'}</p>`:'')+items.map(i=>{const o=S.own[i.id],on=S.eq[tab]===i.id,[k,v]=prim(i,o?.l||0),op=sel===i.id;
      const tag=i.slot==='weapon'?D.CLASS[i.c].n+(i.el?' · '+D.ELEM[i.el][0]:''):i.set?D.SETS[i.set].n+' set':i.sp?{heal:'Mend',fire:'Cinders',frost:'Winter',drain:'Red tide'}[i.sp]:'Shield';
      let more='';if(op){const s=i.set&&D.SETS[i.set],n=i.set?(b.sets[i.set]||0):0;
        more=`<div class="more">${i.slot==='weapon'?`<p>${D.CLASS[i.c].d}${i.el?' '+D.ELEM[i.el][1]+'.':''}</p>`:''}${i.sp?`<p>${D.SPELL[i.sp]}.</p>`:''}${s?`<p class="${n>=2?'lit':''}">2 pieces: ${s.b2}</p><p class="${n>=4?'lit':''}">4 pieces: ${s.b4}</p>`:''}${o?`<div class="mast"><i style="width:${o.m?100:Math.min(100,o.x/D.masterXP(i)*100)}%"></i><span>${o.m?'Mastered':'Mastery '+Math.floor(o.x/D.masterXP(i)*100)+'%'}</span></div>`:''}
        <div class="acts">${!o?`<button class="pri" data-buy="${i.id}" ${S.gold<D.price(i)?'disabled':''}>Buy for ${fmt(D.price(i))}</button>`:(on?(tab==='ring'?`<button data-off="1">Take off</button>`:`<button disabled>Equipped</button>`):`<button class="pri" data-eq="${i.id}">Equip</button>`)+(o.l<D.MAXL?`<button data-up="${i.id}" ${S.gold<D.upCost(i,o.l)?'disabled':''}>Upgrade to ${fmt(prim(i,o.l+1)[1])} for ${fmt(D.upCost(i,o.l))}</button>`:`<button disabled>Fully upgraded</button>`)}</div></div>`}
      return `<div class="item ${on?'on':''} ${o?'':'no'} ${op?'op':''}"><button class="hd" data-s="${i.id}"><div><b>${i.n}${o&&o.l?` +${o.l}`:''}</b><span>${tag}${on?' · Equipped':''}</span></div><strong>${fmt(v)}<small>${o?k:fmt(D.price(i))+' gold'}</small></strong></button>${more}</div>`}).join('')}
  L.scrollTop=st;$('#tabs .on')?.scrollIntoView({inline:'center',block:'nearest'});
  const g=[...new Set([1,...(S.gates||[])])];if(!g.includes(S.start))S.start=1;$('#starts').innerHTML=g.length>1?'<span>Start at gate</span>'+g.slice(-5).map(x=>`<button data-g="${x}" class="${S.start===x?'on':''}">${x}</button>`).join(''):'';$('#best').textContent=S.best?`Best: gate ${S.best}. Run ${S.run+1} awaits.`:'Every fifth gate has a lord. Die, spend, return.'}
// previewing an unowned piece shows it on the hero until you pick something else
function preview(id){const i=D.BY[id];dress(hero,{...S.eq,[i.slot]:id});hero.play(hero.idle,{fade:.15})}
$('#hub').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;sfx.tick();
  if(d.t){tab=d.t;sel=null;$('#list').scrollTop=0;refit();hero.play(hero.idle)}
  else if(d.s){sel=sel===d.s?null:d.s;sel&&!['ring'].includes(D.BY[d.s].slot)?preview(d.s):refit()}
  else if(d.buy){const i=D.BY[d.buy],c=D.price(i);if(S.gold<c)return;S.gold-=c;S.own[i.id]={l:0,x:0};S.eq[i.slot]=i.id;refit();hero.play('Cheer',{loop:false});setTimeout(()=>mode==='hub'&&hero.play(hero.idle,{fade:.3}),1300);sfx.coin()}
  else if(d.eq){S.eq[D.BY[d.eq].slot]=d.eq;refit();hero.play(hero.idle);sfx.clang()}
  else if(d.off){S.eq.ring=null}
  else if(d.up){const i=D.BY[d.up],o=S.own[i.id],c=D.upCost(i,o.l);if(S.gold<c||o.l>=D.MAXL)return;S.gold-=c;o.l++;sfx.forge();burst(chest(hero),30,'#ffb060',4)}
  else if(d.sk){if(!S.pts)return;S.pts--;S.stats[d.sk]++;sfx.combo()}
  else if(d.l){const i=+d.i;if(d.l==='helm')S.look.helm=S.look.helm?0:1;else{if(d.l==='metal'&&!S.look.metals.includes(i)){if(S.gold<D.METALS[i][2]){toast('Not enough gold for '+D.METALS[i][0]);return}S.gold-=D.METALS[i][2];S.look.metals.push(i);sfx.coin()}S.look[d.l]=i}refit();hero.play(hero.idle)}
  else if(d.g)S.start=+d.g;
  else if(b.id==='go'){refit();startRun();return}
  else if(b.id==='snd'){S.snd=S.snd?0:1;audio.mute(!S.snd);b.textContent=S.snd?'Sound on':'Sound off'}
  save();draw()});
const toast=t=>{$('#toast').textContent=t;$('#toast').className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').className='',1600)};
// ---------- loop with quality that adapts to the phone
let last=0,acc=0,fr=0,stop=false;
function frame(t){if(!stop)requestAnimationFrame(frame);const raw=Math.min(.1,(t-last)/1000||.016);last=t;if(!paused){step(raw);render()}drawTrail();
  if(!document.hidden&&mode!=='load'){acc+=raw;if(++fr>=80){const a=acc/fr;acc=fr=0;if(a>1/43){if(S.fx&&!frame.q){frame.q=1;S.fx=0}else if(dpr>1){dpr=Math.max(1,dpr-.25);size()}else if(gl.shadowMap.enabled&&a>1/28){gl.shadowMap.enabled=false;arena.key.castShadow=false}}}}}
function render(){S.fx?comp.render():gl.render(scene,cam)}
(async()=>{try{size();await loadAll(k=>$('#load i').style.width=k*100+'%');analyse();scene.add(sparks);arena=new Arena(scene,gl);
  // stone kings
  const q=(x,y,z,s,r,g,d)=>{const f=new Fighter();for(const p of['Body','ArmLeft','ArmRight','LegLeft','LegRight','Head'])f.part(p,'knight','Knight_'+p);f.part('h','knight','Knight_Helmet');f.part('c','knight','Knight_Cape');f.hold('w',makeWeapon({len:1.75,w:.3,hilt:.4}));f.play('2H_Melee_Idle');f.mix.update(.3);const m=new THREE.MeshStandardMaterial({color:d||'#a39a8c',roughness:.92,normalMap:arena.wall.normalMap});f.root.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=false}});f.root.position.set(x,y,z);f.root.scale.setScalar(s);f.root.rotation.y=r;g.add(f.root)};
  for(const s of[-1,1]){q(s*9.6,-2.2,-9.5,3.7,-s*.6,arena.out);q(s*6.9,.2,-8.6,2.3,-s*.7,arena.in,'#8a7f70')}
  hero=new Fighter();scene.add(hero.root);S.fx=1;audio.mute(!S.snd);$('#snd').textContent=S.snd?'Sound on':'Sound off';hub();size();for(let i=0;i<5;i++){}$('#load').remove();requestAnimationFrame(frame)}
 catch(e){console.error(e);$('#load p').textContent='This device could not start the 3D view. Close other tabs and reload.'}})();
window.__g={step:(n=1,dt=1/60)=>{for(let i=0;i<n;i++)step(dt)},render,get S(){return S},get G(){return G},get mode(){return mode},swipe,dodge,block,sup,magic,startRun,hub,draw,refit,AT,D,build,stop(){stop=true},gate(d){G.d=d;enterGate()},setTab(t){tab=t;draw()},cam,get foe(){return foe},gl};
