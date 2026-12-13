"""Blender 4.3: blender -b -t 6 -P src/shed.py. Illustrative timber store, no structural dimensions."""
import bpy as b,math,random,json,os
from mathutils import Vector
from pathlib import Path
out=Path('work').absolute();out.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=12;s.cycles.max_bounces=3;s.cycles.use_denoising=False
s.render.film_transparent=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Paper');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.82,.88,1,1)
random.seed(8)
parts=[];materials={}
def mat(color,axis):
 key=(color,axis)
 if key in materials:return materials[key]
 m=b.data.materials.new(color);m.use_nodes=True
 rgb=[(int(color[i:i+2],16)/255)**2.2 for i in [0,2,4]]
 n=m.node_tree.nodes;link=m.node_tree.links.new
 tex=n.new('ShaderNodeTexCoord');scale=n.new('ShaderNodeVectorMath');scale.operation='MULTIPLY'
 scale.inputs[1].default_value=[2 if i==axis else 14 for i in range(3)]
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=2.3
 ramp=n.new('ShaderNodeValToRGB')
 for e,x,v in zip(ramp.color_ramp.elements,[.26,.74],[.36,1.36]):e.position=x;e.color=(*[a*v for a in rgb],1)
 link(tex.outputs['Generated'],scale.inputs[0]);link(scale.outputs[0],noise.inputs[0]);link(noise.outputs[0],ramp.inputs[0]);link(ramp.outputs[0],n.get('Principled BSDF').inputs[0])
 materials[key]=m;return m
wood=['b3652c','cd803b','d69450','955322','ae642d']
def piece(g,x,y,z,l,w,h,col=None,angle=0,log=False):
 col=col or random.choice(wood)
 if log:b.ops.mesh.primitive_cylinder_add(vertices=10,radius=l/2,depth=w,rotation=(math.pi/2,0,0))
 else:b.ops.mesh.primitive_cube_add(size=1)
 o=b.context.object;o.location=(x,y,z)
 if not log:
  o.dimensions=(l,w,h);b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler.x=angle
 o.data.materials.append(mat(col,2 if log else [l,w,h].index(max(l,w,h))))
 if log:
  o.data.materials.append(mat(random.choice(['d59b5f','f1c688','bb864a']),2))
  for p in o.data.polygons:
   if abs(p.normal.z)>.9:p.material_index=1
 mod=o.modifiers.new('Edges','BEVEL');mod.width=.009;mod.segments=2
 parts.append((g,o,o.location.copy(),[g,x,y,z,l,w,h,col,angle,log]))
for y in [-.74,.74]:
 for x in [-2,0,2]:piece(0,x,y,.16,.37,.38,.32,'8d887d')
 piece(0,0,y,.42,4.32,.19,.2)
for i in range(17):piece(0,(i-8)*.25,0,.565,.224,1.76,.09)
for x in [-2,.87,2]:
 for y in [-.74,.74]:
  h=2.04-.24*y;piece(1,x,y,.61+h/2,.16,.16,h)
for i in range(9):
 z=.76+i*.196
 piece(2,0,.854,z,4.19,.065,.132)
 for x in [-2.112,2.112,.87]:piece(2,x,0,z,.06,1.53,.132)
for y in [-.74,.74]:piece(3,0,y,2.74-.24*y,4.32,.19,.18)
for i in range(8):piece(3,-2.1+i*.6,0,2.92,.1,2.23,.155,angle=-math.atan(.24))
for i in range(22):
 x=(i-10.5)*.216
 piece(4,x,0,3.045,.215,2.39,.085,random.choice(['41413a','4c4843','514e48']),-math.atan(.24))
 piece(4,x-.104,0,3.098,.023,2.39,.036,'34332d',-math.atan(.24))
for y in [-1.14,1.14]:piece(4,0,y,2.998-.24*y,4.8,.072,.16,'875023')
for j in range(8):
 for i in range(13-j%2):
  r=random.uniform(.165,.198)
  piece(5,-1.80+i*.204+.102*(j%2),random.uniform(-.08,.04),.713+j*.185,r,1.19,r,random.choice(['604028','523520','75432a']),log=True)
for j in range(5):
 for i in range(5-j%2):piece(5,1.07+i*.184+.092*(j%2),0,.704+j*.17,.167,1.21,.167,'61452a',log=True)
Path('src/shed.json').write_text(json.dumps([p[-1] for p in parts],separators=(',',':')))
b.ops.object.light_add(type='AREA',location=(-3,-5,7));light=b.context.object;light.data.energy=930;light.data.shape='DISK';light.data.size=5
b.ops.object.light_add(type='AREA',location=(4,2,6));b.context.object.data.energy=530;b.context.object.data.size=4
b.ops.object.camera_add();cam=b.context.object;s.camera=cam;cam.data.type='ORTHO'
def render(name,stage=5,explode=False,loc=(5,-10,5),size=980):
 for g,o,pos,_ in parts:
  o.hide_render=g>stage;o.location=pos+Vector((0,0,[0,.36,.83,1.7,2.53,0][g] if explode else 0))
 target=Vector((0,0,3 if explode else 1.65))
 cam.location=target+Vector(loc);cam.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
 cam.data.ortho_scale=7.4 if explode else 5.85
 s.render.resolution_x=size;s.render.resolution_y=int(size*(1 if explode else .84));s.render.resolution_percentage=100
 s.render.filepath=str(out/(name+'.png'));b.ops.render.render(write_still=True)
render('complete',size=1220)
render('exploded',4,True,size=1320)
for i in range(5):render('step'+str(i),i,size=570)
for name,loc in [('front',(0,-10,0)),('side',(10,0,0)),('top',(0,0,10))]:render(name,loc=loc,size=640)
