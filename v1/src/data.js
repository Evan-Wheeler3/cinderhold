// ---- everything you can own. ids are what saves point at: never rename.
export const SETS={
 vow:{n:'Oathsworn',f:'knight',P:'Knight',helm:['knight','Knight_Helmet'],t:0,metal:'#c9d2d6',b2:'+12% armor',b4:'Blocking costs 40% less shield'},
 wild:{n:'Bearhide',f:'barbarian',P:'Barbarian',helm:['barbarian','Barbarian_Hat'],t:1,metal:'#b9a58e',b2:'+10% damage',b4:'Heal 3% of damage dealt'},
 shade:{n:'Greenshade',f:'rogue',P:'Rogue',helm:['ranger','Rogue_Head_Hooded'],t:2,metal:'#bfc7bd',b2:'+20% gold',b4:'Wider parry timing'},
 star:{n:'Starwarden',f:'mage',P:'Mage',helm:['mage','Mage_Hat'],t:3,metal:'#d8c9a0',b2:'+30% spell power',b4:'Spells charge 40% faster'},
 bone:{n:'Gravelord',f:'warrior',P:'Skeleton_Warrior',helm:['warrior','Skeleton_Warrior_Helmet'],t:4,metal:'#9c8f86',b2:'+12% critical chance',b4:'Broken enemies take 35% more'}};
