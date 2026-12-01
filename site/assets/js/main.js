/* CANAVIX — interações e animações.
   Conteúdo vem de config.js; animações usam Motion (motion.dev). */
const C = window.CANAVIX || {};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const IMG = "assets/img/";
const VID = "assets/video/";
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (t = "") => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ----------------------------------------------------------- Analytics */
function track(evento, dados = {}) {
  if (window.gtag) window.gtag("event", evento, dados);
  if (window.fbq) window.fbq("trackCustom", evento, dados);
}
function carregaAnalytics() {
  const a = C.analytics || {};
  if (a.googleAnalyticsId) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(a.googleAnalyticsId)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", a.googleAnalyticsId);
  }
  if (a.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", a.metaPixelId);
    window.fbq("track", "PageView");
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-track]");
    if (el) track(el.dataset.track);
  });
}

/* ----------------------------------------------------------- Contatos */
function aplicaContatos() {
  const ct = C.contato || {};
  const end = C.endereco || {};
  $$("[data-insta-link]").forEach((a) => ct.instagram && (a.href = ct.instagram));
  $$("[data-insta-user]").forEach((a) => { if (ct.instagramUser) a.textContent = ct.instagramUser; });

  const q = encodeURIComponent(end.busca || "Avenida Dante Michelini, 4740, Vitória - ES");
  const rota = end.linkGoogleMaps || `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $$("[data-rota]").forEach((a) => (a.href = rota));
  const mapa = $("[data-mapa]");
  if (mapa) mapa.src = end.mapaEmbed || `https://www.google.com/maps?q=${q}&z=16&output=embed`;

  if (end.linha1) $("[data-end-linha1]").textContent = end.linha1;
  if (end.bairro) $("[data-end-bairro]").textContent = `${end.bairro}, ${end.cidade} — Espírito Santo`;
  if (end.complemento) $("[data-end-comp]").textContent = end.complemento;

  const w = $("[data-whats]");
  const num = String(ct.whatsapp || "").replace(/\D/g, "");
  if (w && num.length >= 10) {
    w.href = `https://wa.me/${num}?text=${encodeURIComponent(ct.whatsappMensagem || "")}`;
    w.hidden = false;
  }

  const ul = $("[data-horarios]");
  const hs = C.horarios || [];
  ul.innerHTML = hs.length
    ? hs.map((h) => `<li><span>${esc(h.dias)}</span><span>${esc(h.horas)}</span></li>`).join("")
    : `<li class="vazio">Horários em breve. Acompanhe as atualizações no <a href="${esc(ct.instagram || "#")}" target="_blank" rel="noopener">Instagram</a>.</li>`;

  const ano = $("[data-ano]");
  if (ano) ano.textContent = new Date().getFullYear();
  const vol = $("[data-volume]");
  if (vol && C.volume) vol.textContent = C.volume;
}

