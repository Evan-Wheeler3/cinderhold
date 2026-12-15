from armory import run
from PIL import Image
def f(pg,shot):
  pg.evaluate('document.querySelector("#hide").click();document.querySelectorAll("#top,#pose").forEach(e=>e.style.display="none")');n=0
  B=[(4,4,4,9),(0,0,0,1),(11,10,16,14),(19,19,19,19),(28,28,28,28)]
  for i,(a,h,s,d) in enumerate(B):pg.evaluate(f'(async()=>{{await __f.equip("armor",{a},1);await __f.equip("helm",{h},1);await __f.equip("sword",{s},1);await __f.equip("shield",{d},1);__f.setPose({i},true);__f.cape().reset();__f.view(-.3,.04,1);__f.step(40)}})()');shot(f'g{n}.png');n+=1
  for (s,d,P) in ((0,0,0),(8,1,2),(21,4,2),(29,29,2),(16,16,2)):
    pg.evaluate(f'''(async()=>{{await __f.equip("armor",9,1);await __f.equip("sword",{s},1);await __f.equip("shield",{d},1);__f.setPose({P},true);__f.cape().show(false);__f.step(3);__f.cape().show(false);const V=(x,y,z)=>new __f.T.Vector3(x,y,z),c=__f.cam,o=V(0,0,0).setFromMatrixPosition(__f.on.shield.matrixWorld),q=__f.on.shield.getWorldQuaternion(new __f.T.Quaternion());c.clearViewOffset();c.near=.02;c.up.set(0,1,0);c.position.copy(o).add(V(.9,.35,-.75).applyQuaternion(q));c.fov=46;c.lookAt(o);c.updateProjectionMatrix();__f.sc.traverse(m=>{{}})}})()''');shot(f'g{n}.png');n+=1
run(f,380,560,1)
o=Image.new('RGB',(380*5,1120))
for i in range(10):o.paste(Image.open(f'g{i}.png').convert('RGB'),(i%5*380,i//5*560))
o.save('g.png')
