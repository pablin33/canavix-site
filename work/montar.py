from PIL import Image, ImageDraw, ImageFont
Image.MAX_IMAGE_PIXELS = None
OUT = 'entrega/capturas/'
D = Image.open('work/full-desktop.png').convert('RGB')
M = Image.open('work/full-mobile.png').convert('RGB').crop((0,0,546,15960))
print('desktop', D.size, 'mobile', M.size)

desk = [
    ('01-abertura', 0, 990),
    ('02-marca', 971, 1837),
    ('03-cardapio', 1837, 3314),
    ('04-bastidores', 3314, 4605),
    ('05-experiencia', 4605, 6168),
    ('06-depoimentos', 6168, 7290),
    ('07-instagram', 7290, 8086),
    ('08-localizacao', 8086, 9498),
]
for nome, a, b in desk:
    D.crop((0, a, 1440, b)).save(OUT + f'desktop-{nome}.jpg', quality=88)

s = 1.4  # escala do mobile
mob = [
    ('abertura', 0, 1289),
    ('cardapio', 2507, 3971),
    ('bastidores', 3971, 5130),
    ('localizacao', 9020, 10592),
]
mcrops = []
for nome, a, b in mob:
    im = M.crop((0, int(a * s), int(390 * s), int(b * s)))
    im.save(OUT + f'celular-{nome}.jpg', quality=88)
    mcrops.append(im)

def fonte(tam, negrito=True):
    try:
        return ImageFont.truetype('C:/Windows/Fonts/' + ('arialbd.ttf' if negrito else 'arial.ttf'), tam)
    except Exception:
        return ImageFont.load_default()

# ---- apresentação PDF (páginas 1920x1080 com legenda)
W, H = 1920, 1080
NAVY = (11, 46, 74); CREME = (255, 248, 236); LIMA = (139, 209, 43)
logo = Image.open('site/assets/img/logo-canavix.png').convert('RGBA')

def pagina(titulo, sub=''):
    p = Image.new('RGB', (W, H), CREME)
    d = ImageDraw.Draw(p)
    d.rectangle((0, 0, W, 110), fill=NAVY)
    l = logo.copy(); l.thumbnail((260, 70)); p.paste(l, (50, 20), l)
    d.text((360, 26), titulo, fill='white', font=fonte(40))
    if sub: d.text((360, 74), sub, fill=(190, 215, 235), font=fonte(22, False))
    return p, d

paginas = []
# capa
p = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(p)
l = logo.copy(); l.thumbnail((900, 240)); p.paste(l, ((W - l.width) // 2, 300), l)
for i, (t, f, c) in enumerate([('Landing page oficial — prévia', fonte(54), 'white'),
                                ('O primeiro frozen de caldo de cana do Espírito Santo', fonte(32, False), (190, 215, 235)),
                                ('Desktop e celular · versão para aprovação', fonte(26, False), LIMA)]):
    w = d.textlength(t, font=f); d.text(((W - w) / 2, 600 + i * 80), t, fill=c, font=f)
paginas.append(p)

legendas = {
    '01-abertura': ('Abertura', 'Título, chamadas para o cardápio e a loja, vídeo real e frutas flutuantes'),
    '02-marca': ('Apresentação da marca', 'O caldo de cana que você conhece. Uma experiência que você nunca viveu.'),
    '03-cardapio': ('Cardápio interativo', '17 sabores em 3 categorias navegáveis · fotos oficiais · preços configuráveis'),
    '04-bastidores': ('Bastidores da produção', 'Vídeos reais do balcão · tocam ao aparecer e abrem com som'),
    '05-experiencia': ('Experiência CanaVix', 'Fachada, história da marca, mural e reportagem da TV Gazeta'),
    '06-depoimentos': ('Quem experimenta conta', 'Somente depoimentos reais · seção cresce com novos vídeos e avaliações'),
    '07-instagram': ('Instagram', 'Publicações reais selecionadas e botão para seguir'),
    '08-localizacao': ('Onde estamos', 'Endereço, mapa, rota, horários e WhatsApp (a preencher)'),
}
for nome, a, b in desk:
    t, sub = legendas[nome]
    p, d = pagina(t, sub)
    im = D.crop((0, a, 1440, b))
    im.thumbnail((W - 120, H - 170))
    x = (W - im.width) // 2; y = 130 + (H - 150 - im.height) // 2
    d.rounded_rectangle((x - 6, y - 6, x + im.width + 6, y + im.height + 6), 18, fill='white')
    p.paste(im, (x, y))
    paginas.append(p)

# página celular
p, d = pagina('No celular', 'Layout pensado primeiro para o telefone · barra fixa “Como chegar”')
gap = 50; altura = H - 200
thumbs = []
for im in mcrops:
    t = im.copy(); t.thumbnail((380, altura)); thumbs.append(t)
total = sum(t.width for t in thumbs) + gap * (len(thumbs) - 1)
x = (W - total) // 2
for t, (nome, _, _) in zip(thumbs, mob):
    y = 150
    d.rounded_rectangle((x - 10, y - 10, x + t.width + 10, y + t.height + 10), 30, fill=NAVY)
    p.paste(t, (x, y))
    rot = {'abertura':'Abertura','cardapio':'Cardápio','bastidores':'Bastidores','localizacao':'Localização'}[nome]; w = d.textlength(rot, font=fonte(24)); d.text((x + (t.width - w) / 2, y + t.height + 22), rot, fill=NAVY, font=fonte(24))
    x += t.width + gap
paginas.append(p)

paginas[0].save('entrega/CanaVix-previa-landing-page.pdf', save_all=True, append_images=paginas[1:], resolution=150)
paginas[0].save('work/pdf-p1.jpg'); paginas[3].save('work/pdf-p4.jpg'); paginas[-1].save('work/pdf-last.jpg')
print('ok', len(paginas))
