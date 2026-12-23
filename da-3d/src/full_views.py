import bpy as b,os,sys
from mathutils import Vector
from math import *
b.ops.wm.read_factory_settings(use_empty=True)
b.ops.import_scene.gltf(filepath=os.path.abspath('webgl-proto/models/hydre-creature-proto.glb'))
s=b.context.scene
pts=[o.matrix_world@v.co for o in s.objects if o.type=='MESH' for v in o.data.vertices]
print('BOUNDS',[(min(x),max(x)) for x in zip(*pts)],flush=True)
if 'bounds' in sys.argv: sys.exit(0)
s.world=b.data.worlds.new('Night');s.world.color=(.013,.021,.032)
s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.009,.016,.024,1)
s.render.engine='CYCLES';s.cycles.samples=3 if 'quick' in sys.argv else 16;s.cycles.use_denoising=True
s.render.resolution_percentage=100;s.render.resolution_x=s.render.resolution_y=480 if 'quick' in sys.argv else 1400
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for p,c,e,w in [((0,-2,-5),(.68,.82,1),235,5),((-4,-5,6),(1,.81,.56),820,4),((5,-4,2),(.56,.78,1),590,4),((2,4,5),(.57,1,.69),1050,3),((-5,3,1),(.4,.6,1),530,3)]:
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;aim(o);o.data.energy=e;o.data.color=c;o.data.size=w
b.ops.object.camera_add();o=s.camera=b.context.object;o.data.type='ORTHO';o.data.ortho_scale=6.65
for name,a,h in [('face',0,.035),('3-4',38,-.16),('profil',-90,0),('dos',180,.25)]:
 o.data.ortho_scale=6.85 if name=='3-4' else 6.65
 o.location=(10*sin(radians(a)),-10*cos(radians(a)),10*h);aim(o)
 s.render.filepath=os.path.abspath(('' if 'quick' in sys.argv else 'renders/hydre-flottant-')+name+'.png')
 b.ops.render.render(write_still=True)