export const CLASS={sword:{n:'Blade',d:'Balanced. Parries and blocks well.',cd:.3,dmg:1,br:1},heavy:{n:'Heavy',d:'Slow, brutal hits that break guards. Weak block.',cd:.46,dmg:1.62,br:1.7},dual:{n:'Dual',d:'Very fast combos and longer dodges. Cannot block.',cd:.2,dmg:.74,br:.8}};
const W=(id,n,c,t,v,el)=>({id,n,c,t,v,el,slot:'weapon'});
export const ITEMS=[
 W('w1',"Squire's Edge",'sword',0,{len:1.1,w:.15}),
 W('w2','Woodfall','heavy',0,{kind:'axe',len:1.35,w:.36,hilt:.4,trim:'#6f6a64'}),
 W('w3','Magpie Twins','dual',1,{len:.82,w:.15,shape:'leaf',trim:'#8d9aa0',guard:.16}),
 W('w4','Harbor Moon','sword',1,{len:1.12,w:.17,shape:'curved',trim:'#c08a3c'}),
 W('w5','Gatebreaker','heavy',2,{len:1.75,w:.27,hilt:.5,trim:'#a8562e',guard:.36}),
 W('w6','Cinder Tongue','sword',2,{len:1.2,w:.17,shape:'jag',steel:'#8a7c76',glow:'#ff5a1c'},'fire'),
 W('w7','Frostbite Pair','dual',3,{len:.9,w:.17,shape:'jag',steel:'#b5d3da',trim:'#54707a',glow:'#4fd0ff',guard:.15},'frost'),
 W('w8','Butcher of Hollowmere','heavy',3,{len:1.55,w:.36,shape:'cleaver',hilt:.45,steel:'#8f8c86',trim:'#5f2a20',guard:.2}),
 W('w9','Vesper','sword',4,{len:1.28,w:.19,shape:'leaf',steel:'#dfe3dc',trim:'#d8b25a',glow:'#ffe2a0'},'light'),
 W('w10','Worldsplitter','heavy',5,{kind:'axe',len:1.6,w:.5,dbl:1,hilt:.5,steel:'#6f7478',trim:'#c9a04c',glow:'#ff3a1c'},'fire'),
 W('w11','Mourning Wings','dual',5,{len:1,w:.2,shape:'curved',steel:'#4d5458',trim:'#b8413a',glow:'#ff4f6a',guard:.17},'drain'),
 W('w12','Last Daylight','sword',6,{len:1.42,w:.22,steel:'#f3ead2',trim:'#e0b34e',glow:'#fff0b0',guard:.34},'light'),
 {id:'s1',n:'Round Guard',slot:'shield',t:0,m:['knight','Round_Shield']},{id:'s2',n:'Bear Boss',slot:'shield',t:1,m:['barbarian','Barbarian_Round_Shield']},{id:'s3',n:'Tower Wall',slot:'shield',t:2,m:['knight','Rectangle_Shield']},{id:'s4',n:'Crest of Vale',slot:'shield',t:3,m:['knight','Badge_Shield'],metal:'#d9b45c'},{id:'s5',n:'Thornface',slot:'shield',t:5,m:['knight','Spike_Shield'],metal:'#8e979c'},
 {id:'r1',n:'Ring of Mending',slot:'ring',t:0,sp:'heal',col:'#7fe08a'},{id:'r2',n:'Ring of Cinders',slot:'ring',t:1,sp:'fire',col:'#ff7a3c'},{id:'r3',n:'Ring of Winter',slot:'ring',t:3,sp:'frost',col:'#6fd8ff'},{id:'r4',n:'Ring of the Red Tide',slot:'ring',t:5,sp:'drain',col:'#ff4f6a'},
];
const PN={helm:'Helm',body:'Cuirass',arms:'Gauntlets',legs:'Greaves'};
for(const [s,d] of Object.entries(SETS))for(const p in PN)ITEMS.push({id:p+'_'+s,n:d.n+' '+PN[p],slot:p,t:d.t,set:s});
export const BY=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
export const ELEM={fire:['Fire','Burns for 25% extra over 2 seconds'],frost:['Frost','Enemy wind-ups are 12% slower'],light:['Light','+10% critical chance'],drain:['Drain','Heal 4% of damage dealt']};
export const SPELL={heal:'Restores a third of your health',fire:'A burst of flame for heavy damage',frost:'Freezes the enemy open for 3 seconds',drain:'Tears out health and gives it to you'};
export const base=i=>i.slot==='weapon'?9*Math.pow(1.52,i.t):i.slot==='shield'?26*Math.pow(1.42,i.t):i.slot==='ring'?1+i.t*.3:({helm:5,body:11,arms:4,legs:6}[i.slot])*Math.pow(1.55,i.t);
export const val=(i,l=0)=>base(i)*(1+.11*l);
export const price=i=>i.t===0&&!['w2','r1'].includes(i.id)?0:Math.round(({weapon:150,shield:110,ring:170,helm:70,body:130,arms:55,legs:75}[i.slot])*Math.pow(2.25,i.t)/5)*5;
export const upCost=(i,l)=>Math.round((28+({weapon:150,shield:90,ring:130,helm:60,body:110,arms:50,legs:60}[i.slot])*.22)*Math.pow(2.05,i.t)*Math.pow(1.34,l)/5)*5;
export const MAXL=999;
export const masterXP=i=>Math.round(90*Math.pow(1.75,i.t));
export const DYES=[['Undyed',null],['Ember','#a52a1c'],['Deep sea','#1b5a6b'],['Moss','#4c6b2c'],['Ash','#3a3a3c'],['Bone','#cfc3a4'],['Plum','#5b2a52'],['Saffron','#c58a1c']];
export const METALS=[['Steel','#c9d2d6',0],['Iron','#7d848a',0],['Copper','#c9784a',150],['Blackened','#3b3d42',400],['Gold','#e3b04b',1200],['Rose','#e0a090',2500],['Bloodsteel','#a0302a',5000],['Aurora','#7fe0c8',12000]];
export const FACES=[['knight','Knight_Head','Alder'],['rogue','Rogue_Head','Wren'],['mage','Mage_Head','Corvin'],['barbarian','Barbarian_Head','Bram'],['warrior','Skeleton_Warrior_Head','Hollow']];
export const CAPES=[['None',null],['Oath','knight','Knight_Cape'],['Hide','barbarian','Barbarian_Cape'],['Star','mage','Mage_Cape'],['Shade','rogue','Rogue_Cape']];
// swipe combos: U D L R
export const COMBOS=[{s:'LRL',n:'Crosswind',m:1.6},{s:'RLR',n:'Riptide',m:1.6},{s:'UDU',n:'Hammerfall',m:1.9},{s:'LRD',n:'Guillotine',m:2.2},{s:'RLU',n:'Skybreaker',m:2.2},{s:'LRUD',n:'Requiem',m:3.2}];
const A=(c,o={})=>({c,...o});
export const FOES=[
 {n:'Hollow Squire',f:'minion',P:'Skeleton_Minion',ex:['Cloak'],w:{len:1,w:.14,steel:'#7f7a72',trim:'#5c5148'},sc:1.08,hp:.85,atk:['slice','back','chop'],cb:[1,2]},
 {n:'Barrow Guard',f:'warrior',P:'Skeleton_Warrior',hat:'Skeleton_Warrior_Helmet',ex:['Cloak'],w:{kind:'axe',len:1.15,w:.34,hilt:.35,steel:'#8a8880',trim:'#5c5148'},sh:1,sc:1.16,hp:1.1,atk:['slice','chop','back','rise','jump'],cb:[2,3]},
 {n:'Grave Duelist',f:'srogue',P:'Skeleton_Rogue',hat:'Skeleton_Rogue_Hood',cape:'Skeleton_Rogue_Cape',w:{len:1.15,w:.16,shape:'curved',steel:'#9a9c98',trim:'#7a2c28'},dual:1,sc:1.12,hp:.9,fast:.86,atk:['slice','back','stab','rise','dchop'],cb:[2,4]},
 {n:'Fallen Oathsworn',f:'knight',P:'Knight',hat:'Knight_Helmet',cape:'Knight_Cape',dark:.35,metal:'#8a8f92',dye:'#57201a',w:{len:1.75,w:.27,hilt:.5,steel:'#8f9496',trim:'#70422c'},two:1,sc:1.18,hp:1.25,atk:['h2slice','h2back','h2stab','h2rise','spin','kick'],cb:[2,3]},
 {n:'Mountain Reaver',f:'barbarian',P:'Barbarian',hat:'Barbarian_Hat',cape:'Barbarian_Cape',dark:.3,metal:'#7d7469',dye:'#3b3f2a',w:{kind:'axe',len:1.6,w:.46,dbl:1,hilt:.5,steel:'#85827c',trim:'#6d4a30'},two:1,sc:1.28,hp:1.35,atk:['h2chop','h2slice','h2back','spin','kick','jump'],cb:[2,3]},
];
export const BOSSES=[
 {n:'Morrow, the Gatewarden',f:'warrior',P:'Skeleton_Warrior',hat:'Skeleton_Warrior_Helmet',ex:['Cloak'],metal:'#b0653a',glow:'#3a0d04',w:{len:1.95,w:.36,shape:'cleaver',hilt:.5,steel:'#6f6a66',trim:'#9c4a26',glow:'#ff5a1c'},two:1,sc:1.62,hp:2.3,atk:['h2slice','h2back','h2rise','spin','jump','h2stab'],cb:[2,4]},
 {n:'Saint Orrin the Unburied',f:'knight',P:'Knight',hat:'Knight_Helmet',cape:'Knight_Cape',metal:'#d8a848',dye:'#e6dcc0',glow:'#201400',w:{len:1.5,w:.24,shape:'leaf',steel:'#e6dcc0',trim:'#d8a848',glow:'#ffe2a0'},dual:1,sc:1.5,hp:2.4,fast:.88,atk:['slice','back','rise','stab','spin'],cb:[3,5]},
 {n:'Vael, Who Ate the Moon',f:'srogue',P:'Skeleton_Rogue',hat:'Skeleton_Rogue_Hood',cape:'Skeleton_Rogue_Cape',dye:'#123a48',metal:'#8fd0e0',glow:'#02202c',w:{kind:'axe',len:1.95,w:.62,hilt:.6,steel:'#a8c8d0',trim:'#33505a',glow:'#4fd0ff'},two:1,sc:1.58,hp:2.6,fast:.9,atk:['h2slice','h2back','h2rise','spin','h2stab','kick'],cb:[3,5]}];
