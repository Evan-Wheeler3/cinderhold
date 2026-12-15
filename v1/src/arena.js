import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(4217);
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}`;
// stone: block pattern height field -> colour + normal map
function stone(kind){
  const N=512,h=new Float32Array(N*N),tone=new Float32Array(N*N);
  const G=64,gr=[];for(let i=0;i<G*G;i++)gr.push(rnd());
  const vn=(x,y,f)=>{x=x/N*f;y=y/N*f;const xi=Math.floor(x),yi=Math.floor(y),a=x-xi,b=y-yi,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(i,j)=>gr[((j%f)%G)*G+((i%f)%G)];return (q(xi,yi)*(1-u)+q(xi+1,yi)*u)*(1-v)+(q(xi,yi+1)*(1-u)+q(xi+1,yi+1)*u)*v};
  const rows=kind==='floor'?4:8,rh=N/rows;
  const id=[];for(let r=0;r<rows;r++){const n=kind==='floor'?4:4;const cuts=[];for(let c=0;c<n;c++)cuts.push((c+(r%2?.5:0)+(rnd()-.5)*.22)/n*N);id.push(cuts.sort((a,b)=>a-b))}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const r=Math.floor(y/rh),fy=y-r*rh;let dy=Math.min(fy,rh-fy),dx=1e9,cell=0;
    const wob=(vn(x,y,16)-.5)*7;
    id[r].forEach((c,i)=>{let d=Math.abs(x+wob-c);d=Math.min(d,N-d);if(d<dx)dx=d;if(x+wob>=c)cell=i+1});cell%=id[r].length;
    dy+=wob*.4;
    const e=Math.min(1,Math.max(0,(Math.min(dx,dy)-2)/6));
    const n=vn(x,y,8)*.45+vn(x,y,32)*.35+vn(x,y,64)*.2;
    const crack=0;
    const t=gr[(r*31+cell*7)%gr.length];
    h[y*N+x]=e*(.62+.2*t)+n*.42-crack;tone[y*N+x]=(.3+.7*e)*(.62+.3*t+.36*(n-.5))*(1-crack*.8);
  }
  const mk=f=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);for(let i=0;i<N*N;i++){const p=f(i%N,(i/N)|0);im.data.set([p[0],p[1],p[2],255],i*4)}x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
  const H=(x,y)=>h[((y+N)%N)*N+((x+N)%N)];
  const map=mk((x,y)=>{const t=tone[y*N+x]*235,m=gr[((x>>5)*13+(y>>5)*7)%gr.length];return[t*1.0,t*(.965+.02*m),t*.91]});map.colorSpace=THREE.SRGBColorSpace;
  const nor=mk((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*3.4,b=(H(x,y-1)-H(x,y+1))*-3.4,l=Math.hypot(a,b,1);return[(a/l*.5+.5)*255,(b/l*.5+.5)*255,(1/l*.5+.5)*255]});
  return new THREE.MeshStandardMaterial({map,normalMap:nor,roughness:kind==='floor'?.62:.88,metalness:0,vertexColors:true});
}
function boxUV(g,s=.28){ // world-space projection + cheap baked shading near the ground
  g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2),c=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),d=Math.abs(n.getZ(i));
    let u,v;if(b>a&&b>d){u=x;v=z}else if(a>d){u=z;v=y}else{u=x;v=y}uv[i*2]=u*s;uv[i*2+1]=v*s;
    const ao=b>a&&b>d&&y<.5?1:Math.min(1,.42+Math.max(0,y)*.17);c[i*3]=c[i*3+1]=c[i*3+2]=ao}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.BufferAttribute(c,3));
  for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);return g}
const box=(w,h,d,x,y,z,ry=0)=>{const g=new THREE.BoxGeometry(w,h,d);if(ry)g.rotateY(ry);return g.translate(x,y+h/2,z)};
const cyl=(a,b,h,x,y,z,n=12)=>new THREE.CylinderGeometry(a,b,h,n).translate(x,y+h/2,z);
function archWall(w,h,d,ow,oh,x,y,z){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-ow/2,0);s.lineTo(-ow/2,oh-ow*.62);s.quadraticCurveTo(-ow/2,oh-ow*.12,0,oh);s.quadraticCurveTo(ow/2,oh-ow*.12,ow/2,oh-ow*.62);s.lineTo(ow/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8}).translate(x,y,z-d/2)}
function pillar(x,z,h,r=.55,broken){const a=[box(r*3,.35,r*3,x,0,z),cyl(r*1.15,r*1.35,.3,x,.35,z),cyl(r*.86,r,h,x,.65,z,10)];if(!broken)a.push(cyl(r*1.4,r*.9,.4,x,h+.65,z),box(r*3,.35,r*3,x,h+1.05,z));else{const g=new THREE.IcosahedronGeometry(r*.85,0).translate(x+r*1.8,r*.5,z+r);a.push(g)}return a}
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
export {glowTex};
export const THEMES=[
 {name:'The Broken Terrace',in:0,top:'#1d4a5e',mid:'#c9755a',hor:'#ffc27a',sun:'#ffb066',sd:[-.5,.2,-1],key:'#ffb377',ki:3.6,kd:[-5,5,-1.5],sky:'#7fa3ad',gr:'#5a3a30',hi:1.5,fog:'#c98764',fd:.011,cl:'#f0a883',env:.75,fl:'#ff8a3c'},
 {name:'Stormwatch Rise',in:0,top:'#16282b',mid:'#4f7470',hor:'#b9cdb4',sun:'#d9ead0',sd:[.5,.32,-1],key:'#d4e8d4',ki:2.6,kd:[5,6,0],sky:'#86aaa4',gr:'#2d3a36',hi:1.7,fog:'#7d9b94',fd:.017,cl:'#93aaa3',env:.75,fl:'#ff8a3c'},
 {name:'Hall of Kneeling Kings',in:1,top:'#120d0c',mid:'#2a1b16',hor:'#54311f',sun:'#ffcf8a',sd:[.8,.4,-.6],key:'#ffd9a0',ki:3,kd:[5,6,2],sky:'#a88a6c',gr:'#33211a',hi:1.1,fog:'#3b261c',fd:.02,cl:'#000',env:.55,fl:'#ff8a3c',win:'#ffc67a'},
 {name:'Moonlit Span',in:0,top:'#07141d',mid:'#1e4452',hor:'#79a7a8',sun:'#e4f6ff',sd:[.35,.42,-1],key:'#a9d4e6',ki:2.9,kd:[4,7,-2],sky:'#5e8c9c',gr:'#15242b',hi:1.5,fog:'#34606b',fd:.015,cl:'#54808a',env:.6,fl:'#ff7a2c'},
 {name:'The Ember Throne',in:1,top:'#0d0606',mid:'#3a0f0a',hor:'#8e2413',sun:'#ff5a2a',sd:[0,.3,-1],key:'#ff9a6a',ki:2.9,kd:[-3,6,3],sky:'#8c5a4c',gr:'#4a1209',hi:1.25,fog:'#461409',fd:.024,cl:'#000',env:.5,fl:'#ff5a20',win:'#ff4a1c'}];
export class Arena{
  constructor(scene,renderer){
    this.scene=scene;this.t={value:0};const wall=stone('wall'),floor=stone('floor');this.wall=wall;
    this.sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color},mid:{value:new THREE.Color},hor:{value:new THREE.Color},sun:{value:new THREE.Color},cl:{value:new THREE.Color},sd:{value:new THREE.Vector3},t:this.t},
      vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:NOISE+`varying vec3 d;uniform vec3 top,mid,hor,sun,cl,sd;uniform float t;void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(hor,mid,smoothstep(-.02,.2,h));c=mix(c,top,smoothstep(.14,.62,h));
