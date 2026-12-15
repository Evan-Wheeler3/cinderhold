import bpy,numpy as np,math
d=np.load('face2.npz');P,A,T=d['P'],d['A'],d['T'];bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
me=bpy.data.meshes.new('h');me.from_pydata([(x,-z,y) for x,y,z in P],[],T.tolist());uv=me.uv_layers.new();[setattr(uv.data[l.index],'uv',(A[l.vertex_index][0]*.5,1-A[l.vertex_index][1])) for l in me.loops];me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=bpy.data.objects.new('h',me);s.collection.objects.link(o)
m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];i=n.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load('facetex.png');n.links.new(i.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.5
u=n.nodes.new('ShaderNodeUVMap');a=n.nodes.new('ShaderNodeVectorMath');a.inputs[1].default_value=(.5,0,0);j=n.nodes.new('ShaderNodeTexImage');j.image=i.image.copy();j.image.colorspace_settings.name='Non-Color';q=n.nodes.new('ShaderNodeNormalMap');n.links.new(u.outputs[0],a.inputs[0]);n.links.new(a.outputs[0],j.inputs[0]);n.links.new(j.outputs[0],q.inputs['Color']);n.links.new(q.outputs[0],b.inputs['Normal']);me.materials.append(m)
for loc,e,c in(((.5,-.5,2.3),9,(1,.85,.7)),((-.7,.3,2.0),12,(.7,.85,1)),((-.3,-.9,1.6),2,(1,1,1))):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=.25;l.color=c;k=bpy.data.objects.new('l',l);k.location=loc;s.collection.objects.link(k);import mathutils;k.rotation_euler=(mathutils.Vector((0,-.05,1.74))-k.location).to_track_quat('-Z','Y').to_euler()
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.06,.07,1)
c=bpy.data.cameras.new('c');c.lens=85;k=bpy.data.objects.new('c',c);s.collection.objects.link(k);s.camera=k;s.render.engine='CYCLES';s.cycles.samples=24;s.render.resolution_x=520;s.render.resolution_y=640
for q,ang in enumerate((0,.7)):
    k.location=(math.sin(ang)*.95,-math.cos(ang)*.95-.04,1.76);k.rotation_euler=(mathutils.Vector((0,-.05,1.735))-k.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=f'fp{q}.png';bpy.ops.render.render(write_still=True)
