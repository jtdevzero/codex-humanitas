# Blender -b -t 2 -P mill.py
import bpy,math,json
from pathlib import Path
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
geo={}
pieces=[]
def part(kind,w,h,z,r,t,y,color,group,side):
 loc=(r*cos(t),r*sin(t),y)
 if kind=='hub':bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=w,depth=z)
 else:bpy.ops.mesh.primitive_cube_add(size=1)
 o=bpy.context.object
 if kind!='hub':
  o.dimensions=w,h,z
  bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.location=loc
 o.rotation_euler.z=t
 key=str((kind,w,h,z))
 if key not in geo:
  mod=o.modifiers.new('Edges','BEVEL');mod.width=min(w,h,z)*.11;mod.segments=2
  bpy.ops.object.modifier_apply(modifier='Edges')
  mesh=o.data;mesh.calc_loop_triangles()
  geo[key]=[[round(c,5) for v in mesh.vertices for c in v.co],[j for tri in mesh.loop_triangles for j in tri.vertices]]
 else:o.data=bpy.data.objects[geo[key][2]].data
 if len(geo[key])==2:geo[key].append(o.name)
 mat=bpy.data.materials.get(color) or bpy.data.materials.new(color)
 mat.diffuse_color=tuple((x/255)**2.2 for x in bytes.fromhex(color))+(1,)
 if not o.data.materials:o.data.materials.append(mat)
 o.material_slots[0].link='OBJECT';o.material_slots[0].material=mat
 pieces.append([list(geo).index(key),color,group,side,*[round(x,5) for x in (*loc,t)]])
for s in [-1,1]:
 for i in range(24):
  a=i*pi/12
  part('rim',.24,.503,.155,1.84,a,.48*s,['99552c','b26c35','9f5d31'][i%3],1,s)
  part('hub',.038,.04,.055,1.84,a,.575*s,'3c3933',1,s)
  if i%2==0:part('spoke',1.68,.125,.145,1,a,.348*s,'bc7943',1,s)
 for radius,depth,offset,col in [(.42,.24,.445,'87502e'),(.37,.05,.58,'414744'),(.295,.06,.625,'ca944b')]:
  part('hub',radius,.1,depth,0,0,s*offset,col,2,s)
for i in range(24):
 a=(i+.5)*pi/12
 part('paddle',.48,.065,.82,1.91,a,0,['b0713b','c38c54','c99254','a96b3a'][i%4],0,0)
part('hub',.19,.2,3,0,0,0,'654026',2,0)
for s in [-1,1]:part('hub',.2,.1,.18,0,0,1.45*s,'485257',2,0)
Path('wheel.json').write_text(json.dumps([[v[:2] for v in geo.values()],pieces],separators=(',',':')))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/Humanitas.blend')
