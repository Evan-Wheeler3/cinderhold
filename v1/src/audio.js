let C,M,nb,muted=false,dr;
const on=()=>C&&C.state==='running'&&!muted;
export const audio={start(){if(!C){try{C=new (window.AudioContext||window.webkitAudioContext)();const k=C.createDynamicsCompressor();M=C.createGain();M.gain.value=muted?0:.8;M.connect(k);k.connect(C.destination);nb=C.createBuffer(1,C.sampleRate,C.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;sfx.drone(dr||0)}catch(e){return}}if(C.state!=='running')C.resume().catch(()=>{})},mute(v){muted=v;if(M)M.gain.value=v?0:.8}};
function tone(f,t,v=.2,type='sine',to,dl=0){if(!on())return;const n=C.currentTime+dl,o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+.004);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g);g.connect(M);o.start(n);o.stop(n+t+.02)}
function noise(t,v,f,q=1,to,type='bandpass',dl=0){if(!on())return;const n=C.currentTime+dl,s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,n);if(to)b.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+t);s.connect(b);b.connect(g);g.connect(M);s.start(n,Math.random()*.5);s.stop(n+t+.02)}
const r=(a,b)=>a+Math.random()*(b-a);let nodes=[];
export const sfx={
 whoosh:(p=1)=>noise(.22,.35,700*p*r(.9,1.1),1.4,2400*p),
 clang(b){const k=r(.94,1.06);for(const[m,v]of[[1,.16],[2.76,.12],[5.4,.08],[8.9,.05]])tone(430*k*m*(b?1.22:1),b?1.1:.5,v,'triangle');noise(.07,.5,5200,.8)},
 block(){tone(150,.2,.4,'square',70);noise(.14,.5,900,.7)},
 slash(c){noise(.13,.6,3200,.8,900);tone(120,.16,.45,'sine',48);if(c){tone(70,.5,.6,'sine',32);noise(.4,.35,500,.6,120)}},
 hurt(){tone(170,.28,.5,'sawtooth',50);noise(.16,.5,420,.7)},
 brk(){tone(90,.8,.6,'sine',30);for(const f of[620,930,1410,2120])tone(f*r(.97,1.03),1.2,.09,'triangle');noise(.5,.4,1800,.5,200)},
 kill(){tone(80,1.1,.7,'sine',26);noise(.7,.5,700,.5,90)},
 die(){tone(110,1.8,.5,'sawtooth',30);noise(1.1,.3,400,.5,60)},
 coin(){[1320,1760,2217].forEach((f,i)=>tone(f*r(.99,1.01),.28,.11,'triangle',0,i*.055))},
 combo(){[392,587,784].forEach((f,i)=>tone(f,.5,.12,'triangle',0,i*.05))},
 magic(){tone(220,.8,.2,'sawtooth',880);noise(.8,.4,600,1,4200);tone(55,.9,.5,'sine',30)},
 forge(){sfx.clang(1);setTimeout(()=>sfx.clang(),170)},
 wind(red){if(red){tone(196,.35,.16,'sawtooth',150);tone(98,.45,.25,'square',70)}},
 tick(){tone(900,.05,.06,'triangle')},
 drone(i){dr=i;if(!C||!M)return;const n=C.currentTime;nodes.forEach(([o,g])=>{g.gain.setTargetAtTime(0,n,.6);o.stop(n+3)});nodes=[];const root=[73.4,65.4,55,69.3,49][i];for(const[m,v]of[[1,.07],[1.5,.04],[2,.03],[2.4,.018],[3,.012]]){const o=C.createOscillator(),g=C.createGain(),f=C.createBiquadFilter(),l=C.createOscillator(),lg=C.createGain();o.type='sawtooth';o.frequency.value=root*m*r(.997,1.003);f.type='lowpass';f.frequency.value=320;g.gain.setValueAtTime(0,n);g.gain.setTargetAtTime(v,n,1.5);l.frequency.value=r(.05,.16);lg.gain.value=v*.5;l.connect(lg);lg.connect(g.gain);o.connect(f);f.connect(g);g.connect(M);o.start();l.start();nodes.push([o,g],[l,lg])}}};
