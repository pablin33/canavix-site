from PIL import Image, ImageDraw, ImageFont
NAVY = (11, 46, 74); CREME = (255, 248, 236); LIMA = (139, 209, 43)
def fonte(t, b=True):
    return ImageFont.truetype('C:/Windows/Fonts/' + ('arialbd.ttf' if b else 'arial.ttf'), t)
logo = Image.open('site/assets/img/logo-canavix.png').convert('RGBA')
W, H = 1080, 1920  # vertical, ideal para ler no celular
telas = [('abertura', 'Abertura', 'Título, chamadas e vídeo real do balcão'),
         ('cardapio', 'Cardápio', '17 sabores em 3 categorias · Vitória, Premium e Alcoólicos'),
         ('bastidores', 'Bastidores', 'Vídeos reais do preparo e da montagem'),
         ('localizacao', 'Onde estamos', 'Endereço, mapa, rota e horários')]
paginas = []
p = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(p)
l = logo.copy(); l.thumbnail((820, 220)); p.paste(l, ((W - l.width) // 2, 640), l)
for i, (t, f, c) in enumerate([('Landing page oficial', fonte(64), 'white'), ('Prévia no celular', fonte(44, False), (190, 215, 235)), ('Versão para aprovação', fonte(36, False), LIMA)]):
    w = d.textlength(t, font=f); d.text(((W - w) / 2, 980 + i * 90), t, fill=c, font=f)
paginas.append(p)
for arq, tit, sub in telas:
    p = Image.new('RGB', (W, H), CREME); d = ImageDraw.Draw(p)
    d.rectangle((0, 0, W, 200), fill=NAVY)
    l = logo.copy(); l.thumbnail((240, 64)); p.paste(l, (50, 30), l)
    d.text((50, 108), tit, fill='white', font=fonte(48))
    d.text((W - 50 - d.textlength(sub, font=fonte(24, False)), 128), sub, fill=(190, 215, 235), font=fonte(24, False)) if d.textlength(sub, font=fonte(24, False)) < 600 else d.text((330, 50), sub, fill=(190, 215, 235), font=fonte(24, False))
    im = Image.open(f'entrega/capturas/celular-{arq}.jpg').convert('RGB')
    im.thumbnail((W - 200, H - 300))
    x = (W - im.width) // 2; y = 240 + (H - 260 - im.height) // 2
    d.rounded_rectangle((x - 16, y - 16, x + im.width + 16, y + im.height + 16), 44, fill=NAVY)
    p.paste(im, (x, y))
    paginas.append(p)
paginas = [pg.resize((720, 1280), Image.LANCZOS) for pg in paginas]
paginas[0].save('entrega/CanaVix-previa-celular.pdf', save_all=True, append_images=paginas[1:], resolution=96, quality=80)
paginas[2].save('work/cel-p3.jpg')
print('ok')
