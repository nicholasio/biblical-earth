"""Original miniature landscapes for the atlas cards."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,random,math
from pathlib import Path
r=random.uniform; pick=random.choice
W,H=1440,720
out=Path('public/art');out.mkdir(parents=True,exist_ok=True)
def mix(a,b,t):return tuple(int(i*(1-t)+j*t) for i,j in zip(a,b))
def tint(a,t):return tuple(int(i+t) for i in a)
def poly(p,c): d.polygon(p,fill=c)
def line(p,c,w=2):d.line(p,c,width=w)
def oval(x,y,w,h,c):d.ellipse((x-w,y-h,x+w,y+h),fill=c)
def rect(x,y,w,h,c):d.rectangle((x,y,x+w,y+h),fill=c)
ink=(45,53,46);light=(255,233,176);stone=(243,209,148);dark=(107,83,62);auburn=(171,108,67)

def hill(base,amp,col,rough=1):
    ang=r(0,6.2);a=r(.005,.009);b=r(0,6.2)
    def f(x):return base+amp*(math.cos(x*a+ang)*.63+.28*math.sin(x*.013+b)+.1*math.cos(x*.034+ang))
    top=[(i,f(i)+r(-rough,rough)) for i in range(-5,W+6,3)]
    poly(top+[(W,H),(0,H)],col)
    for _ in range(160):
        x=r(-50,W);y=f(x)+r(3,100);s=r(2,42)
        poly([(x-s,y),(x+s,y+r(-10,10)),(x+s*.5,y+r(1,6))],tint(col,r(-10,14)))
    return f

def bush(x,y,s,col):
    for _ in range(int(s*1.55)):
        a,b=r(-1,1),r(-1,1)
        if a*a+b*b>1:continue
        oval(x+a*s,y+b*s*.67,r(.035,.27)*s,r(.04,.17)*s,tint(col,-11*b+r(-10,10)))

def cypress(x,y,h,c):
    rect(x-h*.012,y-h*.42,.024*h,.44*h,tint(c,-7))
    points=[]
    for j in range(32):
        t=j/31;w=(math.sin(t**.6*math.pi)**.69)*h*.078*r(.67,1.17)
        points.append((w,t*h*.91))
    poly([(x-w,y-j-h*.09) for w,j in points]+[(x+w,y-j-h*.09) for w,j in reversed(points)],c)
    for w,j in points[1:-1]:
        for _ in range(4):
            a=r(-1,1);oval(x+w*a,y-j-h*.09,w*.29,w*.72,tint(c,r(-8,11)-10*a))

def house(x,y,w,h,dist=0,tower=False):
    color=mix(tint(stone,r(-20,30)),(215,166,114),dist);sh=mix(tint(dark,r(-20,25)),(195,143,91),dist)
    rect(x,y-h,w,h,color);rect(x+w*.69,y-h,.32*w,h,sh)
    rect(x-1,y-h-3,w+2,4,tint(color,16));rect(x+w*.7,y-h-3,.33*w,4,tint(sh,33))
    if tower:
        for i in range(6):rect(x+w*i/6,y-h-w*.1,w*.1,w*.1,color if i<4 else sh)
        rect(x,y-h*.85,w*.68,3,sh)
    elif random.random()<.15:
        a=w*.27;oval(x+a*1.27,y-h,a,a*.87,sh);oval(x+a*1.07,y-h,a*.86,a*.85,tint(color,6));rect(x,y-h,w*.7,a,color)
    for j in range(int(w/15)+1):
        a=(j+.48)/(int(w/15)+1);rect(x+a*w*.64,y-h*.79,w*.071,min(h*.25,w*.16),sh)
    if w>24:
        for _ in range(int(w*h/175)):rect(x+r(0,w*.61),y-r(0,h),r(1,6),r(1,3),tint(color,-27))

def temple(x,y):
    # Pale limestone façade, gilt cornices, shaded east portico.
    rect(x-106,y-126,166,137,light);poly([(x+60,y-126),(x+126,y-105),(x+126,y+22),(x+60,y+11)],dark)
    for i in range(3):
        rect(x-110,y-132+i*6,173,4,[dark,(255,231,125),auburn][i]);line([(x+63,y-130+i*6),(x+131,y-110+i*6)],auburn,5)
    for i in range(29):rect(x-107+i*6,y-139,2,8,(202,143,53))
    for i in range(12):rect(x-99,y-99+i*9,155,1,stone)
    rect(x-63,y-99,78,107,(196,136,57));rect(x-54,y-92,61,93,dark);rect(x-47,y-88,50,90,ink)
    for i in [-75,22]:rect(x+i,y-108,9,109,(255,241,182))
    for i in range(5):rect(x+74+i*10,y-72,3,42,(59,51,40))
    rect(x-241,y-16,453,54,dark)
    for i in range(50):rect(x-241+i*9,y-19,5,57,stone)
    rect(x-247,y-23,462,6,light);rect(x-247,y-28,462,5,auburn)
    for i in [-248,174]:house(x+i,y+42,54,84,0,True)
    rect(x-260,y+29,479,104,stone);rect(x-260,y+28,479,7,light)
    for j in range(12):line([(x-260,y+37+j*8),(x+220,y+37+j*8)],(211,176,118),1)
    for i in range(26):rect(x-260+18*i,y+22,11,9,light)
    for _ in range(280):rect(x+r(-260,209),y+r(39,135),r(5,13),r(3,6),tint(stone,r(-34,23)))

def make(kind):
    global d
    random.seed(60);rng=np.random.default_rng(1)
    city=kind=='jerusalem';water=kind in ['coast','galilee','rift'];desert=kind in ['desert','rift']
    sky=(173,196,186) if not desert else (214,195,158)
    img=Image.new('RGB',(W,H));d=ImageDraw.Draw(img)
    for y in range(H):line([(0,y),(W,y)],mix(sky,(255,225,166),min(1,y/310)))
    for i in range(220):
        x=r(0,W);y=r(12,245);w=r(35,160);c=mix((255,242,211),mix(sky,(255,225,166),min(1,y/310)),r(.3,.95))
        poly([(x-w,y),(x-w*.27,y-4),(x+w*.3,y-3),(x+w,y+1),(x,y+r(1,6))],c)
    oval(620,181,84,84,(255,245,198))
    for i in range(10):
        x=r(320,530);y=r(70,177);w=r(7,18);line([(x-w,y-5),(x-w*.35,y-4),(x,y),(x+w*.32,y-6),(x+w,y-8)],(78,79,68),3)
    for i,c in enumerate([(213,190,150),(188,166,130),(148,144,123),(128,127,100)]):
        hill(234+i*43,82 if not city else 52,mix(c,(226,161,101),.32 if desert else 0),3)
    if water:
        rect(0,362,W,358,(101,153,158))
        for _ in range(550):
            x=r(0,W);y=r(364,635);w=r(1,62);line([(x-w,y),(x+w,y)],pick([(167,193,174),(122,170,168),(89,139,144)]),int(r(1,5)))
        for x,y,s in [(636,431,1),(860,401,.52),(479,412,.38)]:
            poly([(x-67*s,y),(x+54*s,y),(x+31*s,y+9*s),(x-37*s,y+9*s)],dark);line([(x,y),(x,y-88*s)],dark,3);poly([(x-5,y-86*s),(x-s*51,y-13*s),(x-4,y-18*s)],light)
    else:
        for _ in range(205):
            x=r(0,W);y=r(348,441)+math.sin(x*.005)*29;s=r(12,42);house(x,y,s,r(10,50),.71)
    def slope(x):return (430 if city else 534)+math.sin(x*.006-1)*43-abs(x-690)*.11
    for j in range(2):
        for i in range(110):
            x=r(0,W);y=slope(x)+j*66+r(-30,33)
            if water and 320<x<1190:continue
            if desert and i%3:continue
            if i%4==0:cypress(x,y,r(28,105),(77,84,61))
            else:house(x,y,r(22,62),r(26,87),.36)
    if city:temple(862,313)
    if not water:
        for i in range(52):
            x=i*31;house(x,520+math.sin(x*.009)*39,r(26,88),r(33,88),.06)
        for i in range(34):
            x=i*44;y=564+37*math.sin(x*.005);house(x,y,47,96,.16,True)
        for x in (125,407,741,1115,1370):house(x,586+37*math.sin(x*.005),89,164,0,True)
    for i,c in enumerate([(161,136,77),(116,117,68),(75,84,56),(50,65,49)]):
        if desert:c=mix(c,(208,130,73),.61)
        f=hill(569+56*i,93,c,6)
        for j in range(38):
            x=r(0,W);bush(x,f(x),r(12,62),tint(c,-10))
    for x,h in [(75,408),(138,327),(205,205),(267,146),(1231,238),(1305,180),(1349,317)]:cypress(x,r(580,687),h,ink)
    for x in [59,267,332,1218,1411]:
        y=r(502,640);s=r(55,118);line([(x-14,730),(x+9,y+62),(x-23,y)],ink,18)
        for j in range(7):
            a=x+r(-s,s);b=y+r(-s*.35,s*.42);line([(x,y+116),(a,b)],ink,8);bush(a,b,s*r(.49,.87),pick([ink,(66,77,52),(71,82,60),(89,98,63)]))
    for i in range(70):bush(r(0,W),r(687,768),r(12,83),ink)
    data=np.array(img,dtype='f')
    texture=np.asarray(Image.fromarray(rng.normal(0,2.8,(200,400)).astype('f')).resize((W,H)))+rng.normal(0,6,(H,W))
    data+=texture[...,None]
    img=Image.fromarray(data.clip(0,255).astype('uint8')).resize((1080,540),Image.Resampling.LANCZOS)
    img.save(out/f'{kind}.webp',quality=91)
for kind in ['jerusalem','coast','hills','desert','rift','galilee']:make(kind)