float s=max(dot(n,normalize(sd)),0.);c+=sun*(pow(s,700.)*3.+pow(s,40.)*.35+pow(s,6.)*.18);
if(h>0.){vec2 p=n.xz/(h+.12);float f=fbm(p*1.3+vec2(t*.012,0.));float m=smoothstep(.48,.78,f)*smoothstep(0.,.16,h);c=mix(c,mix(cl*.55,cl+sun*pow(s,3.)*.5,smoothstep(.75,.5,f)),m*.75);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));this.sky.renderOrder=-10;scene.add(this.sky);
    this.key=new THREE.DirectionalLight('#fff',3);this.key.castShadow=true;const sh=this.key.shadow;sh.mapSize.set(1024,1024);sh.camera.left=sh.camera.bottom=-6;sh.camera.right=sh.camera.top=6;sh.camera.near=1;sh.camera.far=24;sh.bias=-.002;sh.normalBias=.03;sh.radius=3;scene.add(this.key,this.key.target);
    this.hemi=new THREE.HemisphereLight('#fff','#222',1);this.fill=new THREE.DirectionalLight('#9fc0d0',.9);this.fill.position.set(2,3,6);scene.add(this.hemi,this.fill);
    this.fires=[0,1].map(()=>{const l=new THREE.PointLight('#ff8a3c',18,11,1.8);scene.add(l);return l});
    this.sprites=[];
    // --- terrace
    const T=this.out=new THREE.Group();let w=[],f=[];
    f.push(new THREE.CylinderGeometry(9,9.4,1.2,40).translate(0,-.6,0),box(5,1,30,0,-1,18),box(6,1,16,0,-1,-13));
    for(let i=0;i<40;i++){const a=i/40*Math.PI*2;const x=Math.sin(a)*8.8,z=Math.cos(a)*8.8;if(Math.abs(x)<3.1)continue;if(i%7!==3)w.push(box(1.15,.75+(i%2)*.3*(rnd()>.3),.5,x,0,z,a))}
    w.push(new THREE.CylinderGeometry(9.5,7.5,14,28).translate(0,-8.2,0));
    for(const s of [-1,1]){w.push(...pillar(s*6.4,-4.6,4.6),...pillar(s*7,1,s>0?1.7:3,.55,1),...pillar(s*5.6,6,2.2,.5,1));
      w.push(box(3,15,3.4,s*5.4,-4,-13.5),box(3.6,.6,4,s*5.4,9,-13.5),box(3.4,9,3,s*10.6,-4,-14.5));for(let k=-1;k<2;k++)w.push(box(.8,.9,.8,s*5.4+k*1.35,9.6,-12));
      w.push(new THREE.ConeGeometry(2.3,4.6,8).translate(s*5.4,13,-14))
      for(let k=0;k<5;k++)w.push(box(.5,.8,.5,s*2.4,0,5.5+k*4))}
    w.push(archWall(8,11.5,2,4.4,6.4,0,0,-13.5),box(5,1,2.4,0,8.6,-13.5));
    const M=(l,m,sh)=>{const o=new THREE.Mesh(mergeGeometries(l.map(g=>boxUV(g))),m);o.receiveShadow=true;o.castShadow=!!sh;return o};
    T.add(M(w,wall),M(f,floor));
    // distant castle, layered into the haze
    for(const [z,sc,n,y] of [[-70,1,9,-16],[-130,2,12,-30],[-200,3.4,12,-46]]){const g=[];for(let i=0;i<n;i++){const x=(i-(n-1)/2)*8*sc+(rnd()-.5)*6*sc;if(Math.abs(x)<5*sc&&z===-70)continue;const h=(10+rnd()*18)*sc,r=(1.6+rnd()*2)*sc;g.push(cyl(r*.8,r*1.25,h,x,y,z,7));rnd()>.35&&g.push(new THREE.ConeGeometry(r*1.15,r*2.6,7).translate(x,y+h+r*1.3,z));g.push(new THREE.ConeGeometry(9*sc,14*sc,5).translate(x+3,y,z-4))}
      T.add(new THREE.Mesh(mergeGeometries(g.map(q=>boxUV(q,.06))),new THREE.MeshLambertMaterial({color:'#6a6660'})))}
    this.sea=new THREE.Mesh(new THREE.PlaneGeometry(700,700).rotateX(-Math.PI/2).translate(0,-11,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:new THREE.Color},b:{value:new THREE.Color},t:this.t},
      vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:NOISE+`varying vec3 p;uniform vec3 a,b;uniform float t;void main(){float l=length(p.xz);float f=fbm(p.xz*.045+t*.03);f=mix(f,.5,smoothstep(60.,240.,l));gl_FragColor=vec4(mix(a,b,smoothstep(.3,.7,f)),.96*smoothstep(330.,160.,l));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));T.add(this.sea);scene.add(T);
    // --- hall
    const H=this.in=new THREE.Group();w=[];f=[box(20,1,50,0,-1,4)];const vault=[];
    for(let i=0;i<6;i++){const z=-9+i*5.2;for(const s of [-1,1]){w.push(...pillar(s*4.9,z,6.4,.6));if(i<5)w.push(archWall(5.2,5,.7,3.6,3.6,0,0,0).rotateY(Math.PI/2).translate(s*4.9,7.3,z+2.6))}
      const a=archWall(10.6,6.5,.8,8.6,5,0,7.3,z);w.push(a)}
    for(const s of [-1,1])for(let i=0;i<5;i++)w.push(archWall(5.2,15,.8,2,8.4,0,0,0).rotateY(Math.PI/2).translate(s*8.6,0,-6.4+i*5.2));
    w.push(archWall(20,16,1,5.2,10.5,0,0,-12.5));for(let i=0;i<4;i++)w.push(box(7-i*1.1,.28,4.4-i*.9,0,i*.28,-10+i*-.35));
    w.push(box(2.2,1.2,1.5,0,1.1,-11.2),box(2.4,5,.5,0,1.1,-11.9),new THREE.ConeGeometry(.5,2,4).translate(-1,7,-11.9),new THREE.ConeGeometry(.5,2,4).translate(1,7,-11.9),new THREE.ConeGeometry(.6,3,4).translate(0,7.4,-11.9));
    H.add(M(w,wall),M(f,floor));
    const wc=document.createElement('canvas');wc.width=128;wc.height=256;{const x=wc.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#fff');g.addColorStop(.6,'#c9b8a8');g.addColorStop(1,'#5e4c44');x.fillStyle=g;x.fillRect(0,0,128,256);for(let i=0;i<60;i++){x.fillStyle=`rgba(${i%3?'60,20,10':'255,240,210'},${.06+rnd()*.16})`;x.fillRect((i*37%8)*16,(i*53%16)*16,16,16)}x.strokeStyle='#1a1210';x.lineWidth=2;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*16,0);x.lineTo(i*16,256);x.stroke()}for(let i=0;i<=16;i++){x.beginPath();x.moveTo(0,i*16);x.lineTo(128,i*16);x.stroke()}x.lineWidth=7;x.beginPath();x.moveTo(64,0);x.lineTo(64,256);x.moveTo(0,96);x.lineTo(128,96);x.stroke();x.lineWidth=5;x.beginPath();x.arc(64,52,30,0,7);x.stroke()}
    const wt=new THREE.CanvasTexture(wc);wt.colorSpace=THREE.SRGBColorSpace;this.winMat=new THREE.MeshBasicMaterial({map:wt,color:'#ffc67a',fog:false,toneMapped:true});const pw=[];for(const s of [-1,1])for(let i=0;i<5;i++)pw.push(new THREE.PlaneGeometry(2.4,9).rotateY(-s*Math.PI/2).translate(s*9.1,4.4,-6.4+i*5.2));pw.push(new THREE.PlaneGeometry(5.4,11).translate(0,5.6,-13.2));H.add(new THREE.Mesh(mergeGeometries(pw),this.winMat));
    this.shaft=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color},t:this.t},vertexShader:'varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:NOISE+'varying vec2 u;varying vec3 w;uniform vec3 c;uniform float t;void main(){float e=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x);float d=.6+.6*n2(w.zy*.8+t*.15);gl_FragColor=vec4(c*e*u.y*u.y*d*.3,1.);}'});
    const sg=[];for(let i=0;i<5;i++){const z=-6.4+i*5.2,q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute([8.6,8,z-1,8.6,8,z+1,-1,0,z+1.6,8.6,8,z-1,-1,0,z+1.6,-1,0,z-1.6],3));q.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,1,1,0,0,0],2));sg.push(q)}
    H.add(new THREE.Mesh(mergeGeometries(sg),this.shaft));scene.add(H);
    // banners
    this.ban=new THREE.MeshStandardMaterial({color:'#8f2a20',side:THREE.DoubleSide,roughness:.9});this.ban.onBeforeCompile=s=>{s.uniforms.t=this.t;s.vertexShader='uniform float t;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float k=1.-uv.y;transformed.z+=sin(t*1.7+uv.y*5.+position.x)*.16*k;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vB;').replace('#include <color_fragment>','#include <color_fragment>\nfloat bx=abs(vB.x-.5);float em=step(abs(bx*1.6+abs(vB.y-.6)*1.5-.2),.03)+step(.43,bx)*step(bx,.46);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.55,.25),clamp(em,0.,1.));if(vB.y<bx*.24)discard;');
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vB;').replace('void main() {','void main() {\nvB=uv;')};
    const bn=(g,l)=>{const a=l.map(([x,y,z,W,hh,r])=>{const q=new THREE.PlaneGeometry(W,hh,2,10).rotateY(r||0).translate(x,y-hh/2,z);return q});g.add(new THREE.Mesh(mergeGeometries(a),this.ban))};
    bn(T,[[-5.4,8.4,-11.7,1.5,5],[5.4,8.4,-11.7,1.5,5]]);bn(H,[-1,1].flatMap(s=>[0,1,2,3].map(i=>[s*4.2,7,-9+i*5.2,1.1,3.2])));
    // flames
    this.braz=[];const bg=[];for(const s of [-1,1]){const x=s*3.7,z=-5.2;bg.push(cyl(.06,.1,1.2,x,0,z,6),cyl(.42,.2,.35,x,1.2,z,10))}
    const iron=new THREE.Mesh(mergeGeometries(bg.map(g=>boxUV(g))),new THREE.MeshStandardMaterial({color:'#37302b',metalness:.8,roughness:.5}));iron.castShadow=true;scene.add(iron);
    for(const s of [-1,1])for(let k=0;k<7;k++){const p=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:'#ff8a3c',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));p.userData={x:s*3.7,z:-5.2,o:k/7};scene.add(p);this.sprites.push(p)}
    // drifting dust / embers
    const n=140,pp=new Float32Array(n*3);for(let i=0;i<n;i++){pp[i*3]=(rnd()-.5)*16;pp[i*3+1]=rnd()*6;pp[i*3+2]=(rnd()-.5)*16}
    const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pp,3));this.dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.06,map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));scene.add(this.dust);
    scene.fog=new THREE.FogExp2('#fff',.01);this.pm=new THREE.PMREMGenerator(renderer);this.env={};
  }
  theme(i){const t=THEMES[i];if(this.cur===i)return;this.cur=i;const u=this.sky.material.uniforms;
    for(const k of ['top','mid','hor','sun','cl'])u[k].value.set(t[k]);u.sd.value.set(...t.sd);
    this.out.visible=!t.in;this.in.visible=!!t.in;this.sea.material.uniforms.a.value.set(t.fog).multiplyScalar(.62);this.sea.material.uniforms.b.value.set(t.fog).lerp(new THREE.Color(t.sun),.35);
    this.key.color.set(t.key);this.key.intensity=t.ki;this.kd=t.kd;this.key.position.set(...t.kd).multiplyScalar(1.6);this.hemi.color.set(t.sky);this.hemi.groundColor.set(t.gr);this.hemi.intensity=t.hi;
    this.scene.fog.color.set(t.fog);this.scene.fog.density=t.fd;this.winMat.color.set(t.win||'#fff').multiplyScalar(1.25);this.shaft.uniforms.c.value.set(t.win||'#fff');
    this.fl=t.fl;this.sprites.forEach(s=>s.material.color.set(t.fl));this.dust.material.color.set(t.in?t.fl:t.sun);
    if(!this.env[i]){const s=new THREE.Scene(),m=this.sky.clone();s.add(m);const g=new THREE.Mesh(new THREE.CircleGeometry(200,16).rotateX(-Math.PI/2).translate(0,-12,0),new THREE.MeshBasicMaterial({color:t.gr}));s.add(g);
      const b=new THREE.Mesh(new THREE.BoxGeometry(60,18,2),new THREE.MeshBasicMaterial({color:new THREE.Color(t.key).multiplyScalar(2.2)}));b.position.set(0,42,60);s.add(b);this.env[i]=this.pm.fromScene(s,.03,1,400).texture}
    this.scene.environment=this.env[i];this.scene.environmentIntensity=t.env}
  update(dt){const t=this.t.value+=dt;
    this.fires.forEach((l,i)=>{l.position.set(i?3.7:-3.7,2,-4.9);l.color.set(this.fl);l.intensity=16+Math.sin(t*11+i*4)*3+Math.sin(t*23+i)*2});
    for(const s of this.sprites){const d=s.userData,k=(t*1.15+d.o)%1;s.position.set(d.x+Math.sin(t*5+d.o*20)*.07*k,1.55+k*.95,d.z);const z=(1-k)*.62+.08;s.scale.set(z,z*1.35,1);s.material.opacity=Math.min(1,k*6)*(1-k)*.85}
    const p=this.dust.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)+dt*(.12+(i%5)*.05);if(y>6)y=0;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(t*.5+i)*dt*.12)}p.needsUpdate=true}
}
