from duel import run
from PIL import Image
def f(pg,shot):
  N=[];J=lambda c:pg.evaluate(c)
  def s(n):shot(f'q{len(N)}.png');N.append(n)
  J('__d.S.seen=1;__d.show(true);__d.start();__d.step(400);__d.G.t=99')
  def cut(d,pre,post):J('(()=>{%s;__d.openUp("reL",9);__d.step(40);__d.G.busy=0;__d.swipe("%s");let i=0;while(__d.G.land&&i++<40)__d.step(1);__d.step(%d)})()'%(pre,d,post))
  cut('L','__d.G.bhp=1480',34);s(0);J('__d.step(300)');cut('R','__d.G.bhp=755',150);s(1);cut('D','__d.G.bhp=1',150);J('__d.finish();(()=>{let i=0;while(!__d.K.nk.visible&&i++<200)__d.step(1);__d.step(9)})()');s(2);J('__d.step(130)');s(3)
  o=Image.new('RGB',(1688,780))
  for i in range(4):o.paste(Image.open(f'q{i}.png').convert('RGB'),(i%2*844,i//2*390))
  o.save('v7.png')
run(f,844,390)
