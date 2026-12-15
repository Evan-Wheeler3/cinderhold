import sys,base64,io
import sys;sys.path.insert(0,'tests')
from armory import run
from PIL import Image
CATS=sys.argv[1].split(',') if len(sys.argv)>1 else ['armor','helm','sword','shield','cape','ring']
SETUP='''async()=>{const f=__f,T=f.T;f.fx(false);const keep=new Set([f.root]);f.W=f.sc.children.filter(o=>!o.isLight&&!keep.has(o));f.W.forEach(o=>o.visible=false);f.sc.background=new T.Color('#24211e');f.sc.fog.density=0;f.setPose(0);f.step(60);f.W.forEach(o=>o.visible=false);f.gl.setPixelRatio(1);f.gl.setSize(S0,S0,false);document.querySelectorAll('body>*:not(#gl)').forEach(e=>e.style.display='none');f.gl.toneMappingExposure=1.15;
f.shot=async(c,i)=>{await f.equip(c,i,true);f.W.forEach(o=>o.visible=false);const R=f.root,cp=f.cape();cp.show(c==='cape');f.ringG.visible=c==='ring';for(const k of['armor','helm','sword','shield','head'])f.on[k].visible=!!((k===c)||(c==='helm'&&k==='head'&&f.on.face));if(c==='cape'){cp.reset();for(let q=0;q<90;q++)cp.step(1/60);cp.g.attributes.position.needsUpdate=true;cp.g.computeVertexNormals()}
 R.updateMatrixWorld(true);const b=new T.Box3(),d=new T.Vector3(),cam=f.cam;let up=new T.Vector3(0,1,0);if(c==='armor'){b.min.set(-.56,-.02,-.2);b.max.set(.56,1.80,.2);b.min.y=.56;d.set(-.35,.10,1)}
 else if(c==='helm'){b.setFromObject(f.on.helm);const g=f.on.helm.geometry.attributes.position,p=new T.Vector3();b.makeEmpty();for(let k=0;k<g.count;k+=3){p.fromBufferAttribute(g,k);if(p.y>1.56)b.expandByPoint(p)}d.set(-.62,.12,1)}
 else if(c==='sword'||c==='shield'){const o=f.on[c];b.setFromObject(o);const q=o.getWorldQuaternion(new T.Quaternion());d.set(c==='sword'?.0:-.45,.1,1).applyQuaternion(q);up.set(c==='sword'?-.62:0,1,0).applyQuaternion(q)}
 else if(c==='cape'){b.setFromObject(cp.mesh);b.expandByObject(cp.col);d.set(.35,.12,-1)}else{const g=f.ringG;g.updateWorldMatrix(true,true);b.setFromObject(g);const q=g.getWorldQuaternion(new T.Quaternion());d.set(.5,.55,1).applyQuaternion(q);up.set(0,1,0).applyQuaternion(q)}
 const ct=b.getCenter(new T.Vector3());d.normalize();cam.clearViewOffset();cam.aspect=1;cam.fov=20;const z=d.clone(),x=new T.Vector3().crossVectors(up,z).normalize(),y=new T.Vector3().crossVectors(z,x);let m=0;const pt=new T.Vector3(),test=o=>{const g=o.geometry.attributes.position;for(let k=0;k<g.count;k+=5){pt.fromBufferAttribute(g,k).applyMatrix4(o.matrixWorld).sub(ct);m=Math.max(m,Math.abs(pt.dot(x)),Math.abs(pt.dot(y)))}};if(c==='sword'||c==='shield')test(f.on[c]);else{for(const X of[b.min.x,b.max.x])for(const Y of[b.min.y,b.max.y])for(const Z of[b.min.z,b.max.z]){pt.set(X,Y,Z).sub(ct);m=Math.max(m,Math.abs(pt.dot(x)),Math.abs(pt.dot(y)))}if(c==='armor')m=.68;if(c==='ring')m*=.8}
 cam.up.copy(up);cam.position.copy(ct).addScaledVector(d,m*1.06/Math.tan(10*Math.PI/180));cam.near=.01;cam.lookAt(ct);cam.updateProjectionMatrix();f.key.position.copy(ct).addScaledVector(d,3).addScaledVector(x,-2.6).addScaledVector(y,3);f.key.target.position.copy(ct);f.key.target.updateMatrixWorld();f.sc.add(f.key.target);f.gl.toneMappingExposure=c==='sword'?.62:c==='ring'?1.0:1.15;f.gl.render(f.sc,cam);return document.querySelector('#gl').toDataURL('image/png')}}'''
Z=300
def f(pg,shot):
  pg.evaluate(SETUP.replace('S0',str(Z)))
  for c in CATS:
    o=Image.new('RGB',(Z*10,Z*3))
    for i in range(30):o.paste(Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'__f.shot("{c}",{i})').split(',')[1]))).convert('RGB'),((i%10)*Z,(i//10)*Z))
    o.save(f'big_{c}.png');o.resize((1500,450),Image.LANCZOS).save(f'pub/d/th_{c}.webp',quality=82)
run(f)
