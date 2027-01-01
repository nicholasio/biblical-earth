"""Shade a local contour study for the Old City, using Copernicus GLO-30 heights."""
from pathlib import Path
from urllib.request import urlretrieve
import sys, numpy as np, tifffile
from scipy.ndimage import gaussian_filter,zoom,map_coordinates
import base64,json
from PIL import Image
path=Path(sys.argv[1])/'jerusalem.tif'
name='Copernicus_DSM_COG_10_N31_00_E035_00_DEM'
if not path.exists():urlretrieve(f'https://copernicus-dem-30m.s3.amazonaws.com/{name}/{name}.tif',path)
dem=tifffile.imread(path)
raw=dem[684:936,720:972]
h=zoom(gaussian_filter(raw,1.65),10,order=3)
y,x=np.gradient(h)
light=np.tanh((x+y*.74)*1.8)
# Generalized contours, intentionally unnumbered: the DSM includes modern structures.
contour=np.exp(-((h%12-6)/.83)**2)
grain=np.random.default_rng(801).normal(size=h.shape)
wash=zoom(grain[:63,:63],40)
shade=light*27-contour*30+grain*4+wash*3
slope=np.clip((np.hypot(x,y)-.25)*1.7,0,1)
a=np.array([247,231,187])+shade[...,None]-slope[...,None]*np.array([53,26,19])
border=np.minimum(np.arange(len(h)),np.arange(len(h))[::-1])
alpha=np.minimum(border[:,None],border[None,:])*.9
Image.fromarray(np.dstack((a,alpha)).clip(0,255).astype('uint8')).save('public/jerusalem.webp',quality=87)

# East / south coordinates for the 3D city. Heights are relative to 740 m.
axis=np.arange(-3072,3073,24)
z,x=np.meshgrid(axis,axis,indexing='ij')
sample=map_coordinates(gaussian_filter(dem,1.05),[(.222+z/111000)*3600,(.2355+x/94650)*3600],order=1)-740
heights=np.rint(sample*4).astype('<i2')
Path('src/city/heights.json').write_text(json.dumps({'data':base64.b64encode(heights.tobytes()).decode(), 'size':len(axis),'step':24}))
# Painted ground with irregular bands of cultivated hillsides and limestone.
n=3072
rng=np.random.default_rng(41)
def noise(scale):
    return zoom(rng.normal(size=(n//scale,n//scale)).astype('f'),scale,order=3)
h=zoom(sample,n/len(axis),order=3)
slope=np.clip(np.hypot(*np.gradient(h)) * 1.25,0,1)
wash=noise(96)*.55+noise(24)*.29+noise(8)*.24+noise(3)*.13
terrace=np.sin(h*1.35+wash*3.8+noise(32))
green=np.clip(.44+wash*.49+noise(6)*.08-.49*slope+terrace*.11,0,1)
ground=np.array([221,184,129],'f')-green[...,None]*np.array([99,51,60],'f')
ground+=slope[...,None]*np.array([14,23,31],'f')
ground+=(noise(1)*10+noise(2)*5+terrace*6+noise(12)*6)[...,None]
Image.fromarray(ground.clip(0,255).astype('uint8')).save('public/hills.webp',quality=83)
