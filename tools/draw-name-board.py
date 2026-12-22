# Draws board/name-board.svg: outlines only, so the sign needs no web font.
import uharfbuzz as hb,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
D='fonts/'   # Mukta 600/700 (H6, H1), Mukta Mahee 600 (P6), Archivo 800 width 80 (A80), from Google Fonts
def run(font,text,size,sx=1,track=0):
    tt=TTFont(D+font+'.ttf');gs=tt.getGlyphSet();f=hb.Font(hb.Face(hb.Blob.from_file_path(D+font+'.ttf')))
    b=hb.Buffer();b.add_str(text);b.guess_segment_properties();hb.shape(f,b)
    k=size/tt['head'].unitsPerEm;o=tt.getGlyphOrder();x=0;G=[]
    for i,p in zip(b.glyph_infos,b.glyph_positions):
        G.append((o[i.codepoint],x+p.x_offset*k*sx,p.y_offset*k));x+=p.x_advance*k*sx+track
    def draw(ox,oy):
        pen=SVGPathPen(gs,ntos=lambda v:('%.2f'%v).rstrip('0').rstrip('.'))
        bp=BoundsPen(gs)
        for n,gx,gy in G:
            t=(k*sx,0,0,-k,ox+gx,oy-gy);gs[n].draw(TransformPen(pen,t));gs[n].draw(TransformPen(bp,t))
        return pen.getCommands(),bp.bounds
    return draw
W,H=500,238
def centre(d,y,cx=W/2):
    _,b=d(0,0);return d(cx-(b[0]+b[2])/2,y)
def fit(font,text,w,size,track=0):
    lo,hi=.3,3
    for _ in range(30):
        m=(lo+hi)/2;b=run(font,text,size,m,track)(0,0)[1]
        lo,hi=(m,hi) if b[2]-b[0]<w else (lo,m)
    return run(font,text,size,m,track),m
hi,a=fit('H6','चण्डीगढ़',262,63); pa,b=fit('P6','ਚੰਡੀਗੜ੍ਹ',262,60)
en,c=fit('A80','CHANDIGARH  YESTERDAY',452,43,1.2)
ms,_=fit('H1','समुद्र तल से ऊँचाई 330.77 मी.',158,16)
print('stretch',a,b,c)
P=[centre(hi,71),centre(pa,133),centre(en,198)]
m,mb=ms(0,0);m=ms(W-20-mb[2],221)
for n,q in zip(('hi','pa','en','msl'),P+[m]): print(n,[round(v,1) for v in q[1]])
bolts=''.join(f'<circle cx="{x}" cy="{y}" r="1.7"/>' for x in (14,W/2,W-14) for y in (14,H-14))
bolts=bolts.replace(f'<circle cx="{W/2}" cy="{H-14}" r="1.7"/>','').replace(f'<circle cx="{W/2}" cy="14" r="1.7"/>','')
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">
<!-- Station name board in the manner of Amritsar's and Ludhiana's: name in Hindi, Punjabi and English, height above sea level in red.
Our own drawing. Letters drawn out from Mukta, Mukta Mahee and Archivo (SIL Open Font License). -->
<path fill="#6d1f19" d="M0 0h{W}v{H}H0z"/><path fill="#1a1712" d="M7 7h{W-14}v{H-14}H7z"/><path fill="#fbb80f" d="M9 9h{W-18}v{H-18}H9z"/>
<g fill="#16140e"><path d="{P[0][0]}"/><path d="{P[1][0]}"/><path d="{P[2][0]}"/></g>
<path fill="#c1261a" d="{m[0]}"/><g fill="#7a5a10">{bolts}</g></svg>
'''
open('board/name-board.svg','w').write(svg);print(len(svg))
