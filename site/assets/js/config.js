/* ==========================================================================
   CANAVIX — CONFIGURAÇÃO CENTRAL
   Edite APENAS este arquivo para atualizar preços, contatos, horários,
   mídias, depoimentos e integrações. Nada aqui exige recompilar o site.
   Campos vazios ("" ou null) simplesmente não aparecem na página.
   ========================================================================== */
window.CANAVIX = {
  marca: {
    nome: "CanaVix",
    slogan: "O sabor da cana. A refrescância do verão. A identidade capixaba.",
    // ⚠️ Confirmar com a responsável pela marca antes da publicação definitiva.
    posicionamento: "O primeiro frozen de caldo de cana do Espírito Santo",
    site: "https://www.canavix.com.br", // ← trocar pelo domínio definitivo
  },

  contato: {
    instagram: "https://www.instagram.com/canavixfrozen/",
    instagramUser: "@canavixfrozen",
    // Somente números, com DDI e DDD. Ex.: "5527999999999". Vazio = botão oculto.
    whatsapp: "",
    whatsappMensagem: "Olá, CanaVix! Vim pelo site e quero saber mais sobre os sabores.",
  },

  endereco: {
    linha1: "Avenida Dante Michelini, 4740",
    bairro: "Jardim Camburi",
    cidade: "Vitória",
    uf: "ES",
    complemento: "Anexo ao Quiosque Encontro da Ilha",
    referencia: "Praia de Camburi",
    // Texto usado no mapa e no botão de rota:
    busca: "Avenida Dante Michelini, 4740, Jardim Camburi, Vitória - ES",
    // Recomendado: link do perfil da CanaVix no Google Maps
    // (Google Maps → Compartilhar → Copiar link). Usado no botão "Traçar rota".
    linkGoogleMaps: "",
    // Opcional: endereço do mapa incorporado (Google Maps → Compartilhar →
    // Incorporar um mapa → copiar apenas o valor de src="...").
    mapaEmbed: "",
  },

  // Horários: deixe a lista vazia para exibir "Horários em breve".
  // Exemplo: { dias: "Segunda a sexta", horas: "10h às 22h" }
  horarios: [],

  // Exibir preços? Preencha "preco" em cada produto (ex.: "R$ 18,00").
  // Produtos com preco null/"" aparecem sem valor.
  moeda: "R$",

  cardapio: [
    {
      id: "vitoria",
      nome: "Sabores Vitória",
      chamada: "Os clássicos com fruta natural",
      tema: "azul",
      produtos: [
        { nome: "Cana Morango", ingredientes: "Morango.", img: "cana-morango", preco: null },
        { nome: "Cana Abacaxi", ingredientes: "Abacaxi.", img: "cana-abacaxi", preco: null },
        { nome: "Cana Maracujá", ingredientes: "Maracujá.", img: "cana-maracuja", preco: null },
        { nome: "Cana Limão", ingredientes: "Limão.", img: "cana-limao", preco: null },
        { nome: "Cana Manga", ingredientes: "Manga.", img: "cana-manga", preco: null },
        { nome: "Cana Abacaxi com Coco", ingredientes: "Abacaxi, leite de coco, leite condensado e lascas de coco.", img: "cana-abacaxi-coco", preco: null, selo: "Novidade" },
      ],
    },
    {
      id: "premium",
      nome: "Sabores Premium",
      chamada: "Receitas especiais, cremosas e marcantes",
      tema: "dourado",
      produtos: [
        { nome: "Coconut", ingredientes: "Leite de coco, leite condensado, leite em pó e lascas de coco.", img: "coconut", preco: null },
        { nome: "Doce Morango", ingredientes: "Morango, leite condensado e leite em pó.", img: "doce-morango", preco: null },
        { nome: "Cana Moça Vix", ingredientes: "Limão siciliano, leite condensado e leite em pó.", img: "cana-moca-vix", preco: null },
        { nome: "Cana Biscoff", ingredientes: "Biscoito Biscoff, doce de leite e leite Ninho.", img: "cana-biscoff", preco: null },
        { nome: "Cana Sicilia", ingredientes: "Limão siciliano e leite condensado.", img: "cana-sicilia", preco: null },
        { nome: "Cana Café", ingredientes: "Café e doce de leite.", img: "cana-cafe", preco: null },
        { nome: "Cana Ouro", ingredientes: "Maracujá e leite condensado.", img: "cana-ouro", preco: null },
        { nome: "Cana Manga Coco", ingredientes: "Manga, leite de coco, leite condensado, leite Ninho e lascas de coco.", img: "cana-manga-coco", preco: null },
      ],
    },
    {
      id: "alcoolicos",
      nome: "Sabores Alcoólicos",
      chamada: "Para brindar à beira-mar",
      tema: "rosa",
      maiores18: true,
      produtos: [
        { nome: "Canacolada", ingredientes: "Rum, abacaxi, leite de coco e leite condensado.", img: "canacolada", preco: null },
        { nome: "Caipicana", ingredientes: "Vodka e limão.", img: "caipicana", preco: null },
        { nome: "Canagim", ingredientes: "Gim, leite de coco, leite Ninho, leite condensado e lascas de coco.", img: "canagim", preco: null },
      ],
    },
  ],
  volume: "300 ml",

  // Vídeos da seção "Bastidores da produção" (apenas registros reais).
  bastidores: [
    { titulo: "No balcão da CanaVix", legenda: "Preparo, montagem e o carinho em cada copo.", video: "producao", poster: "poster-producao", destaque: true },
    { titulo: "Montagem e finalização", legenda: "O frozen ganhando forma, camada por camada.", video: "provou-aprovou", poster: "poster-provou" },
    { titulo: "Textura de frozen", legenda: "Gelado, cremoso e com fruta de verdade.", video: "maracuja", poster: "poster-maracuja" },
  ],

  // Depoimentos: somente materiais reais. Lista vazia = seção oculta.
  // tipo "video": { tipo, video, poster, legenda }
  // tipo "texto": { tipo, texto, autor, origem }  (ex.: origem "Google")
  depoimentos: [
    { tipo: "video", video: "provou-aprovou", poster: "poster-depoimento", legenda: "“Provou. Aprovou!” — reação real registrada no balcão." },
  ],

  // Galeria do Instagram: publicações reais selecionadas.
  // embedOficial: true → usa o embed oficial do Instagram (carrega script da Meta).
  // embedOficial: false → cards leves com link para cada publicação (padrão, mais rápido).
  instagram: {
    embedOficial: false,
    posts: [
      { url: "https://www.instagram.com/canavixfrozen/p/DgIFUoxEf0Y/", thumb: "hero-copos", texto: "Cardápio: do Cana Limão ao Cana Biscoff" },
      { url: "https://www.instagram.com/canavixfrozen/reel/DfqD-jmB4-m/", thumb: "poster-producao", texto: "Caldo de cana, frutas naturais e frescor" },
      { url: "https://www.instagram.com/canavixfrozen/reel/Dd1sCa7RiMB/", thumb: "poster-tv", texto: "CanaVix na TV Gazeta" },
      { url: "https://www.instagram.com/canavixfrozen/reel/Df0UIY1SJMF/", thumb: "poster-pintura", texto: "Nossa história pintada nas paredes" },
      { url: "https://www.instagram.com/canavixfrozen/reel/DgM81K2NBVC/", thumb: "poster-maracuja", texto: "Caldo de cana como você nunca experimentou" },
      { url: "https://www.instagram.com/canavixfrozen/reel/Df5h2t2B33N/", thumb: "poster-sonho", texto: "Do sonho ao nosso cantinho em Jardim Camburi" },
    ],
  },

  // IDs de rastreamento. Vazio = script não é carregado.
  analytics: {
    googleAnalyticsId: "", // ex.: "G-XXXXXXXXXX"
    metaPixelId: "",       // ex.: "123456789012345"
  },
};
