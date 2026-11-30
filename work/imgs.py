from PIL import Image, ImageDraw
I='site/assets/img/'
Image.open('work/fach-63.jpg').convert('RGB').resize((540,960)).save(I+'fachada.webp',quality=84)
for k in (2,3,4):
    Image.open(f'raw/antes-{k}.jpg').convert('RGB').resize((900,900)).save(I+f'historia-{k-1}.webp',quality=84)
# OG image
og=Image.new('RGB',(1200,630),(141,215,250))
d=ImageDraw.Draw(og)
cups=Image.open(I+'hero-copos.webp').convert('RGB'); cups.thumbnail((640,440))
og.paste(cups,(1200-cups.width-30,630-cups.height-40))
logo=Image.open(I+'logo-canavix.png').convert('RGBA'); logo.thumbnail((520,140))
og.paste(logo,(50,70),logo)
try:
    from PIL import ImageFont
    f1=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',46); f2=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',28)
except Exception: f1=f2=None
for i,t in enumerate(['O primeiro frozen','de caldo de cana','do Espírito Santo']):
    d.text((55,250+i*56),t,fill=(10,45,75),font=f1)
d.text((55,440),'Jardim Camburi · Vitória · ES',fill=(10,45,75),font=f2)
og.save(I+'og-image.jpg',quality=86)
# favicon from logo "V" region: use whole logo on square
fav=Image.new('RGBA',(512,512),(0,0,0,0)); l2=logo.copy(); l2.thumbnail((500,500)); fav.paste(l2,((512-l2.width)//2,(512-l2.height)//2),l2)
fav.save(I+'favicon.png')