export const ATK={back:A('~1H_Melee_Attack_Slice_Horizontal'),rise:A('~1H_Melee_Attack_Chop'),h2back:A('~2H_Melee_Attack_Slice',{m:1.15}),h2rise:A('~2H_Melee_Attack_Chop',{m:1.2}),slice:A('1H_Melee_Attack_Slice_Horizontal'),diag:A('1H_Melee_Attack_Slice_Diagonal'),chop:A('1H_Melee_Attack_Chop'),jump:A('1H_Melee_Attack_Jump_Chop',{red:1,m:1.5}),stab:A('1H_Melee_Attack_Stab',{dir:'U'}),dchop:A('Dualwield_Melee_Attack_Chop'),
 h2slice:A('2H_Melee_Attack_Slice',{m:1.15}),h2chop:A('2H_Melee_Attack_Chop',{m:1.3}),h2stab:A('2H_Melee_Attack_Stab',{dir:'U',m:1.1}),spin:A('2H_Melee_Attack_Spin',{red:1,m:1.5}),kick:A('Unarmed_Melee_Attack_Kick',{red:1,m:.7,foot:1})};
// growth per gate
export const foeHP=d=>58*Math.pow(1.17,d-1),foeDmg=d=>15*Math.pow(1.125,d-1),foeGold=d=>26*Math.pow(1.17,d-1),foeXP=d=>24*Math.pow(1.13,d-1),needXP=l=>Math.round(55*Math.pow(1.23,l-1));
