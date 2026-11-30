from PIL import Image, ImageDraw
R='raw/'; O='site/assets/img/'
def crop(src,box,dst):
    Image.open(R+src).convert('RGB').crop(box).save(dst,'WEBP',quality=88)
vit=['cana-morango','cana-abacaxi','cana-maracuja','cana-limao','cana-manga','cana-abacaxi-coco']
k=0
for y in (390,812):
    for x in (20,351,683):
        crop('cardapio-2.jpg',(x+22,y,x+290,y+254),O+'produtos/'+vit[k]+'.webp'); k+=1
for src,names in (('cardapio-3.jpg',['coconut','doce-morango','cana-moca-vix','cana-biscoff']),('cardapio-4.jpg',['cana-sicilia','cana-cafe','cana-ouro','cana-manga-coco'])):
    k=0
    for y in (395,818):
        for x in (95,595):
            crop(src,(x,y,x+325,y+255),O+'produtos/'+names[k]+'.webp'); k+=1
# hero cups
crop('cardapio-1.jpg',(40,548,975,1190),O+'hero-copos.webp')
# logo with transparent bg via flood fill
im=Image.open(R+'cardapio-1.jpg').convert('RGBA').crop((226,50,786,190))
W,H=im.size
for seed in [(0,0),(W-1,0),(0,H-1),(W-1,H-1),(W//2,0),(W//2,H-1),(0,H//2),(W-1,H//2)]:
    ImageDraw.floodfill(im,seed,(255,255,255,0),thresh=40)
im.save(O+'logo-canavix.png')
im.save('work/logo-check.png')
bg=Image.new('RGBA',im.size,(20,40,60,255)); bg.alpha_composite(im); bg.convert('RGB').save('work/logo-dark.jpg')
