# walks the route: menu, the road to each duel, a quick win, onward. contact sheet in walk.png
from duel import run
from PIL import Image
def f(pg,shot):
  N=[];J=lambda c:pg.evaluate(c)
  def s(n):shot(f'w{len(N)}.png');N.append(n)
  J('__d.S.seen=1;__d.step(30,1/30)');s('menu')
  for leg in range(3):
    if leg:J('__d.begin();__d.hitB(99999,__d.boss.at("chest"),"crit");for(let i=0;i<300&&__d.mode==="kneel";i++){__d.step(1,1/30);__d.finish()}for(let i=0;i<900&&__d.mode!=="end";i++)__d.step(1,1/30)');s('won '+J('__d.mode'))
    J('__d.walk()')
    for i in range(400):
      m,left=J('__d.step(15,1/30);[__d.mode,__d.world.cur.len-__d.world.u]')
      if i%6==0 or m!='walk':s(f'{m} {left:.0f}m')
      if m!='walk':break
    J('__d.step(60,1/30)');s('intro '+J('__d.world.cur.zone.name'))
  bad=J('[__d.hero,__d.boss].flatMap(f=>f.l).filter(b=>!isFinite(b.quaternion.x)).length')
  o=Image.new('RGB',(390*8,800*((len(N)+7)//8)))
  for i in range(len(N)):o.paste(Image.open(f'w{i}.png').convert('RGB'),(i%8*390,i//8*800))
  o.resize((o.width//3,o.height//3)).save('walk.png');print(len(N),'shots, bad bones',bad,N)
run(f)
