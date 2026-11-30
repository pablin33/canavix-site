# CanaVix — Landing page oficial

Site de uma página para a CanaVix, o frozen de caldo de cana de Jardim Camburi, Vitória-ES.

## 1. Organização dos arquivos

```
site/                       ← TUDO o que vai para a hospedagem
├── index.html              ← estrutura, SEO, Open Graph, dados estruturados
├── robots.txt / sitemap.xml
└── assets/
    ├── css/styles.css      ← identidade visual, layout e responsivo
    ├── js/config.js        ← ★ CONFIGURAÇÃO CENTRAL (preços, contatos, horários, mídias)
    ├── js/main.js          ← cardápio, vídeos, animações (Motion) e analytics
    ├── img/                ← logo, copos recortados, fachada, capas de vídeo, og-image
    │   └── produtos/       ← 17 fotos dos sabores (recortadas do cardápio oficial)
    └── video/              ← 8 vídeos reais otimizados (540p, H.264)
raw/                        ← arquivos originais baixados do Instagram (backup; não publicar)
```

**Tecnologia:** HTML, CSS e JavaScript puros, com a biblioteca de animação **Motion** carregada por CDN.
Não precisa de build nem de Node.js: os arquivos já estão prontos para publicar em qualquer hospedagem.
Se o CDN falhar, a página continua completa, só sem animações.

> Por que não Next.js? O briefing pedia React/Next.js, mas esta máquina não tem Node.js instalado. Por isso o site foi entregue em HTML estático, que é mais rápido, pode ser publicado em qualquer hospedagem e é fácil de manter. O `config.js` já tem o mesmo formato de dados que um projeto Next usaria, então dá para migrar depois sem retrabalho.

## 2. Ver localmente

Abra um terminal na pasta do projeto e rode:

```powershell
python -m http.server 5173 --directory site
```

Depois acesse http://localhost:5173. Para revisar o layout sem animações, use `http://localhost:5173/?semanimacao`.

## 3. Como editar (sem programar)

Tudo fica em `site/assets/js/config.js`:

| O que | Campo |
|---|---|
| Preços | `preco` de cada produto, por exemplo `preco: "R$ 18,00"`. Se ficar `null`, o preço não aparece. |
| WhatsApp | `contato.whatsapp: "5527999999999"`. O botão aparece automaticamente. |
| Horários | `horarios: [{ dias: "Todos os dias", horas: "9h às 22h" }]` |
| Rota exata | `endereco.linkGoogleMaps`: link do perfil da loja no Google Maps |
| Mapa exato | `endereco.mapaEmbed`: o `src` do código "Incorporar um mapa" |
| Novo sabor | Copie um item dentro de `produtos` e coloque a foto em `assets/img/produtos/NOME.webp` |
| Depoimentos | `depoimentos`: vídeo ou texto, **somente reais**. Lista vazia esconde a seção. |
| Instagram | `instagram.posts` (links reais). Com `embedOficial: true`, usa o embed oficial da Meta. |
| Analytics | `analytics.googleAnalyticsId` (G-XXXX) e `analytics.metaPixelId` |

Depois de editar `config.js`, troque `?v=3` por `?v=4` nas três linhas do `index.html`. Assim os visitantes recebem a versão nova, e não a guardada no cache do navegador.

**Eventos rastreados** (GA4 e Pixel): `tracar_rota`, `whatsapp`, `seguir_instagram`, `abrir_post_instagram`, `ver_categoria`, `assistir_video`.

## 4. Publicar no domínio próprio

**Opção A: Netlify (grátis e mais simples)**
1. Acesse app.netlify.com/drop e arraste a pasta `site` (ou o arquivo `canavix-site.zip`, descompactado).
2. Em *Domain settings*, adicione `canavix.com.br` e siga as instruções de DNS no registro do domínio.

**Opção B: Vercel.** Importe a pasta `site` como projeto estático, sem framework e sem comando de build.

**Opção C: hospedagem tradicional (Hostinger, Locaweb etc.).** Envie o conteúdo de `site/` para `public_html` por FTP ou pelo gerenciador de arquivos.

Antes de publicar, se o domínio não for `www.canavix.com.br`, troque esse endereço em: `index.html` (canonical, og:url, og:image, twitter:image e JSON-LD), `robots.txt`, `sitemap.xml` e `config.js` (`marca.site`).

Depois de publicar:
- Envie o `sitemap.xml` no Google Search Console.
- Crie ou reivindique o perfil da loja no Google Meu Negócio, que é o mais importante para o SEO local.
- Teste o compartilhamento em developers.facebook.com/tools/debug.

## 5. Campos pendentes (preencher antes da publicação definitiva)

- [ ] **Confirmar a alegação "primeiro frozen de caldo de cana do ES"** com a responsável pela marca. Ela aparece no título, no SEO e no selo do hero.
- [ ] Número oficial de **WhatsApp**.
- [ ] **Horários** de funcionamento.
- [ ] **Preços** (opcional).
- [ ] **Domínio** definitivo.
- [ ] **Link do Google Maps** da loja. O mapa atual usa a busca pelo endereço, então confira se o pino cai no lugar certo.
- [ ] Complemento do endereço: as legendas do Instagram também citam "Quiosque 31 (Encontro da Ilha)". Confirmar qual forma usar.
- [ ] **Autorização de uso de imagem** das pessoas que aparecem nos vídeos e fotos, incluindo a reportagem da TV Gazeta e o vídeo "Provou. Aprovou!".
- [ ] IDs do **Google Analytics 4** e do **Meta Pixel**.
- [ ] Mídias em alta resolução. As atuais vieram do Instagram (fotos de até 1350 px e vídeos em 720p, otimizados para 540p). Fotos originais dos produtos e da fachada vão melhorar a nitidez.
- [ ] Depoimentos e avaliações reais (Google, iFood etc.) para ampliar a seção "Quem experimenta conta".

## 6. Origem das mídias

Todas as imagens e vídeos são do perfil público @canavixfrozen, usados com autorização informada pelo cliente.
As fotos dos 17 sabores foram recortadas das artes oficiais do cardápio. Nenhuma imagem genérica ou de banco de imagens foi usada.
O convite de inauguração serviu apenas como referência visual e não aparece na página.
