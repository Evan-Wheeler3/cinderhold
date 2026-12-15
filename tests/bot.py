import sys
from duel import run
JS='''([sk,MASH])=>{let ps='';const cnt={};const d=__d;d.S.seen=1;d.start();d.begin();let n=0,key=null,ok=false,w=0,br=0,ro=0,bad=0;const lg={};while(!['end'].includes(d.mode)&&n<60*60*7){n++;const G=d.G;if(d.mode==='kneel')d.finish();if(d.mode==='fight'){if(G.st==='wind'){const t=d.boss.toHit();if(key!==G.wt+G.parry*9+G.took*99){key=G.wt+G.parry*9+G.took*99;ok=Math.random()<sk;w=.06+Math.random()*.30}if(ok&&t<w&&t>.03){if(G.red){t<.2&&d.dodge(Math.random()<.5?1:-1)}else if(!G.par)d.swipe(d.NEED[G.at])}}else if(G.st==='open'||G.st==='broken'||MASH){if(G.busy<.1&&Math.random()<.35)d.swipe('LRUD'[Math.random()*4|0])}if(G.st!==ps){cnt[G.st]=(cnt[G.st]||0)+1;ps=G.st}if(G.mg>=1&&G.st==='idle')d.cast();lg[G.st]=(lg[G.st]||0)+1/60}for(const f of[d.hero,d.boss])for(const b of f.l)if(!isFinite(b.quaternion.x))bad++;d.step(1);if(n%200===0)document.querySelector('#nums').innerHTML=''}
return [document.querySelector('#end h2').textContent,'sec',Math.round(d.G.time),'boss%',Math.round(d.G.bhp/22),'hp',Math.round(d.G.hp),'parry',d.G.parry,'hits',d.G.hits,'took',d.G.took,'bad',bad,JSON.stringify(cnt),JSON.stringify(Object.fromEntries(Object.entries(lg).map(([a,b])=>[a,Math.round(b)])))].join(' ')}'''
def f(pg,shot):
  for s in([.75,0],[.9,0],[.9,1]):print(s,pg.evaluate(JS,s),flush=True)
run(f,390,800,1)
