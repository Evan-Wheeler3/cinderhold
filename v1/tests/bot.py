import sys,json
from play import run
JS='''(skill)=>{const g=__g;const out=[];let mins=0;
const spend=()=>{const S=g.S,D=g.D;while(S.pts){S.pts--;S.stats[['atk','hp','hp'][S.pts%3]]++}
 for(let n=0;n<200;n++){let best=null;for(const i of D.ITEMS){if(['ring'].includes(i.slot)&&!S.own[i.id]&&S.gold>D.price(i)&&!S.eq.ring){best={i,c:D.price(i),buy:1,r:9};break}
   const cur=S.eq[i.slot]&&D.BY[S.eq[i.slot]],cv=cur?D.val(cur,S.own[cur.id].l)*(cur.c?D.CLASS[cur.c].dmg:1):0;if(i.slot==='ring'||i.slot==='shield')continue;const w=i.slot==='weapon'?3:1;
   const o=S.own[i.id];if(!o){const v=D.val(i)*(i.c?D.CLASS[i.c].dmg/D.CLASS[i.c].cd*.3:1);const r=w*(v/cv-1)/D.price(i);if(v>cv*1.1&&D.price(i)<=S.gold&&(!best||r>best.r))best={i,c:D.price(i),buy:1,r}}
   else if(cur===i&&o.l<999){const c=D.upCost(i,o.l),r=w*(D.val(i,o.l+1)/cv-1)/c;if(c<=S.gold&&(!best||r>best.r))best={i,c,r}}}
  if(!best)break;S.gold-=best.c;if(best.buy){S.own[best.i.id]={l:0,x:0};S.eq[best.i.slot]=best.i.id}else S.own[best.i.id].l++}};
for(let r=window._r||0;r<(window._r||0)+1;r++){spend();g.refit();g.startRun();let t=0,decided=null,okp=false,hits=0,fs=0,fights=0;
 while(g.mode!=='end'&&t<30*60*20){const G=g.G;t++;
  if(g.mode==='fight'){fights++;const f=G.f;if(f.st==='wind'){if(decided!==f.act||f._n!==f.at){decided=f.act;f._n=f.at;okp=Math.random()<skill}
     if(okp&&f.t<.1&&f.t>.0){if(f.at.red)g.dodge(1);else if(!G.p.par)g.swipe(f.at.dir)}}else decided=null;
    if(['open','broken','frozen'].includes(f.st)&&G.p.act<=.06)g.swipe('LRUD'[Math.floor(Math.random()*4)]);
    if(G.sup>=1)g.sup();if(G.mg>=1)g.magic()}
  g.step(1,1/30);if(t%300===0)document.querySelector('#nums').innerHTML=''}
 mins+=t/1800;out.push([r+1,'gate',G0(g),'sec',Math.round(t/30),'gold',g.S.gold,'L',g.S.lvl,g.S.eq.weapon+'+'+g.S.own[g.S.eq.weapon].l,g.S.eq.body].join(' '))}
 function G0(g){return g.S.best+'/'+document.querySelector('#end h2').textContent.split(' ').pop()}
 return out.concat('minutes '+mins.toFixed(1))}'''
def f(pg,shot):
  pg.set_default_timeout(0)
  import time
  T=time.time()
  for r in range(10):
    print(pg.evaluate('(a)=>{window._r=a[1];return ('+JS+')(a[0])}',[float(sys.argv[1]),r]),round(time.time()-T),flush=True)
run(f)
