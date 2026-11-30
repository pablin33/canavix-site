p = 'site/assets/js/config.js'
s = open(p, encoding='utf-8').read()
s = s.replace('''    busca: "Avenida Dante Michelini, 4740, Jardim Camburi, Vitória - ES",
''', '''    busca: "Avenida Dante Michelini, 4740, Jardim Camburi, Vitória - ES",
    // Recomendado: link do perfil da CanaVix no Google Maps
    // (Google Maps → Compartilhar → Copiar link). Usado no botão "Traçar rota".
    linkGoogleMaps: "",
    // Opcional: endereço do mapa incorporado (Google Maps → Compartilhar →
    // Incorporar um mapa → copiar apenas o valor de src="...").
    mapaEmbed: "",
''')
open(p, 'w', encoding='utf-8').write(s)

p = 'site/assets/js/main.js'
s = open(p, encoding='utf-8').read()
old = '''  $$("[data-rota]").forEach((a) => (a.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`));
  const mapa = $("[data-mapa]");
  if (mapa) mapa.src = `https://www.google.com/maps?q=${q}&z=16&output=embed`;'''
new = '''  const rota = end.linkGoogleMaps || `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $$("[data-rota]").forEach((a) => (a.href = rota));
  const mapa = $("[data-mapa]");
  if (mapa) mapa.src = end.mapaEmbed || `https://www.google.com/maps?q=${q}&z=16&output=embed`;'''
assert old in s
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)

p = 'site/index.html'
s = open(p, encoding='utf-8').read()
for f in ('assets/css/styles.css', 'assets/js/config.js', 'assets/js/main.js'):
    s = s.replace(f + '"', f + '?v=1"')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
