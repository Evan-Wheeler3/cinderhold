from duel import run
from PIL import Image
def f(pg,shot):
  N=[];J=lambda c:pg.evaluate(c)
  def s(n):J('__d.drawTrail();0');shot(f'q{len(N)}.png');N.append(n)
  def cue(k):
    for _ in range(k):J('__d.drawTrail()');pg.wait_for_timeout(18)
  J('__d.S.seen=1;__d.show(true);__d.start();__d.step(400)')
  for n,t in(('L',.75),('L',.5),('L',.38),('R',.36),('D',.45),('U',.30)):
    J(f'__d.G.hp=100;__d.G.st="idle";__d.G.blk=0;__d.G.t=9;__d.G.poise=0;__d.step(70);__d.attackN("{n}");let i=0;while(__d.boss.toHit()>{t}&&i++<300)__d.step(1)');cue(16);s(f'{n} {t}')
  J('__d.swipe("D");let i=0;while(__d.G.st=="wind"&&i++<60)__d.step(1);__d.step(2)');cue(1);s('parry')
  J('__d.step(24)');s('reel')
  for n in 'LRDU':J(f'__d.openUp("reL",9);__d.G.bhp=2000;__d.step(45);__d.swipe("{n}");let i=0;while(__d.G.land&&i++<40)__d.step(1);__d.step(6)');s('hit '+n)
  for n in 'LRDU':J(f'__d.G.st="idle";__d.G.blk=0;__d.G.t=9;__d.boss.play("guard");__d.step(60);__d.swipe("{n}");let i=0;while(__d.G.land&&i++<40)__d.step(1);__d.step(3)');s('ward '+n)
  J('__d.G.st="idle";__d.G.t=9;__d.step(70);__d.attackN("slam");let i=0;while(__d.boss.toHit()>.3&&i++<300)__d.step(1)');cue(3);s('red')
  o=Image.new('RGB',(390*7,800*3))
  for i in range(len(N)):o.paste(Image.open(f'q{i}.png').convert('RGB'),(i%7*390,i//7*800))
  o.resize((1911,1680)).save('v.png');print(len(N),N)
run(f)
