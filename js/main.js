/* =====================================================================
   GABRIEL TOUR — comportamento da página
   (os textos e dados ficam em js/config.js)
   ===================================================================== */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var PASSEIOS = (window.PASSEIOS || []).filter(function (p) { return p.ativo; });

  /* ---------- utilidades ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icone(nome) {
    return '<svg class="ic" aria-hidden="true"><use href="#i-' + nome + '"/></svg>';
  }

  /* Origem do contato: ?origem=anuncio na URL, senão a padrão do config */
  var origem = new URLSearchParams(location.search).get('origem') || SITE.origemPadrao || 'site';

  /* ---------- WhatsApp ---------- */
  function mensagem(tipo, passeio) {
    var texto;
    if (tipo === 'passeio' && passeio) texto = SITE.mensagemPasseio.replace('{passeio}', passeio);
    else if (tipo === 'grupo') texto = SITE.mensagemGrupo;
    else if (tipo === 'duvida') texto = SITE.mensagemDuvida;
    else texto = SITE.mensagemGeral;
    return texto + '\n\n(via ' + origem + ')';
  }

  function linkWhatsApp(tipo, passeio) {
    var numero = (SITE.whatsapp || '').replace(/\D/g, '');
    var base = numero ? 'https://wa.me/' + numero : 'https://api.whatsapp.com/send';
    return base + '?text=' + encodeURIComponent(mensagem(tipo, passeio));
  }

  function ligarBotoesWhatsApp(raiz) {
    (raiz || document).querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = linkWhatsApp(a.dataset.wa, a.dataset.passeio);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* Medição de cliques (GA4 / Meta Pixel, se instalados) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-wa]');
    if (!a) return;
    var dados = { local: a.dataset.cta || 'outro', passeio: a.dataset.passeio || 'geral' };
    if (window.gtag) window.gtag('event', 'click_whatsapp', dados);
    if (window.fbq) window.fbq('track', 'Contact', dados);
    (window.dataLayer = window.dataLayer || []).push({ event: 'click_whatsapp', cta: dados.local, passeio: dados.passeio });
  });

  /* ---------- Fotos: se o arquivo não existir, mostra a arte de espera ---------- */
  function prepararMidia(raiz) {
    (raiz || document).querySelectorAll('[data-media]').forEach(function (box) {
      var img = box.querySelector('img');
      if (!img) return;
      function falhou() { box.classList.add('sem-foto'); }
      function ok() { box.classList.add('com-foto'); }
      if (img.complete) { img.naturalWidth ? ok() : falhou(); }
      else { img.addEventListener('load', ok); img.addEventListener('error', falhou); }
    });
  }

  /* ---------- Vídeo do topo: mostra só quando estiver tocando ---------- */
  function videoTopo() {
    var video = document.querySelector('.hero__video');
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.pause(); return; }
    video.muted = true; // o iPhone só deixa tocar sozinho se o vídeo estiver mudo
    video.addEventListener('playing', function () { video.classList.add('tocando'); });
    function tocar() {
      var tentativa = video.play();
      if (tentativa && tentativa.catch) tentativa.catch(function () { /* bloqueado: fica a foto de capa */ });
    }
    tocar();
    // Modo de economia de bateria (iPhone) e economia de dados (Android) bloqueiam o autoplay.
    // Nesses casos, o vídeo começa no primeiro toque da pessoa na tela.
    ['touchend', 'click'].forEach(function (evento) {
      document.addEventListener(evento, function () { if (video.paused) tocar(); }, { once: true, passive: true });
    });
  }

  /* ---------- Cards de passeios ---------- */
  function infoConfirmada(rotulo, valor, ic) {
    return valor ? '<li>' + icone(ic) + '<span><b>' + rotulo + '</b> ' + esc(valor) + '</span></li>' : '';
  }

  function cardPasseio(p, i) {
    var confirmadas = infoConfirmada('Duração:', p.duracao, 'clock') + infoConfirmada('Valor:', p.preco, 'tag');
    var faltaInfo = !p.duracao || !p.preco;
    return '' +
      '<article class="card reveal" id="' + esc(p.id) + '" style="--i:' + i + '">' +
        '<figure class="card__foto" data-media data-tema="' + esc(p.tema) + '" data-label="' + esc(p.nome) + '">' +
          '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + ' em Morro de São Paulo" loading="lazy" decoding="async" width="800" height="500">' +
          (p.selo ? '<span class="card__selo">' + esc(p.selo) + '</span>' : '') +
          '<span class="card__tipo">' + icone(p.icone) + esc(p.tipo) + '</span>' +
        '</figure>' +
        '<div class="card__corpo">' +
          '<h3>' + esc(p.nome) + '</h3>' +
          '<p class="card__desc">' + esc(p.descricao) + '</p>' +
          '<ul class="card__destaques">' + p.destaques.map(function (d) { return '<li>' + icone('check') + esc(d) + '</li>'; }).join('') + '</ul>' +
          (p.inclui ? '<p class="card__inclui"><b>Inclui:</b> ' + esc(p.inclui) + '</p>' : '') +
          '<div class="card__acoes">' +
            (confirmadas ? '<ul class="card__info">' + confirmadas + '</ul>' : '') +
            (faltaInfo ? '<p class="card__consulta">' + icone('calendar') + 'Datas e valores direto com o Gabriel</p>' : '') +
            '<a href="#" class="btn btn--cta btn--bloco" data-wa="passeio" data-passeio="' + esc(p.nome) + '" data-cta="card-' + esc(p.id) + '">' +
              icone('whatsapp') + ' Reservar<span class="sr"> ' + esc(p.nome) + '</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function montarPasseios() {
    var lista = document.getElementById('lista-passeios');
    if (lista) lista.innerHTML = PASSEIOS.map(cardPasseio).join('');
    var rod = document.getElementById('rodape-passeios');
    if (rod) rod.innerHTML = PASSEIOS.map(function (p) { return '<li><a href="#' + esc(p.id) + '">' + esc(p.nome) + '</a></li>'; }).join('');
  }

  /* ---------- Galeria ---------- */
  function montarGaleria() {
    var el = document.getElementById('lista-galeria');
    if (!el) return;
    el.innerHTML = (window.GALERIA || []).map(function (g, i) {
      return '<figure class="galeria__item reveal' + (g.grande ? ' galeria__item--grande' : '') + '" data-media data-tema="' + esc(g.tema) + '" data-label="' + esc(g.legenda) + '" style="--i:' + i + '">' +
        '<img src="' + esc(g.foto) + '" alt="' + esc(g.alt) + '" loading="lazy" decoding="async">' +
        (g.video ? '<video class="galeria__video" src="' + esc(g.video) + '" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' : '') +
        '<figcaption>' + esc(g.legenda) + '</figcaption></figure>';
    }).join('');
  }

  /* ---------- Vídeos da galeria: tocam só enquanto aparecem na tela ---------- */
  function videosGaleria() {
    var videos = document.querySelectorAll('.galeria__video');
    if (!videos.length || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var naTela = new Set();
    function tocar(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    videos.forEach(function (v) {
      v.muted = true;
      v.addEventListener('playing', function () { v.classList.add('tocando'); });
    });
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { naTela.add(e.target); tocar(e.target); }
        else { naTela.delete(e.target); e.target.pause(); }
      });
    }, { threshold: 0.25 });
    videos.forEach(function (v) { observador.observe(v); });
    // Economia de bateria/dados: se o autoplay for bloqueado, toca no primeiro toque na tela
    ['touchend', 'click'].forEach(function (evento) {
      document.addEventListener(evento, function () { naTela.forEach(tocar); }, { once: true, passive: true });
    });
  }

  /* ---------- Depoimentos ---------- */
  function montarDepoimentos() {
    var el = document.getElementById('lista-depoimentos');
    if (!el) return;
    el.innerHTML = (window.DEPOIMENTOS || []).map(function (d, i) {
      var inicial = d.autor.charAt(0).toUpperCase();
      return '<blockquote class="depo reveal" style="--i:' + i + '">' +
        icone('quote') +
        '<p>' + esc(d.texto) + '</p>' +
        '<footer><span class="depo__avatar" aria-hidden="true">' + esc(inicial) + '</span>' +
        '<span><cite>@' + esc(d.autor) + '</cite><small>' + esc(d.contexto) + '</small></span>' +
        (d.link ? '<a class="depo__link" href="' + esc(d.link) + '" target="_blank" rel="noopener" aria-label="Ver comentário de @' + esc(d.autor) + ' no Instagram">' + icone('insta') + '</a>' : '') +
        '</footer></blockquote>';
    }).join('');
  }

  /* ---------- FAQ (details/summary = acessível sem JS extra) ---------- */
  function montarFAQ() {
    var el = document.getElementById('lista-faq');
    if (!el) return;
    el.innerHTML = (window.FAQ || []).map(function (f, i) {
      return '<details class="faq__item"' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.p) + '<span class="faq__sinal" aria-hidden="true"></span></summary><p>' + esc(f.r) + '</p></details>';
    }).join('');
  }

  /* ---------- Header muda ao rolar ---------- */
  function header() {
    var topo = document.getElementById('topo');
    function onScroll() { topo.classList.toggle('topo--solido', window.scrollY > 24); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Botão flutuante: some no hero e no CTA final ---------- */
  function flutuante() {
    var btn = document.querySelector('.flutuante');
    var alvos = [document.querySelector('.hero'), document.getElementById('reservar')];
    if (!btn || !('IntersectionObserver' in window)) { if (btn) btn.classList.add('visivel'); return; }
    var visiveis = new Set();
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target); });
      btn.classList.toggle('visivel', visiveis.size === 0);
    }, { threshold: 0.25 });
    alvos.forEach(function (a) { if (a) io.observe(a); });
  }

  /* ---------- Animação de entrada (respeita "reduzir movimento") ---------- */
  function revelar() {
    var itens = document.querySelectorAll('.reveal');
    var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduz || !('IntersectionObserver' in window)) { itens.forEach(function (el) { el.classList.add('visto'); }); return; }
    document.documentElement.classList.add('anima');
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    itens.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Início ---------- */
  montarPasseios();
  montarGaleria();
  montarDepoimentos();
  montarFAQ();
  ligarBotoesWhatsApp();
  prepararMidia();
  videoTopo();
  videosGaleria();
  header();
  flutuante();
  revelar();
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  if (!SITE.whatsapp) {
    console.warn('[Gabriel Tour] Número do WhatsApp ainda não configurado em js/config.js (SITE.whatsapp).');
  }
})();