/* ----------------------------------------------------------- Cardápio */
let motion = null;
function montaCardapio() {
  const cats = C.cardapio || [];
  const abas = $("[data-abas]");
  const grade = $("[data-produtos]");
  const secao = $("#sabores");
  const aviso = $("[data-aviso18]");
  if (!cats.length) return;

  abas.innerHTML =
    cats.map((c, i) => `
      <button class="aba${c.maiores18 ? " aba--18" : ""}" role="tab" id="aba-${c.id}" aria-controls="painel-produtos"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-cat="${c.id}">
        ${esc(c.nome.replace("Sabores ", ""))}
        <span class="aba__qtd">${c.maiores18 ? "18+" : c.produtos.length}</span>
      </button>`).join("") + `<span class="abas__pilula" aria-hidden="true"></span>`;
  grade.id = "painel-produtos";
  grade.setAttribute("role", "tabpanel");

  const pilula = $(".abas__pilula", abas);
  const movePilula = (btn) => {
    pilula.style.left = btn.offsetLeft + "px";
    pilula.style.width = btn.offsetWidth + "px";
  };

  const card = (p, cat) => {
    const preco = p.preco ? `<span class="produto__preco">${esc(String(p.preco).startsWith(C.moeda || "R$") ? p.preco : `${C.moeda} ${p.preco}`)}</span>` : "";
    return `
      <article class="produto">
        <div class="produto__foto">
          ${p.selo ? `<span class="produto__selo">${esc(p.selo)}</span>` : ""}
          <img src="${IMG}produtos/${esc(p.img)}.webp" alt="Frozen ${esc(p.nome)} da CanaVix" loading="lazy" width="320" height="260">
        </div>
        <div class="produto__corpo">
          <h3 class="produto__nome">${esc(p.nome)}</h3>
          <p class="produto__ing">${esc(p.ingredientes)}</p>
          <div class="produto__rodape">
            <span class="produto__vol">${esc(C.volume || "300 ml")}${cat.maiores18 ? " · 18+" : ""}</span>
            ${preco}
          </div>
        </div>
      </article>`;
  };

  let atual = null;
  const mostra = async (id, foco = false) => {
    if (id === atual) return;
    const cat = cats.find((c) => c.id === id);
    $$(".aba", abas).forEach((b) => {
      const on = b.dataset.cat === id;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      if (on) { movePilula(b); if (foco) b.focus(); grade.setAttribute("aria-labelledby", b.id); }
    });
    secao.dataset.tema = cat.tema;
    aviso.hidden = !cat.maiores18;

    if (motion && atual && !reduz) {
      await motion.animate(grade.children, { opacity: [1, 0], y: [0, 14], scale: [1, .97] }, { duration: .22, delay: motion.stagger(.015) }).finished;
    }
    grade.innerHTML = cat.produtos.map((p) => card(p, cat)).join("");
    if (motion && !reduz) {
      motion.animate(grade.children, { opacity: [0, 1], y: [28, 0], scale: [.96, 1] }, { duration: .55, delay: motion.stagger(.05), easing: [.2, .8, .2, 1] });
    }
    if (atual) track("ver_categoria", { categoria: id });
    atual = id;
  };

  abas.addEventListener("click", (e) => { const b = e.target.closest(".aba"); if (b) mostra(b.dataset.cat); });
  abas.addEventListener("keydown", (e) => {
    const bs = $$(".aba", abas);
    const i = bs.findIndex((b) => b.getAttribute("aria-selected") === "true");
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % bs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + bs.length) % bs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = bs.length - 1;
    if (n !== null) { e.preventDefault(); mostra(bs[n].dataset.cat, true); }
  });
  addEventListener("resize", () => { const b = $(".aba[aria-selected=true]", abas); b && movePilula(b); });
  mostra(cats[0].id);
  // fontes alteram a largura das abas; reposiciona após carregar
  document.fonts?.ready.then(() => { const b = $(".aba[aria-selected=true]", abas); b && movePilula(b); });
}

/* ----------------------------------------------------------- Vídeos */
const player = $("[data-player]");
const playerVideo = $("[data-player-video]");
function abrePlayer(src, poster, rotulo) {
  if (!player.showModal) { window.open(src, "_blank"); return; }
  playerVideo.src = src;
  playerVideo.poster = poster || "";
  player.setAttribute("aria-label", rotulo || "Vídeo");
  player.showModal();
  playerVideo.play().catch(() => {});
  track("assistir_video", { video: src.split("/").pop() });
}
function fechaPlayer() { playerVideo.pause(); playerVideo.removeAttribute("src"); playerVideo.load(); player.close(); }
$("[data-player-fechar]").addEventListener("click", fechaPlayer);
player.addEventListener("click", (e) => { if (e.target === player) fechaPlayer(); });
player.addEventListener("close", () => { playerVideo.pause(); });

// Pré-visualização silenciosa: só toca quando visível (economiza dados e CPU).
const visivel = new IntersectionObserver((ents) => {
  ents.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
      if (!reduz) v.play().catch(() => {});
    } else v.pause();
  });
}, { threshold: 0.35 });

function ligaCardVideo(fig, video, rotulo) {
  visivel.observe(video);
  const abre = () => abrePlayer(video.dataset.src || video.currentSrc, video.poster, rotulo);
  fig.addEventListener("click", abre);
  fig.tabIndex = -1;
}

function montaBastidores() {
  const alvo = $("[data-bastidores]");
  const lista = C.bastidores || [];
  if (!lista.length) { $("#bastidores").hidden = true; return; }
  alvo.innerHTML = lista.map((b, i) => `
    <figure class="reel${b.destaque ? " reel--destaque" : ""}" data-reveal-visual>
      <span class="reel__num">0${i + 1}</span>
      <video muted loop playsinline preload="none" poster="${IMG}${esc(b.poster)}.webp" data-src="${VID}${esc(b.video)}.mp4" aria-label="${esc(b.titulo)}"></video>
      <button class="play" type="button" aria-label="Assistir com som: ${esc(b.titulo)}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button>
      <figcaption><strong>${esc(b.titulo)}</strong><span>${esc(b.legenda)}</span></figcaption>
    </figure>`).join("");
  $$(".reel", alvo).forEach((f, i) => ligaCardVideo(f, $("video", f), lista[i].titulo));
}

