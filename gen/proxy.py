from core import *
import bpy
us=[int(i) for i in bi];rm={v:i for i,v in enumerate(us)};me=bpy.data.meshes.new('b');me.from_pydata([tuple(V[i]) for i in us],[],[[rm[i] for i in f] for f in bf]);me.update();o=bpy.data.objects.new('b',me);bpy.context.scene.collection.objects.link(o);m=o.modifiers.new('d','DECIMATE');m.ratio=.16;e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
vs=np.array([list(v.co+v.normal*.022) for v in e.vertices]);G=Geo();G.add(vs,[list(p.vertices) for p in e.polygons],0,skinw(vs));print(finish(G,'pub/d/proxy.json',False,dict(name='proxy',c=['#000']),rays=2))
