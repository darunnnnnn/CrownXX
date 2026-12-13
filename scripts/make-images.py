# Generates public/og-image.png (1200x630 share card) and public/apple-touch-icon.png.
# Run: python scripts/make-images.py
from PIL import Image, ImageDraw, ImageFont
import os
F = 'C:/Windows/Fonts/'
out = os.path.join(os.path.dirname(__file__), '..', 'public')
INK, BG, ACC, ACC2, MUTED = (29,29,31), (251,251,253), (255,77,46), (47,91,255), (110,110,115)
S = 2  # supersample

def logo(d, x, y, r, tri=BG):
    d.ellipse([x, y, x+2*r, y+2*r], fill=INK)
    c = r
    d.polygon([(x+c*0.81, y+c*0.65), (x+c*1.38, y+c), (x+c*0.81, y+c*1.35)], fill=tri)

# share card
W, H = 1200*S, 630*S
im = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(im)
bold = lambda s: ImageFont.truetype(F+'arialbd.ttf', s*S)
serif = lambda s: ImageFont.truetype(F+'georgiai.ttf', s*S)
reg = lambda s: ImageFont.truetype(F+'segoeuib.ttf', s*S)
# soft accent shapes
d.ellipse([1010*S, -90*S, 1290*S, 190*S], fill=ACC)
d.ellipse([1080*S, 470*S, 1240*S, 630*S], fill=ACC2)
d.pieslice([930*S, 520*S, 1090*S, 680*S], 180, 360, fill=(255,210,63))
# brand
logo(d, 80*S, 70*S, 24*S)
d.text((140*S, 74*S), 'CrownX', font=bold(36), fill=INK)
# headline
d.text((80*S, 190*S), 'You set the budget.', font=bold(76), fill=INK)
d.text((80*S, 285*S), 'We become your team.', font=bold(76), fill=INK)
d.text((80*S, 380*S), 'No fixed packages.', font=serif(78), fill=ACC)
# footer
d.ellipse([82*S, 540*S, 94*S, 552*S], fill=ACC)
d.text((108*S, 531*S), 'YOUR IN-HOUSE MARKETING TEAM', font=reg(22), fill=MUTED)
im.resize((1200, 630), Image.LANCZOS).save(os.path.join(out, 'og-image.png'), optimize=True)

# app icon
I = Image.new('RGB', (180*S, 180*S), INK)
di = ImageDraw.Draw(I)
c = 90*S
di.polygon([(c-22*S, c-34*S), (c+36*S, c), (c-22*S, c+34*S)], fill=ACC)
I.resize((180, 180), Image.LANCZOS).save(os.path.join(out, 'apple-touch-icon.png'), optimize=True)
print('ok')
