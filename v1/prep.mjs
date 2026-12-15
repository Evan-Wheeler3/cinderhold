import {NodeIO} from '@gltf-transform/core';import {prune,dedup,resample} from '@gltf-transform/functions';
import fs from 'fs';
const A='../vendor/KayKit-Character-Pack-Adventures-1.0/addons/kaykit_character_pack_adventures/Characters/gltf/',S='../vendor/KayKit-Character-Pack-Skeletons-1.0/addons/kaykit_character_pack_skeletons/Characters/gltf/';
const keep=['1H_Melee_Attack_Chop','1H_Melee_Attack_Jump_Chop','1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Slice_Horizontal','1H_Melee_Attack_Stab','2H_Melee_Attack_Chop','2H_Melee_Attack_Slice','2H_Melee_Attack_Spin','2H_Melee_Attack_Stab','2H_Melee_Idle','Block','Block_Hit','Blocking','Cheer','Death_A','Death_B','Dodge_Left','Dodge_Right','Dualwield_Melee_Attack_Chop','Dualwield_Melee_Attack_Slice','Hit_A','Hit_B','Idle','Idle_Combat','Running_A','Walking_A','Spellcast_Shoot','Spellcast_Raise','Taunt','Unarmed_Melee_Attack_Kick'];
const io=new NodeIO();
for(const [n,p] of [['knight',A+'Knight'],['barbarian',A+'Barbarian'],['mage',A+'Mage'],['rogue',A+'Rogue'],['ranger',A+'Rogue_Hooded'],['warrior',S+'Skeleton_Warrior'],['srogue',S+'Skeleton_Rogue'],['smage',S+'Skeleton_Mage'],['minion',S+'Skeleton_Minion'],['anims',S+'Skeleton_Warrior']]){
 const d=await io.read(p+'.glb');const r=d.getRoot();
 for(const a of r.listAnimations()) if(n!=='anims'||!keep.includes(a.getName())) {a.listChannels().forEach(c=>c.dispose());a.listSamplers().forEach(c=>c.dispose());a.dispose()}
 if(n==='anims'){r.listNodes().forEach(x=>{if(x.getMesh()){x.setMesh(null);x.setSkin(null)}});
  r.listAnimations().forEach(a=>a.listChannels().forEach(c=>{const t=c.getTargetNode()?.getName()||'';if(/IK|control/i.test(t))c.dispose()}));}
 await d.transform(resample({tolerance:5e-4}),prune({keepLeaves:true}),dedup());
 await io.write('pub/m/'+n+'.glb',d);
 if(n==='knight'||n==='barbarian')for(const x of r.listNodes()){const m=x.getMesh();if(m&&/Sword|Axe|Shield|Helmet|Hat|Cape/.test(x.getName())){const q=m.listPrimitives()[0].getAttribute('POSITION');console.log(x.getName(),q.getMin([]).map(v=>v.toFixed(2)),q.getMax([]).map(v=>v.toFixed(2)),'r',x.getRotation().map(v=>v.toFixed(2)))}}
}
