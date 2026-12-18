/* =====================================================================
   REINO DO RESPEITO · EFEITOS E TRANSIÇÕES CINEMATOGRÁFICAS
   Nenhuma mudança de tela é seca: sempre há fade, zoom, portal, luz ou cortina,
   com som sincronizado (pasta assets/audio/transitions/).

   RREfx.cobrir(tipo, aoMeio)      cobre a tela, troca o conteúdo no meio e revela de volta
   RREfx.entradaMundo(i, depois)   abertura de capítulo/mundo (cortina + título animado)
   RREfx.chefe(...)                apresentação cinematográfica de um chefe
   RREfx.vitoria()                 explosão de luz e partículas
   RREfx.derrota()                 personagem perde energia e a tela muda
   RREfx.portalSecreto(nome, cb)   portal que se abre ao liberar uma fase secreta
   RREfx.novoNivel(nome, cb)       medalha e recompensa aparecem
   RREfx.gameOver(cb)              fim de jogo
   RREfx.creditos(linhas, cb)      créditos e encerramento
   ===================================================================== */
(function (root) {
  const REDUZ = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const dur = ms => REDUZ() ? Math.min(ms, 60) : ms;
  const esperar = ms => new Promise(r => setTimeout(r, dur(ms)));
  let el = null, cv = null, cx = null, ocupado = false, partic = [], raf = 0;

  function iniciar() {
    if (el) return;
    const app = document.getElementById('app'); if (!app) return;
    el = document.createElement('div'); el.id = 'efx'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="efxCamada" id="efxCamada"></div><canvas id="efxCv"></canvas><div class="efxTexto" id="efxTexto"></div>';
    app.appendChild(el);
    cv = el.querySelector('#efxCv'); cx = cv.getContext('2d');
    /* ao mostrar a camada, apaga qualquer resto antigo e acerta o tamanho da tela de desenho */
    new MutationObserver(() => { if (el.classList.contains('on')) { ajustarCv(); if (!partic.length) limpar(); } }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  const camada = () => document.getElementById('efxCamada');
  const texto = () => document.getElementById('efxTexto');
  function limpar() { if (!cx) return; cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.restore(); }
  function ajustarCv() { if (!cv) return; const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px'; cx.setTransform(d, 0, 0, d, 0, 0); }

  /* ---------- partículas ---------- */
  function particulas(x, y, n, o) {
    iniciar(); ajustarCv(); o = o || {};
    const cores = o.cores || ['#ffe14d', '#fff', '#ffb43a', '#8bf06a', '#7cc4ff', '#ff7ab8'];
    for (let i = 0; i < n; i++) {
      const a = o.cima ? -Math.PI / 2 + (Math.random() - .5) * 2.2 : Math.random() * 6.283, v = (o.vel || 5) * (.4 + Math.random());
      partic.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: (o.raio || 4) * (.6 + Math.random()), g: o.g === undefined ? .12 : o.g, vida: 0, max: (o.vida || 70) * (.6 + Math.random() * .8), cor: cores[i % cores.length], estrela: Math.random() < .45, rot: Math.random() * 6 });
    }
    if (!raf) raf = requestAnimationFrame(passoPart);
  }
  function passoPart() {
    raf = 0; if (!cx) return;
    if (el.getBoundingClientRect().width && Math.abs(cv.clientWidth - el.getBoundingClientRect().width) > 1) ajustarCv();
    limpar();
    partic = partic.filter(p => p.vida < p.max);
    for (const p of partic) {
      p.vida++; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.rot += .15;
      const k = 1 - p.vida / p.max; cx.globalAlpha = Math.max(0, k); cx.fillStyle = p.cor;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
      if (p.estrela) { cx.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.5708, a2 = a + .6283; cx.lineTo(Math.cos(a) * p.r * 1.8, Math.sin(a) * p.r * 1.8); cx.lineTo(Math.cos(a2) * p.r * .8, Math.sin(a2) * p.r * .8); } cx.closePath(); cx.fill(); }
      else { cx.beginPath(); cx.arc(0, 0, p.r, 0, 6.283); cx.fill(); }
      cx.restore();
    }
    cx.globalAlpha = 1;
    if (partic.length) raf = requestAnimationFrame(passoPart); else limpar();
  }
  const centro = () => { const r = el.getBoundingClientRect(); return [r.width / 2, r.height / 2, r.width, r.height]; };

  /* ---------- texto animado: letra por letra ---------- */
  function montarTexto(linhas, opts) {
    opts = opts || {};
    const t = texto();
    t.innerHTML = linhas.map((l, n) => {
      const cls = typeof l === 'string' ? '' : l.cls || ''; const s = typeof l === 'string' ? l : l.t;
      let i = 0;
      const letras = s.split(' ').map(w => `<b class="pal">${[...w].map(ch => `<span style="animation-delay:${(opts.atraso || 0) + n * .35 + (i++) * .035}s">${ch.replace('<', '&lt;')}</span>`).join('')}</b>`).join(' ');
      return `<div class="efxLinha ${cls}">${letras}</div>`;
    }).join('');
    t.className = 'efxTexto on ' + (opts.estilo || '');
  }
  function limparTexto() { const t = texto(); if (t) { t.className = 'efxTexto'; t.innerHTML = ''; } }

  /* ---------- cobrir / revelar ---------- */
  const TIPOS = {
    fade: { cobre: 360, revela: 420 },
    portal: { cobre: 520, revela: 520 },
    luz: { cobre: 260, revela: 700 },
    cortina: { cobre: 460, revela: 520 },
    zoom: { cobre: 420, revela: 520 },
    varre: { cobre: 230, revela: 320 }
  };
  /* tipo: fade | portal | luz | cortina | zoom. aoMeio roda quando a tela está coberta (aí se troca o conteúdo). */
  async function cobrir(tipo, aoMeio, opts) {
    iniciar(); opts = opts || {};
    if (!el || ocupado) { aoMeio && aoMeio(); return; }
    ocupado = true; const T = TIPOS[tipo] || TIPOS.fade, c = camada(), app = document.getElementById('app');
    try {
      if (opts.som !== null) som(opts.som || (tipo === 'portal' ? 'magic' : tipo === 'luz' ? 'especial' : 'whoosh'));
      el.classList.add('on', 'bloqueia'); c.className = 'efxCamada ' + tipo; c.style.opacity = '';
      const ca = T.cobre, rv = T.revela;
      if (tipo === 'zoom') {
        const a = app.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(1.16)', filter: 'brightness(.05)' }], { duration: dur(ca), easing: 'ease-in', fill: 'forwards' });
        await a.finished.catch(() => { });
        aoMeio && aoMeio();
        const b = app.animate([{ transform: 'scale(.9)', filter: 'brightness(.05)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: dur(rv), easing: 'ease-out' });
        a.cancel(); await b.finished.catch(() => { });
      } else if (tipo === 'varre') {
        const a = c.animate([{ clipPath: 'polygon(0 0,0 0,-18% 100%,-18% 100%)', opacity: 1 }, { clipPath: 'polygon(0 0,118% 0,100% 100%,-18% 100%)', opacity: 1 }], { duration: dur(ca), easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
        await a.finished.catch(() => { }); const [x, y] = centro(); particulas(x, y, 22, { vel: 6, g: 0, vida: 36, cores: ['#fff3a0', '#ffd23f', '#ffffff', '#7cc4ff'] });
        aoMeio && aoMeio();
        const b = c.animate([{ clipPath: 'polygon(0 0,118% 0,100% 100%,-18% 100%)', opacity: 1 }, { clipPath: 'polygon(118% 0,118% 0,100% 100%,100% 100%)', opacity: 1 }], { duration: dur(rv), easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
        await b.finished.catch(() => { }); a.cancel(); b.cancel();
      } else if (tipo === 'portal') {
        const a = c.animate([{ clipPath: 'circle(0% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }], { duration: dur(ca), easing: 'cubic-bezier(.5,0,.7,1)', fill: 'forwards' });
        await a.finished.catch(() => { }); const [x, y] = centro(); particulas(x, y, 36, { vel: 6, g: 0, vida: 50, cores: ['#d9c2ff', '#8a5cff', '#ffffff', '#7cc4ff'] });
        aoMeio && aoMeio(); await esperar(120);
        const b = c.animate([{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(150% at 50% 50%)', opacity: 0 }], { duration: dur(rv), fill: 'forwards' });
        await b.finished.catch(() => { }); a.cancel(); b.cancel();
      } else if (tipo === 'cortina') {
        const a = c.animate([{ transform: 'translateY(-101%)' }, { transform: 'translateY(0)' }], { duration: dur(ca), easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
        await a.finished.catch(() => { }); aoMeio && aoMeio(); await esperar(120);
        const b = c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(101%)' }], { duration: dur(rv), easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
        await b.finished.catch(() => { }); a.cancel(); b.cancel();
      } else {
        const a = c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur(ca), fill: 'forwards' });
        await a.finished.catch(() => { });
        if (tipo === 'luz') { const [x, y] = centro(); particulas(x, y, 40, { vel: 8, g: .05 }); }
        aoMeio && aoMeio(); await esperar(tipo === 'luz' ? 80 : 40);
        const b = c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur(rv), fill: 'forwards' });
        await b.finished.catch(() => { }); a.cancel(); b.cancel();
      }
    } catch (e) { try { aoMeio && aoMeio(); } catch (_) { } }
    el.classList.remove('on', 'bloqueia'); c.className = 'efxCamada'; ocupado = false;
  }

  /* quadro cinematográfico com imagem, título e toque para continuar */
  function quadro(o) {
    iniciar(); return new Promise(async resolve => {
      for (let k = 0; ocupado && k < 200; k++) await new Promise(r => setTimeout(r, 50));
      ocupado = true; ajustarCv(); const c = camada(), t = texto(); let fim = false, tm = 0;
      el.classList.add('on', 'bloqueia', 'cena'); c.className = 'efxCamada ' + (o.estilo || 'cinema');
      c.innerHTML = (o.img ? `<img class="efxImg ${o.imgCls || ''}" src="${o.img}" alt=""${o.imgFiltro ? ` style="filter:${o.imgFiltro}"` : ''}>` : '') + '<i class="efxVinheta"></i>';
      c.style.opacity = '1'; el.style.opacity = '0';
      const ap = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur(450), fill: 'forwards' }); await ap.finished.catch(() => { }); el.style.opacity = '1'; ap.cancel();
      if (o.som) som(o.som); if (o.voz) setTimeout(() => voz(o.voz, true), 300);
      montarTexto(o.linhas || [], { estilo: o.textoEstilo, atraso: .25 });
      if (o.particulas) { const [x, y] = centro(); particulas(x, y, o.particulas, o.partOpts); if (o.rajadas) for (let k = 1; k <= o.rajadas; k++) setTimeout(() => { const [x2, y2] = centro(); particulas(x2 + (Math.random() - .5) * 200, y2 + (Math.random() - .5) * 200, 20, o.partOpts); }, k * 700); }
      const sair = async () => {
        if (fim) return; fim = true; clearTimeout(tm); el.removeEventListener('pointerdown', sair);
        const sa = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur(450), fill: 'forwards' }); await sa.finished.catch(() => { });
        sa.cancel(); limparTexto(); c.innerHTML = ''; c.className = 'efxCamada'; c.style.opacity = ''; el.style.opacity = ''; el.classList.remove('on', 'bloqueia', 'cena'); ocupado = false;
        try { o.depois && o.depois(); } catch (e) { console.error(e); } resolve();
      };
      setTimeout(() => el.addEventListener('pointerdown', sair), dur(o.travar || 900));
      tm = setTimeout(sair, dur(o.tempo || 3600));
    });
  }

  /* ---------- eventos do jogo ---------- */
  /* Início: logo animada e entrada no cenário */
  function intro(depois) {
    return quadro({ estilo: 'intro', som: 'intro', voz: null, img: 'assets/img/interface/logo.webp', imgCls: 'logoIntro', linhas: [{ t: 'Idealização: Prof. Carlos André Tavares de Lima', cls: 'peq' }], particulas: 50, rajadas: 2, partOpts: { vel: 6, g: .02, vida: 90 }, tempo: 3400, travar: 700, depois });
  }
  /* Entrada de cada mundo: título do capítulo, tema e objetivo */
  function entradaMundo(i, depois) {
    return cobrir('varre', depois, { som: 'ilha' });
  }
  /* Apresentação cinematográfica do chefe */
  function chefe(nome, sub, depois, opts) {
    opts = opts || {};
    return quadro({
      estilo: 'chefe', som: 'boss-intro', img: opts.img || 'assets/img/personagens/troll-corpo.webp', imgCls: 'chefeImg', imgFiltro: opts.filtro,
      linhas: [{ t: opts.final ? 'BATALHA FINAL' : 'CHEFE', cls: 'peq verm' }, { t: nome, cls: 'gde verm' }, { t: sub || '', cls: 'med' }],
      particulas: 30, rajadas: 3, partOpts: { vel: 7, g: .1, vida: 60, cores: ['#ff3b30', '#ff9b2f', '#2a0a3a', '#ffffff'] }, tempo: 4200, travar: 1000, depois
    });
  }
  /* Vitória: explosão de luz e partículas (não cobre a tela) */
  function vitoria() {
    iniciar(); if (!el) return; ajustarCv();
    const c = camada(); el.classList.add('on'); c.className = 'efxCamada luzBurst'; c.style.opacity = '';
    const a = c.animate([{ opacity: .95, transform: 'scale(.2)' }, { opacity: 0, transform: 'scale(2.4)' }], { duration: dur(900), easing: 'ease-out', fill: 'forwards' });
    const [x, y, w, h] = centro(); particulas(x, y * .8, 70, { vel: 9, g: .09, vida: 90 });
    for (let k = 1; k <= 3; k++) setTimeout(() => particulas(w * (.2 + .3 * Math.random() + k * .1), h * (.25 + Math.random() * .25), 28, { vel: 6, g: .08 }), k * 350);
    a.finished.then(() => { a.cancel(); if (!ocupado) { c.className = 'efxCamada'; el.classList.remove('on'); } }).catch(() => { });
    setTimeout(() => { if (!ocupado && !partic.length) el.classList.remove('on'); }, dur(2600));
  }
  /* Derrota: o herói perde energia, a tela treme, fica vermelha e desbota */
  async function derrota(aoMeio) {
    iniciar(); const app = document.getElementById('app'); som('derrota');
    try {
      const a = app.animate([{ transform: 'translateX(0)', filter: 'none' }, { transform: 'translateX(-12px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(5px)', filter: 'grayscale(.9) brightness(.7) sepia(.4) hue-rotate(-30deg)' }, { transform: 'translateX(0)', filter: 'grayscale(.9) brightness(.65) sepia(.4) hue-rotate(-30deg)' }], { duration: dur(900), fill: 'forwards' });
      await a.finished.catch(() => { });
      aoMeio && aoMeio();
      const b = app.animate([{ filter: 'grayscale(.9) brightness(.65)' }, { filter: 'none' }], { duration: dur(500) }); a.cancel(); await b.finished.catch(() => { });
    } catch (e) { aoMeio && aoMeio(); }
  }
  /* Fase secreta/bônus: portal se abre */
  function portalSecreto(titulo, sub, depois) {
    return quadro({ estilo: 'portal', som: 'magic', voz: 'novo-nivel-desbloqueado', linhas: [{ t: 'Portal secreto aberto!', cls: 'peq' }, { t: titulo, cls: 'gde' }, { t: sub || '', cls: 'med' }], particulas: 60, rajadas: 3, partOpts: { vel: 5, g: -.01, vida: 100, cores: ['#d9c2ff', '#8a5cff', '#ffffff', '#7cc4ff'] }, tempo: 3600, travar: 900, depois });
  }
  /* Novo nível: medalha e recompensa */
  function novoNivel(titulo, sub, depois) {
    return quadro({ estilo: 'nivel', som: 'levelup', voz: 'novo-nivel-desbloqueado', linhas: [{ t: '🏅', cls: 'medalha' }, { t: 'Novo título!', cls: 'peq' }, { t: titulo, cls: 'gde' }, { t: sub || '', cls: 'med' }], particulas: 50, rajadas: 2, tempo: 3400, travar: 900, depois });
  }
  /* Game over */
  function gameOver(depois, sub) {
    return quadro({ estilo: 'gameover', som: 'gameover', voz: 'game-over', linhas: [{ t: 'GAME OVER', cls: 'gde verm' }, { t: sub || 'Toda pessoa merece uma nova chance.', cls: 'med' }], tempo: 4200, travar: 1200, depois });
  }
  /* Créditos e encerramento */
  function creditos(linhas, depois) {
    iniciar(); return new Promise(async resolve => {
      for (let k = 0; ocupado && k < 200; k++) await new Promise(r => setTimeout(r, 50));
      ocupado = true; ajustarCv();
      const c = camada(); el.classList.add('on', 'bloqueia', 'cena'); c.className = 'efxCamada creditos'; c.style.opacity = '1'; el.style.opacity = '0';
      const ap = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur(800), fill: 'forwards' }); await ap.finished.catch(() => { }); el.style.opacity = '1'; ap.cancel();
      som('ending'); voz('voce-venceu', true); tocarMusica('encerramento');
      c.innerHTML = '<img class="efxImg zoomLento" src="assets/img/cenas/10-festival.webp" alt=""><i class="efxVinheta"></i><div class="credRolo" id="credRolo">' + linhas.map(l => typeof l === 'string' ? `<p>${l}</p>` : `<${l.h || 'h3'}>${l.t}</${l.h || 'h3'}>`).join('') + '<button class="btn" id="credFim">Voltar ao reino</button></div>';
      const rolo = document.getElementById('credRolo'); const h = rolo.scrollHeight, alt = el.clientHeight;
      const rol = rolo.animate([{ transform: `translateY(${alt}px)` }, { transform: `translateY(${-(h) + alt * .55}px)` }], { duration: dur(Math.max(16000, h * 28)), fill: 'forwards', easing: 'linear' });
      for (let k = 0; k < 8; k++) setTimeout(() => { if (ocupado) { const [x, y, w, hh] = centro(); particulas(Math.random() * w, hh * .4 * Math.random() + 40, 22, { vel: 5, g: .07 }); } }, 1200 + k * 1800);
      const sair = async () => {
        document.getElementById('credFim') && (document.getElementById('credFim').onclick = null); rol.cancel();
        const sa = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur(500), fill: 'forwards' }); await sa.finished.catch(() => { }); sa.cancel();
        c.innerHTML = ''; c.className = 'efxCamada'; c.style.opacity = ''; el.style.opacity = ''; el.classList.remove('on', 'bloqueia', 'cena'); ocupado = false;
        try { depois && depois(); } catch (e) { console.error(e); } resolve();
      };
      rol.onfinish = () => { const b = document.getElementById('credFim'); if (b) b.classList.add('pulsa'); };
      document.getElementById('credFim').onclick = () => { som('click'); sair(); };
      setTimeout(() => el.addEventListener('dblclick', sair), 800);
    });
  }
  /* mensagem curta sobre a tela (ex.: "Combo!") sem bloquear o jogo */
  function pop(txt, cls) {
    iniciar(); if (!el) return; const d = document.createElement('div'); d.className = 'efxPop ' + (cls || ''); d.textContent = txt; el.appendChild(d); el.classList.add('on');
    d.addEventListener('animationend', () => { d.remove(); if (!ocupado && !el.querySelector('.efxPop') && !partic.length) el.classList.remove('on'); });
  }

  root.RREfx = { cobrir, quadro, intro, entradaMundo, chefe, vitoria, derrota, portalSecreto, novoNivel, gameOver, creditos, particulas, pop, ocupado: () => ocupado, iniciar };
  addEventListener('resize', () => { if (el && el.classList.contains('on')) ajustarCv(); });
})(window);
