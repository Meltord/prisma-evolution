import bpy as b,os,sys
from mathutils import Vector
from math import *
b.ops.wm.read_factory_settings(use_empty=True)
b.ops.import_scene.gltf(filepath=os.path.abspath('webgl-proto/models/hydre-creature-rig.glb'))
s=b.context.scene
for o in s.objects:
 if o.animation_data: print(o.name,[(tr.name,tr.mute) for tr in o.animation_data.nla_tracks],o.animation_data.action)
 if o.type=='ARMATURE':print(list(o.data.bones.keys()))
s.world=b.data.worlds.new('Night');s.world.color=(.013,.021,.032)
s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.009,.016,.024,1)
s.render.engine='CYCLES';s.cycles.samples=3 if 'quick' in sys.argv else 16;s.cycles.use_denoising=True
s.render.resolution_percentage=100;s.render.resolution_x=s.render.resolution_y=480 if 'quick' in sys.argv else 1400
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for p,c,e,w in [((-4,-5,6),(1,.81,.56),820,4),((5,-4,2),(.56,.78,1),590,4),((2,4,5),(.57,1,.69),1050,3),((-5,3,1),(.4,.6,1),530,3)]:
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;aim(o);o.data.energy=e;o.data.color=c;o.data.size=w
b.ops.object.camera_add();o=s.camera=b.context.object;o.data.type='ORTHO';o.data.ortho_scale=6.14
s.render.fps=24
s.render.resolution_x=s.render.resolution_y=1100
s.cycles.samples=10
for name,t,a,h in [('idle',1.25,4,.06),('rear',1,4,.06),('bite',.58,-46,.18),('spit',.4,32,.08),('breath',.75,-19,.04),('roar',.8,12,.12)]:
 for obj in s.objects:
  ad=obj.animation_data
  if ad and ad.nla_tracks:
   strip=ad.nla_tracks[name].strips[0]
   ad.action=strip.action;ad.action_slot=strip.action_slot
   print(name,strip.frame_start,strip.frame_end,flush=True)
 s.frame_set(round(strip.frame_start+t*24))
 o.data.ortho_scale=7.3 if name=="rear" else 6.8
 o.location=(10*sin(radians(a)),-10*cos(radians(a)),10*h);aim(o)
 s.render.filepath=os.path.abspath('renders/hydre-rig-'+name+'.png')
 b.ops.render.render(write_still=True)
