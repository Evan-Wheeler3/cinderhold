import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SK from 'three/examples/jsm/utils/SkeletonUtils.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const lib={g:{},clips:{}};
const san=s=>THREE.PropertyBinding.sanitizeNodeName(s);
export const PROP={leg:1.85,torso:1.2,arm:1.25,head:.5};
const FILES=['knight','barbarian','mage','rogue','ranger','warrior','srogue','minion','anims','coins'];
export async function loadAll(onp){
  const L=new GLTFLoader();L.register(p=>{p.textureLoader=new THREE.TextureLoader(p.options.manager);return{name:'img'}});let n=0;
  await Promise.all(FILES.map(async f=>{const b=atob((await(await fetch('m/'+f+'.json')).json()).base64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);lib.g[f]=await L.parseAsync(u.buffer,'');onp(++n/FILES.length)}));
  const legY=.3765,hip=.4057,hs=(hip+legY*(PROP.leg-1))/hip;
  const mul={hips:hs,lowerlegl:PROP.leg,lowerlegr:PROP.leg,footl:PROP.leg,footr:PROP.leg,chest:PROP.torso,head:PROP.torso*.98,lowerarml:PROP.arm,lowerarmr:PROP.arm,wristl:PROP.arm,wristr:PROP.arm};
  lib.mul=mul;
  for(const c of lib.g.anims.animations){
    let hasHead=false;
    for(const t of c.tracks){const [b,p]=t.name.split('.');
      if(p==='position'||p==='scale')t.values=t.values.slice();
      if(p==='position'&&mul[b])for(let i=0;i<t.values.length;i++)t.values[i]*=mul[b];
      if(p==='scale'&&b==='head'){hasHead=true;for(let i=0;i<t.values.length;i++)t.values[i]*=PROP.head}}
    if(!hasHead)c.tracks.push(new THREE.VectorKeyframeTrack('head.scale',[0],[PROP.head,PROP.head,PROP.head]));
    lib.clips[c.name]=c;
  }
  // backhands and rising cuts: the same swing, run the other way
  for(const n of ['1H_Melee_Attack_Slice_Horizontal','1H_Melee_Attack_Chop','2H_Melee_Attack_Slice','2H_Melee_Attack_Chop','1H_Melee_Attack_Slice_Diagonal']){
    const c=lib.clips[n].clone();c.name='~'+n;const D=c.duration;
    for(const t of c.tracks){const s=t.getValueSize(),k=t.times.length,T=new Float32Array(k),v=new Float32Array(t.values.length);
      for(let i=0;i<k;i++){T[i]=D-t.times[k-1-i];for(let j=0;j<s;j++)v[i*s+j]=t.values[(k-1-i)*s+j]}t.times=T;t.values=v}
    lib.clips[c.name]=c}
}
// one shader for all armour: grey texels become real metal, coloured cloth can be dyed
export function armourMat(map,o={}){
  const m=new THREE.MeshStandardMaterial({map,roughness:.78,metalness:0});
  const u=m.userData.u={uDye:{value:new THREE.Color(o.dye||'#fff')},uDyeOn:{value:o.dye?1:0},uMetal:{value:new THREE.Color(o.metal||'#ffffff')},uRim:{value:new THREE.Color(o.rim||'#7fa0b8')},uHit:{value:0},uDark:{value:o.dark||0},uGlow:{value:new THREE.Color(o.glow||'#000')}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>','#include <begin_vertex>\nvObj=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform vec3 uDye,uMetal,uRim,uGlow;uniform float uDyeOn,uHit,uDark;float gMetal;varying vec3 vObj;
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n31(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <map_fragment>',`#include <map_fragment>
vec3 c0=diffuseColor.rgb;float mx=max(c0.r,max(c0.g,c0.b)),mn=min(c0.r,min(c0.g,c0.b)),sat=(mx-mn)/max(mx,.001);
float wear=n31(vObj*9.)*.6+n31(vObj*31.)*.4;
gMetal=smoothstep(.42,.22,sat)*smoothstep(.02,.1,mx);
float warm=step(c0.b,c0.g)*step(c0.g,c0.r);
float cloth=(1.-gMetal)*(1.-warm)*uDyeOn;
float lum=dot(c0,vec3(.3,.5,.2));
c0=mix(c0,uDye*(.35+lum*2.2),cloth);
c0=mix(c0,uMetal*(.35+.75*sqrt(mx))*(.72+.4*wear),gMetal);
c0*=.78+.34*wear;c0*=1.-uDark;diffuseColor.rgb=c0;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.86,.26+.34*wear,gMetal);')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=gMetal*.92;')
    .replace('#include <opaque_fragment>',`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
outgoingLight+=uRim*fr*.55+uGlow*(fr*1.2+.04)+vec3(1.,.6,.35)*uHit*(.1+fr*.8);
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=>'arm3';return m;
}
export class Fighter{
  constructor(){
    this.root=new THREE.Group();this.tilt=new THREE.Group();this.root.add(this.tilt);this.tilt.scale.set(.9,1.06,.9);
    const s=SK.clone(lib.g.anims.scene);this.tilt.add(s);this.arm=s;this.bones={};
    s.traverse(b=>{this.bones[b.name]=b});
    for(const k in lib.mul)if(this.bones[k])this.bones[k].position.multiplyScalar(lib.mul[k]);
    this.bones.head.scale.setScalar(PROP.head);
    this.mix=new THREE.AnimationMixer(s);this.acts={};this.parts={};this.mats=[];
    this.handR=this.bones.handslotr;this.handL=this.bones.handslotl;
  }
  clear(slot){const p=this.parts[slot];if(p){p.forEach(m=>{m.removeFromParent();this.mats=this.mats.filter(x=>x!==m.material)});delete this.parts[slot]}}
  part(slot,file,name,opt={}){
    this.clear(slot);if(!file)return;
    const src=lib.g[file].scene.getObjectByName(san(name));if(!src){console.warn('no part',file,name);return}
    const out=[];const list=src.isMesh?[src]:src.children.filter(c=>c.isMesh);
    for(const m of list){
      const mat=m.material.map?armourMat(m.material.map,opt):new THREE.MeshBasicMaterial({color:opt.eyes||'#ffb060'});
      let o;
      if(m.isSkinnedMesh){o=new THREE.SkinnedMesh(m.geometry,mat);
        const sk=new THREE.Skeleton(m.skeleton.bones.map(b=>this.bones[b.name]||this.bones.head),m.skeleton.boneInverses);
        this.arm.add(o);o.bind(sk,m.bindMatrix);o.frustumCulled=false;
      }else{o=new THREE.Mesh(m.geometry,mat);o.position.copy(src.position);o.quaternion.copy(src.quaternion);o.scale.copy(src.scale);
        (this.bones[opt.bone]||this.bones[src.parent.name]||this.bones.head).add(o)}
      if(opt.scale)o.scale.multiply(opt.scale);
      o.castShadow=true;out.push(o);if(mat.userData.u)this.mats.push(mat);
    }
    this.parts[slot]=out;
  }
  hold(slot,obj,left){this.clear(slot);if(!obj)return;(left?this.handL:this.handR).add(obj);this.parts[slot]=[obj]}
  play(name,{fade=.12,loop=true,speed=1,at=0,clamp=true}={}){
    const c=lib.clips[name];if(!c){console.warn('clip',name);return}
    let a=this.acts[name];if(!a)a=this.acts[name]=this.mix.clipAction(c);
    if(this.cur===a&&loop&&a.isRunning())return a;
    a.reset();a.setLoop(loop?THREE.LoopRepeat:THREE.LoopOnce,Infinity);a.clampWhenFinished=clamp;a.timeScale=speed;a.time=at;a.enabled=true;a.setEffectiveWeight(1);
    a.play();if(this.cur&&this.cur!==a){a.crossFadeFrom(this.cur,fade,false)}
    this.cur=a;this.curName=name;return a;
  }
  hit(v){for(const m of this.mats)m.userData.u.uHit.value=v}
  set(k,v){for(const m of this.mats){const u=m.userData.u[k];u.value.set?u.value.set(v):u.value=v}}
  dispose(){this.root.removeFromParent();this.mats.forEach(m=>m.dispose());this.mix.stopAllAction()}
}
// ---- forged weapons, generated
function ext(pts,depth,bevel,hole){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));
  const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:depth*1.1,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:6});g.translate(0,0,-depth/2);return g}
const mir=a=>a.concat(a.filter(p=>Math.abs(p[0])>1e-6).map(p=>[-p[0],p[1]]).reverse());
const metalM={},gm=(c,r=.36,e)=>{const k=c+r+(e||'');return metalM[k]||(metalM[k]=new THREE.MeshStandardMaterial({color:c,metalness:e?.3:.72,roughness:r,emissive:e||'#000',emissiveIntensity:e?2.2:0,flatShading:true,envMapIntensity:.75}))};
export function makeWeapon(w,scale=1){
  const g=new THREE.Group(),L=w.len,W=w.w;const add=(geo,m)=>{const o=new THREE.Mesh(geo,m);o.castShadow=true;g.add(o);return o};
  const steel=gm(w.steel||'#b9c1c6',.38),trim=gm(w.trim||'#b08a4a',.35),grip=new THREE.MeshStandardMaterial({color:w.grip||'#3a2620',roughness:.85});
  const gl=w.hilt||.3;
  if(w.kind==='axe'){
    add(new THREE.CylinderGeometry(.03,.036,L+gl,8).translate(0,(L-gl)/2,0),grip);
    const y=L*.82,r=[[.02,y-.12],[W*.5,y-.2],[W,y-.36],[W*1.14,y-.05],[W*1.08,y+.22],[W*.86,y+.36],[W*.5,y+.14],[.02,y+.1]];
    add(ext(r,.035,.02),steel);
    if(w.dbl)add(ext(r.map(p=>[-p[0],p[1]]).reverse(),.035,.02),steel);else add(ext([[-.02,y-.06],[-.24,y+.02],[-.02,y+.08]],.04,.012),steel);
    add(new THREE.CylinderGeometry(.055,.055,.3,8).translate(0,y,0),trim);
    if(w.glow)add(ext([[.06,y-.03],[W*.8,y-.12],[W*.95,y],[W*.8,y+.1],[.06,y+.04]],.07,.004),gm('#110a08',.5,w.glow));
  }else{
    let b;const s=w.shape||'straight';
    if(s==='curved')b=[[-W*.5,0],[-W*.5,L*.5],[-W*.1,L*.82],[W*.95,L],[W*.8,L*.72],[W*.62,L*.4],[W*.5,0]].reverse();
    else if(s==='cleaver')b=[[-W*.4,0],[-W*.5,L*.9],[-W*.1,L*.97],[W*.9,L*.78],[W*1.05,L*.45],[W*.5,L*.12],[W*.4,0]].reverse();
    else if(s==='jag')b=mir([[0,L],[W*.5,L*.84],[W*.32,L*.74],[W*.62,L*.6],[W*.38,L*.5],[W*.68,L*.34],[W*.42,L*.26],[W*.5,0]]);
    else if(s==='leaf')b=mir([[0,L],[W*.42,L*.86],[W*.72,L*.64],[W*.5,L*.34],[W*.34,L*.16],[W*.42,0]]);
    else b=mir([[0,L],[W*.46,L*.9],[W*.5,L*.5],[W*.56,0]]);
    if(s!=='curved'&&s!=='cleaver')b=b.reverse();
    add(ext(b,.009,W*.16),steel);
    add(ext(mir([[0,L*.72],[W*.09,L*.66],[W*.12,0]]).reverse(),w.glow?.032:.022,.003),w.glow?gm('#110a08',.5,w.glow):gm('#59636a',.5));
    const q=w.guard||.24;
    add(ext(mir([[0,.06],[q*.6,.03],[q,.13],[q*1.08,.05],[q*.7,-.05],[0,-.07]]).reverse(),.05,.016),trim);
    add(new THREE.CylinderGeometry(.03,.034,gl,8).translate(0,-gl/2-.04,0),grip);
    add(new THREE.OctahedronGeometry(.062,0).translate(0,-gl-.07,0),w.glow?gm('#110a08',.4,w.glow):trim);
  }
  // merge by material to keep draw calls low
  const by=new Map();g.children.forEach(o=>{by.has(o.material)||by.set(o.material,[]);const x=o.geometry.index?o.geometry.toNonIndexed():o.geometry;by.get(o.material).push(x)});
  g.clear();for(const [m,l] of by){const o=new THREE.Mesh(mergeGeometries(l),m);o.castShadow=true;g.add(o)}
  g.rotation.y=Math.PI/2*(w.kind==='axe'?1:1);g.scale.setScalar(scale);g.userData.tip=L;return g;
}
