import numpy as np,json,struct
from math import *
base='webgl-proto/models/hydre-creature-'
with open(base+'proto.glb','rb') as f:
 f.seek(12)
 def chunk():
  n,k=struct.unpack('<II',f.read(8))
  return f.read(n)
 j=json.loads(chunk());data=bytearray(chunk())
def acc(x,typ,short=False):
 a=np.asarray(x,dtype='<u2' if short else '<f4')
 b=a.tobytes()
 j['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=len(b)))
 data.extend(b)
 d=dict(bufferView=len(j['bufferViews'])-1,componentType=5123 if short else 5126,count=len(a),type=typ)
 if typ=='SCALAR':d.update(min=[float(a.min())],max=[float(a.max())])
 j['accessors'].append(d)
 return len(j['accessors'])-1
N=j['nodes'];offset=np.array(N[13]['translation'])
N[13]=dict(name='Hydre',children=[14])
N.append(dict(name='Corps',translation=offset.tolist(),children=[]))
j['scenes'][0]['nodes']=[13,0,4,8,12]
joints=[14];bind=[np.eye(4)]
def joint(parent,pos,prev,name):
 n=len(N);N[parent]['children'].append(n)
 N.append(dict(name=name,translation=(pos-prev).tolist(),children=[]))
 joints.append(n);m=np.eye(4);m[:3,3]=-pos;bind.append(m.T.flatten())
 return n
bind[0]=bind[0].flatten()
def skin(i,path=None,start=0):
 N[i]['skin']=0
 for p in j['meshes'][N[i]['mesh']]['primitives']:
  at=p['attributes'];a=j['accessors'][at['POSITION']]
  x=np.frombuffer(data,dtype='<f4',count=a['count']*3,offset=j['bufferViews'][a['bufferView']]['byteOffset']).reshape(-1,3).copy()
  ids=np.zeros((len(x),4),int);w=np.zeros_like(ids,float);w[:,0]=1
  if path:
   # closest point constrained to this neck, smooth cubic B-spline
   curve=np.array([path(t) for t in np.linspace(0,1,401)])
   t=np.concatenate([((v[:,None]-curve)**2).sum(2).argmin(1) for v in np.array_split(x,40)])/400
   u=t*6-.5;k=np.floor(u).astype(int);r=u-k
   q=k[:,None]+np.arange(-1,3)
   ids=np.where(q<0,0,start+q.clip(0,5))
   w=np.stack([(1-r)**3,4-6*r*r+3*r**3,1+3*r+3*r*r-3*r**3,r**3],1)/6
   for h in range(3,0,-1):
    same=ids[:,h]==ids[:,h-1]
    w[same,h-1]+=w[same,h];w[same,h]=0
   w[w<.001]=0;w/=w.sum(1)[:,None]
  ids[w==0]=0
  at.update(JOINTS_0=acc(ids,'VEC4',True),WEIGHTS_0=acc(w,'VEC4'))
skin(12)
chains=[]
for i,s,label in [(0,0,'C'),(4,-1,'L'),(8,1,'R')]:
 a=abs(s);end=np.array([s*1.68,4-.76*a-.14*s,.39+.42*a+.41*s])
 def path(t):
  u=1-t
  return u**3*np.array([s*.62,1.47,-.22])+3*u*u*t*np.array([s*1.14,2.65,-.61])+3*u*t*t*np.array([s*1.89,end[1]+.06,-.48+.38*a+.28*s])+t**3*end
 skin(i,path,len(joints))
 parent=14;prev=np.zeros(3);chain=[]
 for h in range(6):
  pos=path(h/6);parent=joint(parent,pos,prev,f'Vertebre_{label}_{h+1}');prev=pos;chain.append(parent)
 head=joint(parent,end,prev,'Cranium_'+label);N[head]['children']=[i+3]
 N[i+3]['translation']=(N[i+3]['translation']-end).tolist()
 # articulated rigid jaw, mesh attached at origin
 jaw=N[i+1];mesh=jaw.pop('mesh');jaw['children']=[len(N)]
 N.append(dict(name='Mandibule_'+label,mesh=mesh))
 N[i+2].pop('children')
 N[head]['children'].append(i+1)
 c=cos(.15*s);r=sin(.15*s);R=np.array([[c,0,r],[0,1,0],[-r,0,c]])
 pos=np.array(N[i+3]['translation'])+.61*R@(np.array(N[i+2]['translation'])+jaw['translation'])
 jaw.update(translation=pos.tolist(),rotation=N[i+3]['rotation'])
 N[-1]['scale']=[.61]*3
 joints.append(i+1);m=np.eye(4);m[:3,:3]=R.T;m[:3,3]=-R.T@(end+pos);bind.append(m.T.flatten())
 chains.append((chain,head,i+1,s))
j['skins']=[dict(name='HydreRig',skeleton=14,joints=joints,inverseBindMatrices=acc(bind,'MAT4'))]
def quat(x=0,y=0,z=0):
 x,y,z=map(lambda v:radians(v)/2,(x,y,z))
 return [sin(x)*cos(y)*cos(z)-cos(x)*sin(y)*sin(z),cos(x)*sin(y)*cos(z)+sin(x)*cos(y)*sin(z),cos(x)*cos(y)*sin(z)-sin(x)*sin(y)*cos(z),cos(x)*cos(y)*cos(z)+sin(x)*sin(y)*sin(z)]
def env(t,*points):
 for (a,x),(b,y) in zip(points,points[1:]):
  if t<=b:return x+(y-x)*(.5-.5*cos(pi*(t-a)/(b-a)))
 return points[-1][1]
j['animations']=[]
for name,duration in [('idle',3),('rear',1),('bite',1.2),('spit',.8),('breath',1.5),('roar',1.3)]:
 times=np.linspace(0,duration,round(duration*40)+1);tracks={}
 def key(n,v,p='rotation'):tracks.setdefault((n,p),[]).append(v)
 for t in times:
  phase=2*pi*t/duration
  def motion(clip,*points):
   return env(t,(0,0),*points) if name==clip else 0
  rear=motion('rear',(.14,-.12),(.78,1.04),(.9,1))
  bite=motion('bite',(.32,-.46),(.61,1),(.72,.97),(1.2,0))
  spit=motion('spit',(.26,-.59),(.4,1),(.48,.82),(.8,0))
  roar=motion('roar',(.17,-.16),(.44,1),(.96,1),(1.3,0))
  idle=name=='idle'
  pulse=(1-cos(phase))*.5
  air=pulse if idle else 0
  fire=(1+.06*sin(phase*3)) if name=='breath' else 0
  rise=.09*air+.23*rear-.09*bite+.11*roar-.07*fire
  width=.019*air+.076*rear+.036*roar+.048*fire
  height=.022*air+.08*rear+.025*roar-.035*fire
  key(14,offset+[0,rise-1.14*height,.17*bite+.08*spit-.09*fire],'translation')
  key(14,[1+width,1+height,1+width],'scale')
  for chain,head,jaw,s in chains:
   p=phase+s*2.1
   shake=roar*sin(53*t+s)
   thrust=bite*(16 if not s else 2)+spit*(7 if not s else -.8)
   for h,n in enumerate(chain):
    gain=[0,.42,1,1,.75,.34][h]
    x=gain*((1.5*sin(p-h*.42) if idle else 0)+thrust-rear*(5 if s else 3.6)-roar*3+.4*shake+fire*(4 if not s else -1))
    if not s and h==1:x+=bite*6
    z=gain*((1.85*cos(p-h*.38) if idle else 0)+s*(rear*1.6-roar*2-bite*1.4-fire*2)+.32*fire*sin(p-h*.6))
    key(n,quat(x,0,z))
   pitch=(3*sin(p+1) if idle else 0)-rear*7-roar*21+shake*1.8
   if not s:pitch-=bite*29+spit*24+fire*17
   key(head,quat(pitch,3*sin(p) if idle else shake+fire*sin(p)*1.6,0))
   gape=5+(2*sin(p) if idle else 0)+15*rear+44*max(0,roar)+2*shake
   if not s:
    gape+=motion('bite',(.24,2),(.51,48),(.6,48),(.675,-5),(.79,-5),(1.2,0))
    gape+=motion('spit',(.21,0),(.35,34),(.44,34),(.58,-3),(.8,0))+46*fire
   key(jaw,quat(gape,degrees(.15*s)))
 sam=[];ch=[];clock=acc(times,'SCALAR')
 for (n,p),values in tracks.items():
  ch.append(dict(sampler=len(sam),target=dict(node=n,path=p)))
  sam.append(dict(input=clock,output=acc(values,'VEC4' if p=='rotation' else 'VEC3')))
 j['animations'].append(dict(name=name,samplers=sam,channels=ch))
j['buffers'][0]['byteLength']=len(data)
b=json.dumps(j,separators=(',',':')).encode();b+=b' '*(-len(b)%4)
with open(base+'rig.glb','wb') as f:
 f.write(struct.pack('<4sIIII',b'glTF',2,28+len(b)+len(data),len(b),0x4e4f534a)+b+struct.pack('<II',len(data),0x004e4942)+data)
