import json,struct,io
import numpy as np
from math import *
from PIL import Image
root='webgl-proto/models/hydre-'
f=open(root+'head-proto.glb','rb')
f.seek(12)
def chunk():
 n,t=struct.unpack('<I4s',f.read(8))
 return f.read(n)
j=json.loads(chunk());data=bytearray(chunk())
def atlas(i):
 b=j['bufferViews'][j['images'][j['textures'][i]['source']]['bufferView']]
 return Image.open(io.BytesIO(data[b['byteOffset']:b['byteOffset']+b['byteLength']]))
V=lambda *p:np.array(p,float)
X,Y,Z=np.eye(3)
def unit(v):return v/np.linalg.norm(v)
cross=np.cross
rng=np.random.default_rng(42)
groups={}
import copy
heart=copy.deepcopy(j['materials'][2])
heart.update(name='Coeur',emissiveFactor=[.105,1,.28])
heart['pbrMetallicRoughness']['baseColorFactor']=[.18,.92,.35,1]
j['materials'].append(heart)
def grid(rows,tile,span=.96):
 a=np.array(rows);h,w,_=a.shape
 a=np.concatenate((a,a[:,:1]),1)
 u,v=np.meshgrid(np.linspace(0,1,w+1),np.linspace(0,1,h))
 uv=(np.stack((u,v),2)*span+rng.uniform(.012,.988-span,2)+[tile%4,tile//4])/4
 i=(np.arange(h-1)[:,None]*(w+1)+np.arange(w)).flatten()
 tri=(i[:,None]+[0,1,w+1,1,w+2,w+1]).reshape(-1,3)
 p=a.reshape(-1,3)
 b,c,d=p[tri].transpose(1,0,2)
 n=np.zeros_like(p)
 np.add.at(n,tri.flatten(),np.repeat(cross(c-b,d-b),3,0))
 n=n.reshape(a.shape);n[:,0]+=n[:,-1];n[:,-1]=n[:,0]
 n=n.reshape(-1,3);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-14)
 groups.setdefault(3 if tile==8 and kheart else 2 if tile in (7,8) else 0,[]).append((p,n,uv.reshape(-1,2),tri))
def ring(o,x,y,k):
 t=np.arange(k)*2*pi/k
 return o+np.outer(np.cos(t),x)+np.outer(np.sin(t),y)
def bulb(o,x,y,z,t,k=12):
 if cross(x,y)@z<0:x=-x
 grid([ring(o+z*sin(a),x*cos(a),y*cos(a),k) for a in np.linspace(-1.568,1.568,k//2+2)],t)
def tube(points,radii,t,k=10,ref=X):
 rows=[]
 for i,(p,r) in enumerate(zip(points,radii)):
  z=unit(points[min(i+1,len(points)-1)]-points[max(i-1,0)])
  if abs(ref@z)>.97:ref=Y if abs(Y@z)<.9 else Z
  y=unit(cross(z,ref));ref=cross(y,z)
  rows.append(ring(p,r*ref,r*y,k))
 grid(rows,t)
def thorn(p,d,b,r,t=3):
 tube([p+d*a+b*a*a for a in [0,.16,.37,.6,.81,1]],np.array([.92,1,.76,.5,.24,.009])*r,t)
def plate(o,n,up,w,h,r,t,hex=False):
 x=unit(cross(up,n));y=cross(n,x)
 shape=[(0,-1.15),(.85,-.56),(1,.42),(0,1),(-1,.42),(-.85,-.56)] if hex else [(0,-1.32),(.73,-.44),(1,.25),(.7,.78),(0,1),(-.7,.78),(-1,.25),(-.73,-.44)]
 rows=[]
 for s,l in [(.02,-.88),(.89,-.62),(1,0),(.89,.38),(.56,.7),(.16,1),(.01,1.04)]:
  rows.append([o+x*w*a*s+y*h*b*s+n*r*(l-.42*b*s+.24*(1-abs(a))*s) for a,b in shape])
 grid(rows,t,.64)
def flush(name):
 prim=[]
 for m,parts in groups.items():
  offset=0;inds=[]
  for p,n,u,i in parts:inds.append(i+offset);offset+=len(p)
  def acc(a,typ,component=5126):
   a=np.array(a,dtype='<f4' if component==5126 else '<u4')
   b=a.tobytes();j['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=len(b)));data.extend(b)
   j['accessors'].append(dict(bufferView=len(j['bufferViews'])-1,componentType=component,count=len(a),type=typ,min=np.atleast_1d(a.min(0)).tolist(),max=np.atleast_1d(a.max(0)).tolist()))
   return len(j['accessors'])-1
  attrs={key:acc(np.vstack([q[i] for q in parts]),typ) for i,(key,typ) in enumerate(zip(['POSITION','NORMAL','TEXCOORD_0'],['VEC3','VEC3','VEC2']))}
  prim.append(dict(attributes=attrs,indices=acc(np.concatenate(inds).flatten(),'SCALAR',5125),material=m))
 groups.clear()
 j['nodes'].append(dict(mesh=len(j['meshes']),name=name));j['meshes'].append(dict(name=name,primitives=prim))
 return len(j['nodes'])-1
kheart=False
children=[]
jaw,skull=j['nodes'];j['nodes']=[]
for side,label in [(0,'C'),(-1,'L'),(1,'R')]:
 a=abs(side);end=V(side*1.68,4.0-.76*a-.14*side,.39+.42*a+.41*side)
 P=[V(side*.62,1.47,-.22),V(side*1.14,2.65,-.61),V(side*1.89,end[1]+.06,-.48+.38*a+.28*side),end]
 def path(t):
  u=1-t
  return u**3*P[0]+3*u*u*t*P[1]+3*u*t*t*P[2]+t**3*P[3]
 def frame(t):
  tangent=unit(path(t+.001)-path(t-.001))
  front=unit(cross(X,tangent));right=cross(tangent,front)
  return path(t),tangent,front,right,.496-.196*t+.04*cos(2*pi*t)
 rows=[]
 for t in np.linspace(0,1,44):
  o,d,f,x,r=frame(t);rows.append(ring(o,x*r,-f*r,32))
 grid(rows,0)
 for i in range(15):
  t=.04+i*.065
  o,d,f,x,r=frame(t)
  plate(o+f*r*.94,f,d,r*.77,.151,.078,2)
  for s in [-1,1]:
   for k in range(4):
    angle=s*(.87+.61*k)
    n=f*cos(angle)+x*sin(angle)
    plate(o+n*r*.97+d*(k%2)*.066,n,d,r*.404,.15,.071,[12,1,0,12][k])
   if i%3==1:
    n=x*s*.95-f*.31
    bulb(o+n*r*1.13,d*.042,n*.028,cross(d,n)*.036,8,8)
  if i%2==0:
   p=o-f*r
   thorn(p+f*.045,-f*(.36-.012*i),d*.19,.112,13)
   thorn(p-f*.14+d*.046,-f*(.27-.01*i),d*.18,.074,3)
 children.append(flush('Cou_'+label))
 idx=len(j['nodes']);j['nodes'] += [dict(jaw,name='Jaw_'+label),dict(skull,name='Skull_'+label,children=[idx])]
 j['nodes'].append(dict(name='Tete_'+label,children=[idx+1],scale=[.61]*3,translation=(end+Y*.133+Z*.117).tolist(),rotation=[0,sin(side*.075),0,cos(side*.075)]))
 children.append(idx+2)
O=Y*1.14-Z*.12
R=V(1.54,.95,1.25)
bulb(O,X*R[0],Y*R[1],Z*R[2],15,48)
for i,count in enumerate([10,16,20,20,20,16,10]):
 lat=(i-3)*.365
 for k in range(count):
  ang=(k+.5*(i%2))*2*pi/count
  v=V(sin(ang)*cos(lat),sin(lat),cos(ang)*cos(lat))
  p=O+R*v;n=unit(v/R)
  w=pi*cos(lat)*np.linalg.norm(R*V(cos(ang),0,-sin(ang)))/count
  plate(p,n,Y,w*1.26,.295,.154,[0,12,1,12,1,2,1][i],True)
  if i in (2,4) and k%2==0:
   x=unit(cross(Y,n));y=cross(n,x)
   bulb(p+n*.155,x*.089,y*.115,n*.067,15)
   bulb(p+n*.193,x*.056,y*.077,n*.046,8)
for s in [-1,0,1]:
 for i in range(6):
  b=-.23+i*.306
  v=V(.39*s,sin(b),-cos(b))*V(1,1-.08*abs(s),1-.08*abs(s))
  p=O+R*v;n=unit(v/R)
  d=n*(.39+.22*sin(b))-.17*Z
  thorn(p,d,Y*.19,.17,0)
  thorn(p+d*.46+Y*.05,d*.76,Y*.2,.108,3)
# ventral lantern
kheart=True
H=O+Z*1.34
bulb(H,X*.64,Y*.74,Z*.32,15,32)
for i in range(12):
 b=i*pi/6;n=X*sin(b)+Y*cos(b)
 plate(H+X*.521*sin(b)+Y*.61*cos(b)+Z*.19,unit(Z+n*.46),n,.181,.239,.128,1 if i%2 else 2,True)
bulb(H+Z*.261,X*.355,Y*.461,Z*.208,8,32)
bulb(H+Z*.412,X*.176,Y*.319,Z*.094,7,24)
# Tapered ventral shell
kheart=False
profile=[(-.78,.001),(-.65,.23),(-.44,.55),(-.13,.91),(.25,1.22),(.64,1.39),(.96,1.38)]
grid([ring(O+Y*(y-O[1]),X*r,-Z*r*.82,48) for y,r in profile],15)
for i,(y,r,count) in enumerate([(.46,1.34,16),(.13,1.14,14),(-.18,.88,12),(-.45,.54,8),(-.63,.26,6)]):
 for k in range(count):
  a=(k+.5*(i%2))*2*pi/count
  d=X*sin(a)+Z*cos(a)
  n=unit(d/V(1,1,.82)-Y*(.48+i*.3))
  plate(O+Y*(y-O[1])+d*V(1,1,.82)*r,n,Y,3.54*r/count,.33-.032*i,.134-.012*i,[1,12,2,1,3][i],i<3)

# Four mirrored pairs of swept blades
for side in [-1,1]:
 for i,(angle,length,lift) in enumerate([(31,1.18,1.04),(74,1.73,1.65),(116,1.51,1.29),(157,1.27,1.47)]):
  a=radians(side*angle)
  d=X*sin(a)+Z*cos(a);x=cross(Y,d)
  base=O-Y*(.53+.10*(i%2))+d*V(1,1,.82)*1.02
  def blade(t):
   p=base+d*length*(1.55*t-.55*t*t)+Y*(lift*t*t-1.11*t)
   tangent=unit(d*length*(1.55-1.1*t)+Y*(2*lift*t-1.11))
   return p,tangent,cross(tangent,x),.354*(1-t)**.82+.001
  rows=[]
  for t in np.linspace(0,1,27):
   p,u,n,r=blade(t)
   rows.append(ring(p,x*r,n*r*.81,16))
  grid(rows,3)
  for t in [.14,.31,.48,.64]:
   p,u,n,r=blade(t)
   for sign in [-1,1]:
    plate(p+n*sign*r*.62,n*sign,-u,r*1.1,r*1.18,r*.42,12 if t<.4 else 1)
   thorn(p+n*r*.52,n*r*1.8+u*r*.52,u*r*.82,r*.38,3)
children.append(flush('Carapace'))
j['nodes'].append(dict(name='Hydre',translation=[0,-1.993306,-.07107],children=children))
j['scenes'][0]['nodes']=[len(j['nodes'])-1]
j['buffers'][0]['byteLength']=len(data)
b=json.dumps(j,separators=(',',':')).encode();b+=b' '*(-len(b)%4)
open(root+'creature-proto.glb','wb').write(struct.pack('<4sIII4s',b'glTF',2,28+len(b)+len(data),len(b),b'JSON')+b+struct.pack('<I4s',len(data),b'BIN\0')+data)