function montaExperiencia() {
  $$("[data-video-card]").forEach((f) => ligaCardVideo(f, $("video", f), $("figcaption strong", f)?.textContent));
  const pol = $("[data-polaroids]");
  if (pol) {
    pol.addEventListener("click", () => {
      const topo = pol.lastElementChild;
      if (motion && !reduz) {
        motion.animate(topo, { x: ["0%", "60%"], rotate: [0, 14], opacity: [1, 0] }, { duration: .35 }).finished.then(() => {
          pol.prepend(topo);
          motion.animate(topo, { x: 0, rotate: 0, opacity: 1 }, { duration: .01 });
        });
      } else pol.prepend(topo);
    });
  }
}

function montaDepoimentos() {
  const lista = C.depoimentos || [];
  const secao = $("[data-depoimentos-secao]");
  if (!lista.length) { secao.hidden = true; return; }
  secao.hidden = false;
  const alvo = $("[data-depoimentos]");
  alvo.innerHTML = lista.map((d) => d.tipo === "video" ? `
    <figure class="depo depo--video" data-reveal-visual>
      <video muted loop playsinline preload="none" poster="${IMG}${esc(d.poster)}.webp" data-src="${VID}${esc(d.video)}.mp4" aria-label="Depoimento em vídeo"></video>
      <button class="play" type="button" aria-label="Assistir depoimento com som"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button>
      <figcaption>${esc(d.legenda || "")}</figcaption>
    </figure>` : `
    <figure class="depo depo--texto" data-reveal-visual>
      <blockquote>“${esc(d.texto)}”</blockquote>
      <figcaption>${esc(d.autor || "")}${d.origem ? ` · ${esc(d.origem)}` : ""}</figcaption>
    </figure>`).join("");
  $$(".depo--video", alvo).forEach((f) => ligaCardVideo(f, $("video", f), "Depoimento"));
}

function montaInstagram() {
  const cfg = C.instagram || {};
  const alvo = $("[data-insta]");
  const posts = cfg.posts || [];
  if (!posts.length) { alvo.hidden = true; return; }
  if (cfg.embedOficial) {
    alvo.classList.add("insta-grid--embed");
    alvo.innerHTML = posts.map((p) => `<blockquote class="instagram-media" data-instgrm-permalink="${esc(p.url)}" data-instgrm-version="14" style="max-width:540px;width:100%;margin:0"></blockquote>`).join("");
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
    return;
  }
  const ico = `<svg class="insta-post__ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>`;
  alvo.innerHTML = posts.map((p) => `
    <a class="insta-post" href="${esc(p.url)}" target="_blank" rel="noopener" data-track="abrir_post_instagram" data-stagger-item>
      <img src="${IMG}${esc(p.thumb)}.webp" alt="${esc(p.texto)}" loading="lazy">
      ${ico}<span>${esc(p.texto)}</span>
    </a>`).join("");
  alvo.setAttribute("data-stagger", "");
}

