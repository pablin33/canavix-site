from PIL import Image
import glob
R='raw/'; O='site/assets/img/'
def crop(src,box,dst,size=None):
    im=Image.open(R+src).convert('RGB').crop(box)
    if size: im.thumbnail(size)
    im.save(dst,'WEBP',quality=86)
vit=['cana-morango','cana-abacaxi','cana-maracuja','cana-limao','cana-manga','cana-abacaxi-coco']
k=0
for y in (388,812):
    for x in (20,351,683):
        crop('cardapio-2.jpg',(x+20,y,x+290,y+268),O+'produtos/'+vit[k]+'.webp'); k+=1
for src,names in (('cardapio-3.jpg',['coconut','doce-morango','cana-moca-vix','cana-biscoff']),('cardapio-4.jpg',['cana-sicilia','cana-cafe','cana-ouro','cana-manga-coco'])):
    k=0
    for y in (392,815):
        for x in (100,598):
            crop(src,(x,y,x+316,y+262),O+'produtos/'+names[k]+'.webp'); k+=1
for k,y in enumerate((395,677,958)):
    crop('cardapio-5.jpg',(50,y,310,y+240),O+'produtos/'+['canacolada','caipicana','canagim'][k]+'.webp')
crop('cardapio-2.jpg',(18,52,366,140),'work/logo-pill.webp')
for f in ('cardapio-1.jpg','cardapio-4.jpg'):
    Image.open(R+f).convert('RGB').resize((506,675)).save('work/prev-'+f)
fs=sorted(glob.glob(O+'produtos/*.webp'))
s=Image.new('RGB',(320*6,280*3),'gray')
for i,f in enumerate(fs): s.paste(Image.open(f).convert('RGB'),((i%6)*320,(i//6)*280))
s.save('work/prodsheet.jpg'); print(len(fs))
