"""Paint a relief from raw Copernicus GLO-90 height samples. No basemap tiles.
Run with a cache directory argument; requires numpy, pillow, scipy, tifffile and imagecodecs.
"""
from pathlib import Path
import sys, urllib.request, urllib.error
import numpy as np
from scipy.ndimage import gaussian_filter as blur, zoom, distance_transform_edt, binary_fill_holes
from PIL import Image,ImageDraw
import tifffile
cache=Path(sys.argv[1]); cache.mkdir(exist_ok=True,parents=True)
out=Path('public/relief'); out.mkdir(exist_ok=True,parents=True)
N=1200

def load(y,x):
    path=cache/f'{y}_{x}.tif'
    if not path.exists():
        name=f'Copernicus_DSM_COG_30_N{y}_00_E0{x}_00_DEM'
        try: urllib.request.urlretrieve(f'https://copernicus-dem-90m.s3.amazonaws.com/{name}/{name}.tif',path)
        except urllib.error.HTTPError as e:
            if e.code!=404: raise
            path.touch()
    if path.stat().st_size<500: return np.zeros((N,N),'f')
    return tifffile.imread(path)

def clamp(x): return np.clip(x,0.,1.)
def color(a,b,v):
    v=clamp(v)[...,None]
    return np.asarray(a,'f')*(1-v)+np.asarray(b,'f')*v

def paint(top):
    pad=480
    h=np.vstack([np.hstack([load(y,x) for x in range(32,38)]) for y in range(min(34,top),max(top-3,26),-1)])
    if top<35:h=h[N-pad:]
    h=h[:N+pad+(pad if top<35 else 0)]
    edge=top+(pad/N if top<35 else 0)
    rows,cols=h.shape
    y=edge-np.arange(rows,dtype='f')[:,None]/N; x=32+np.arange(cols,dtype='f')[None,:]/N
    rng=np.random.default_rng(183)
    def noise(s):
        return zoom(rng.normal(size=(rows//s+1,cols//s+1)).astype('f'),(rows/(rows//s+1),cols/(cols//s+1)),order=3,grid_mode=True,mode='nearest')
    # Anchor the grain across consecutive sheets.
    def texture(s):
        v=np.random.default_rng(23+s).normal(size=(8*N//s+3,cols//s+3)).astype('f')
        i=round((35-edge)*N/s)
        return zoom(v[i:i+rows//s],s,order=3,grid_mode=True,mode='nearest')[:rows,:cols]
    mist=texture(120)*.53+texture(40)*.31+texture(12)*.18+texture(4)*.13
    grain=rng.normal(size=h.shape).astype('f')
    sea=binary_fill_holes((h==0)&((x<35.9)|(y<30.5))&~((x>35.2)&(y>30.5)&(y<33.12)))
    lake=Image.new('L',(cols,rows)); pen=ImageDraw.Draw(lake)
    # Generalize the outlines as continuous bodies of water (southern Dead Sea, pre-drainage Hula).
    for path in [[(35.50,31.765),(35.53,31.786),(35.568,31.782),(35.587,31.75),(35.581,31.72),(35.594,31.685),(35.575,31.62),(35.56,31.54),(35.565,31.49),(35.575,31.46),(35.56,31.40),(35.55,31.363),(35.49,31.34),(35.45,31.36),(35.427,31.341),(35.45,31.317),(35.466,31.31),(35.462,31.28),(35.496,31.245),(35.48,31.195),(35.45,31.16),(35.425,31.113),(35.393,31.085),(35.38,31.10),(35.367,31.155),(35.357,31.20),(35.376,31.273),(35.37,31.298),(35.39,31.33),(35.393,31.38),(35.386,31.416),(35.401,31.46),(35.415,31.49),(35.432,31.525),(35.41,31.562),(35.415,31.59),(35.437,31.63),(35.46,31.655),(35.467,31.706),(35.489,31.728)],[(35.544,32.807),(35.526,32.834),(35.539,32.865),(35.569,32.872),(35.592,32.888),(35.624,32.89),(35.647,32.875),(35.651,32.85),(35.646,32.815),(35.636,32.789),(35.64,32.767),(35.625,32.727),(35.601,32.706),(35.575,32.708),(35.568,32.747),(35.541,32.786)],[(35.60,33.05),(35.623,33.085),(35.632,33.069),(35.623,33.046),(35.611,33.038)]]:
        pen.polygon([((a-32)*N,(edge-b)*N) for a,b in path],fill=255)
    sea|=np.array(lake)>0
    dist=distance_transform_edt(sea).astype('f')
    del sea
    # Broad north/west rainfall gradient, dry lee of the ridge and humid valley floors.
    def grad(t):return (np.tanh(t)+1)*.5
    green=grad((y-31.55)*3.2)*grad((36.11-x)*4)*(.84+.12*grad((y-32)*3))
    axis=35.26+(y-31.76)*.24
    green*=1-.81*grad((x-axis)*17)*grad((35.72-x)*18)*grad((32.51-y)*5)
    green+=.36*np.exp(-((x-35.54)/.057)**2)*grad((y-31.84)*9)
    green*=1-.30*grad((34.9-x)*7)
    green+=.11*mist+.045*texture(8)+.05*np.sin(h/140)
    ground=color([239,215,167],[158,181,122],green)
    ground=color(ground,[247,235,192],clamp(1-np.abs(h-40)/260)*.38)
    ground=color(ground,[235,226,191],clamp((h-650)/1200)*.6)
    ground=color(ground,[251,247,226],(h-1790)/800)
    # Multi-scale relief: northwest light, sunlit limestone, cool shadow.
    shade=0
    for s,fac,weight in [(1.3,28,.3),(4,20,.38),(12,12,.32),(35,7,.32)]:
        dy,dx=np.gradient(blur(h,s));shade+=np.tanh((dy*.72+dx)/fac)*weight
    ground+=np.maximum(shade,0)[...,None]*np.array([64,56,39],'f')
    ground+=np.minimum(shade,0)[...,None]*np.array([77,73,54],'f')
    ground+=(mist*4+grain*4)[...,None]
    # Sea wash, bands of surf and engraved soundings.
    coast=blur(dist,2)
    water=color([153,204,205],[104,171,189],1-np.exp(-dist/242))
    water=color(water,[195,226,213],np.exp(-dist/23)*.68)
    ripple=0
    for i in (8,17,30,47,68,94,126,165,210):
        ripple+=np.exp(-((coast+mist*i*.05-i)/1.45)**2)*(1-i/265)*26
    water+=(mist*5+grain*3+ripple)[...,None]
    water=color(water,[57,126,143],(3-dist)/2)
    land=distance_transform_edt(dist==0).astype('f')
    ground=color(ground,[255,244,208],(7-land)/5)
    final=np.clip(color(ground,water,dist),0,255).astype('uint8')
    im=Image.fromarray(final[round((edge-top)*N):round((edge-top)*N)+N])
    for k in range(6):im.crop((k*N,0,(k+1)*N,N)).save(out/f'{k+32}-{top}.webp',quality=87,method=4)
    print(top,flush=True)

if __name__=='__main__':
    import multiprocessing
    with multiprocessing.Pool(3) as pool: pool.map(paint,range(35,27,-1))
    overview=Image.new('RGB',(6*400,8*400))
    for top in range(35,27,-1):
        for k in range(6):overview.paste(Image.open(out/f'{k+32}-{top}.webp').resize((400,400),Image.Resampling.LANCZOS),(k*400,(35-top)*400))
    overview.save('public/overview.webp',quality=95)