/* ----------------------------------------------------------- Topo / menu */
function ligaTopo() {
  const topo = $("[data-topo]");
  const barra = $("[data-barra]");
  let ultimo = 0;
  const onScroll = () => {
    const y = scrollY;
    topo.classList.toggle("is-solid", y > 20);
    topo.classList.toggle("is-hidden", y > 500 && y > ultimo && !menuAberto());
    barra.classList.toggle("is-on", y > innerHeight * .8);
    ultimo = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const btn = $("[data-menu-btn]");
  const menu = $("[data-menu]");
  const menuAberto = () => btn.getAttribute("aria-expanded") === "true";
  const fecha = () => { btn.setAttribute("aria-expanded", "false"); menu.hidden = true; topo.classList.toggle("is-solid", scrollY > 20); };
  btn.addEventListener("click", () => {
    const abrir = !menuAberto();
    btn.setAttribute("aria-expanded", abrir);
    menu.hidden = !abrir;
    if (abrir) topo.classList.add("is-solid");
  });
  menu.addEventListener("click", (e) => e.target.closest("a") && fecha());
  addEventListener("keydown", (e) => e.key === "Escape" && menuAberto() && fecha());

  // brilho que segue o cursor nos botões
  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest?.(".btn");
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--mx", `${e.clientX - r.left}px`);
    b.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

/* ----------------------------------------------------------- Animações */
function divideTitulos() {
  $$("[data-split]").forEach((el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) { frag.appendChild(document.createTextNode(parte)); return; }
            const w = document.createElement("span");
            w.className = "w";
            w.innerHTML = `<span>${esc(parte)}</span>`;
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  });
}

async function iniciaMotion() {
  if (reduz || /[?&]semanimacao/.test(location.search)) return null;
  try {
    const m = await import("https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm");
    motion = m;
    return m;
  } catch (e) {
    console.warn("Motion indisponível — página segue sem animações.", e);
    return null;
  }
}

/* Revelação ao rolar: CSS + IntersectionObserver, sem depender do CDN.
   Três garantias para nada ficar em branco: observer com limiar 0, conferência
   a cada rolagem e, por fim, um tempo-limite que mostra tudo. */
function iniciaRevelacao() {
  if (reduz || /[?&]semanimacao/.test(location.search) || !("IntersectionObserver" in window)) return;
  const alvos = $$("[data-reveal], [data-reveal-visual], [data-stagger], [data-split]");
  if (!alvos.length) return;

  alvos.forEach((el) => {
    if (el.hasAttribute("data-stagger")) {
      [...el.children].forEach((c, i) => c.style.setProperty("--atraso", Math.min(i * 70, 560) + "ms"));
    }
    if (el.hasAttribute("data-split")) $$(".w > span", el).forEach((s, i) => s.style.setProperty("--i", i));
  });

  const pendentes = new Set(alvos);
  const mostra = (el) => {
    if (!pendentes.delete(el)) return;
    el.classList.add("is-in");
    io.unobserve(el);
    // Depois da entrada, devolve o elemento ao estado natural (hover etc.)
    setTimeout(() => {
      ["data-reveal", "data-reveal-visual", "data-stagger"].forEach((a) => el.removeAttribute(a));
      $$(":scope > *", el).forEach((c) => c.style.removeProperty("--atraso"));
    }, 1600);
  };
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) mostra(e.target); });
  }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

  document.documentElement.classList.add("js-reveal");
  alvos.forEach((el) => io.observe(el));

  const confere = () => {
    const h = innerHeight;
    pendentes.forEach((el) => { if (el.getBoundingClientRect().top < h * .96) mostra(el); });
    if (!pendentes.size) removeEventListener("scroll", aoRolar);
  };
  let agendado = false;
  const aoRolar = () => { if (!agendado) { agendado = true; requestAnimationFrame(() => { agendado = false; confere(); }); } };
  addEventListener("scroll", aoRolar, { passive: true });
  addEventListener("resize", aoRolar, { passive: true });
  requestAnimationFrame(confere);
  // Rede de segurança final: em 8 s, tudo aparece de qualquer jeito.
  setTimeout(() => [...pendentes].forEach(mostra), 8000);
}

function animaPagina(m) {
  const { animate, scroll } = m;

  // Parallax moderado das frutas e do visual do hero
  const hero = $(".hero");
  $$(".fl[data-depth]").forEach((f) => {
    const d = parseFloat(f.dataset.depth);
    scroll(animate(f, { y: [0, -260 * d] }, { easing: "linear" }), { target: hero, offset: ["start start", "end start"] });
  });
  scroll(animate(".hero__reel", { y: [0, -70], rotate: [4, 8] }, { easing: "linear" }), { target: hero, offset: ["start start", "end start"] });
  scroll(animate(".hero__copos", { y: [0, 40], rotate: [-3, -6] }, { easing: "linear" }), { target: hero, offset: ["start start", "end start"] });
  scroll(animate(".hero__texto", { y: [0, 60], opacity: [1, .2] }, { easing: "linear" }), { target: hero, offset: ["start start", "end start"] });

  // Copos "respirando"
  animate(".hero__copos img", { y: [0, -10, 0] }, { duration: 5, repeat: Infinity, easing: "ease-in-out" });

  // Profundidade com o mouse (somente dispositivos com cursor)
  if (matchMedia("(pointer: fine)").matches) {
    const grupo = $(".flutuantes");
    grupo.style.transition = "transform .8s cubic-bezier(.2,.8,.2,1)";
    hero.addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      grupo.style.transform = `translate(${x * 26}px, ${y * 26}px)`;
    });
  }
}

/* ----------------------------------------------------------- Início */
(async function init() {
  carregaAnalytics();
  aplicaContatos();
  ligaTopo();
  divideTitulos();
  // Selo "Powered by Netlify" (plano grátis): a barra do celular sobe para não ficar embaixo dele
  if (document.querySelector('script[src*="/.netlify/scripts/hud"]')) document.documentElement.classList.add("tem-selo");
  // Conteúdo primeiro: nada espera o CDN de animação.
  montaCardapio();
  montaBastidores();
  montaExperiencia();
  montaDepoimentos();
  montaInstagram();
  iniciaRevelacao();
  // Motion fica só com os efeitos extras (parallax e copos "respirando").
  const m = await iniciaMotion();
  if (m) { document.documentElement.classList.add("js-motion"); animaPagina(m); }
})();
