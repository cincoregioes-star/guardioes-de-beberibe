/* Transições entre ilhas: filmes curtos (cerca de 20 s) que contam o trecho da história.
   Usam só a arte 3D do jogo (ilhas, jangada, gaivotas, personagens). Se existir assets/video/transicao-N.mp4 e o número N estiver
   em window.RR_VIDEOS (assets/video/lista.js), o vídeo gerado no Flow toca no lugar da animação, com as mesmas legendas. */
(function () {
  'use strict';
  const NOME_ILHA = ['Morro Branco', 'Centro de Beberibe', 'Sítio Lucas', 'Praia das Fontes e Uruaú', 'Distritos do litoral', 'Distritos do interior'].concat((window.RR_NOVAS || []).map(n => n.nome));
  /* cada filme: [personagens no barco, legendas...] */
  const FILMES = {
    1: { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: [
      'Na falésia, a turma montou o primeiro pedaço do mapa. As cores da areia voltaram a brilhar.',
      'Mas uma névoa cinzenta subiu do mar. Era o Troll do Esquecimento, apagando o nome dos lugares.',
      'O mapa mostrou o próximo caminho: o Centro de Beberibe, onde mora quem cuida da cidade.',
      'A jangada zarpou com os seis amigos e o Sheldon a bordo. No cais, o Orientador Cantadeli já esperava, de braços abertos.'] },
    2: { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: [
      'No Centro, a praça voltou a ter música e as secretarias voltaram a abrir as portas.',
      'Mas o Troll jogou outra névoa: agora ele queria que o povo esquecesse de quem trabalhou a terra.',
      'O mapa brilhou no rumo do Sítio Lucas, onde a casa-grande e a casa de farinha guardam o passado.',
      'A turma toda desembarcou no sítio, e Seu Raimundo acenou da margem: "Venham escutar como a farinha chegava à mesa!"'] },
    3: { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: [
      'No sítio, a turma escutou as histórias de quem plantou, colheu e moeu a mandioca.',
      'A névoa do Troll ficou mais fraca. Cada história lembrada era um pedaço dela que sumia.',
      'Agora o mapa apontava para a água: a Praia das Fontes e a lagoa do Uruaú.',
      'Tico, que conhece a lagoa desde pequeno, foi para a proa da jangada e avisou: "Lá, tudo precisa de cuidado!"'] },
    4: { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: [
      'Água doce nascendo na areia, dunas e lagoa: a turma aprendeu que a natureza também tem memória.',
      'O Troll tentou sujar a praia com lixo e esquecimento, mas a turma limpou cada cantinho.',
      'O mapa agora cruzava o mar, rumo a Parajuru, Sucatinga e Paripueira.',
      'Duda apontou para o cais: "Os pescadores vão ensinar como o vento e a maré mandam por aqui!"'] },
    5: { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: [
      'Com os pescadores, a turma aprendeu a respeitar o vento, a maré e o trabalho de quem vive do mar.',
      'Quase todo o mapa estava de volta. O Troll do Esquecimento, enfraquecido, correu para o interior.',
      'Sobrou um último caminho: Itapeim, Serra do Félix e Forquilha, onde ele se escondeu.',
      'Joaquim foi o primeiro a saltar da jangada: "Falta pouco! Vamos juntar tudo o que a gente aprendeu!"'] }
  };
  (window.RR_NOVAS || []).forEach((N, k) => { FILMES[6 + k] = { quem: ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'], falas: N.film }; });
  window.RR_FILMES = FILMES;

  const css = document.createElement('style');
  css.textContent = `
  #transicao{position:absolute;inset:0;z-index:30;display:none;background:#06142e;overflow:hidden;color:#fff}
  #transicao.on{display:block;animation:fade .4s}
  #transicao .tFundo{position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;animation:tPan 22s ease-in-out forwards}
  @keyframes tPan{from{transform:scale(1.02) translateX(-2%)}to{transform:scale(1.14) translateX(2%)}}
  #transicao .tVideo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
  #transicao .tMar{position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(rgba(20,110,170,0),rgba(20,110,170,.55) 35%,rgba(8,60,120,.85));overflow:hidden}
  #transicao .tOnda{position:absolute;left:-10%;width:120%;height:14px;border-radius:50%;background:rgba(255,255,255,.35);animation:tOnda 3.2s ease-in-out infinite}
  @keyframes tOnda{0%,100%{transform:translateX(-3%)}50%{transform:translateX(3%)}}
  #transicao .tBarco{position:absolute;bottom:14%;left:0;width:min(62vw,470px);animation:tNavega 21s linear forwards}
  @keyframes tNavega{from{transform:translateX(-60%)}to{transform:translateX(calc(100vw + 20%))}}
  #transicao .tBalanco{position:relative;animation:tBalanco 2.6s ease-in-out infinite;transform-origin:50% 90%}
  @keyframes tBalanco{0%,100%{transform:rotate(-2.2deg) translateY(0)}50%{transform:rotate(2.2deg) translateY(-5px)}}
  #transicao .tBalanco>img{display:block;width:100%;height:auto;filter:drop-shadow(0 10px 8px rgba(0,0,0,.4))}
  #transicao .tTrip{position:absolute;left:4%;right:4%;bottom:36%;z-index:2;display:flex;justify-content:center;gap:0;align-items:flex-end}
  #transicao .tTrip img{height:min(15vw,112px);width:auto;margin:0 -2%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.4))}
  #transicao .tTrip img.cao{height:min(9vw,70px)}
  #transicao .tGaivota{position:absolute;top:10%;width:min(26vw,170px);animation:tGaivota 17s linear infinite;opacity:.95}
  @keyframes tGaivota{from{transform:translate(110vw,0)}50%{transform:translate(50vw,-18px)}to{transform:translate(-40vw,8px)}}
  #transicao .tCap{position:absolute;left:0;right:0;top:max(22px,env(safe-area-inset-top));text-align:center;font-family:"Lilita One",inherit;text-shadow:0 3px 0 rgba(0,0,0,.55),0 0 18px rgba(0,0,0,.6);animation:tTitulo 4.6s ease-out forwards;pointer-events:none}
  #transicao .tCap small{display:block;font-size:clamp(14px,3.6vw,20px);letter-spacing:.14em;text-transform:uppercase;color:#ffd34d}
  #transicao .tCap b{display:block;font-size:clamp(28px,8vw,52px);line-height:1.05;margin-top:4px}
  @keyframes tTitulo{0%{opacity:0;transform:translateY(-14px)}12%,70%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
  #transicao .tLegenda{position:absolute;left:0;right:0;bottom:0;padding:18px 18px max(22px,env(safe-area-inset-bottom));background:linear-gradient(rgba(6,20,46,0),rgba(6,20,46,.92) 38%);text-align:center}
  #transicao .tLegenda p{margin:0 auto;max-width:640px;min-height:3.9em;font-weight:800;font-size:clamp(16px,4.3vw,22px);line-height:1.35;text-shadow:0 2px 6px rgba(0,0,0,.7);transition:opacity .5s}
  #transicao .tLegenda p.sai{opacity:0}
  #transicao .tPontos{display:flex;justify-content:center;gap:7px;margin:10px 0 0}
  #transicao .tPontos i{width:26px;height:5px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden;position:relative}
  #transicao .tPontos i.on::after,#transicao .tPontos i.ok::after{content:"";position:absolute;inset:0;background:#ffd34d;transform-origin:left;animation:tBarra var(--d) linear forwards}
  #transicao .tPontos i.ok::after{animation:none}
  @keyframes tBarra{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  #transicao .tPular{position:absolute;right:12px;top:max(12px,env(safe-area-inset-top));z-index:2;border:2px solid #fff;border-radius:14px;background:rgba(0,0,0,.45);color:#fff;font-weight:900;padding:6px 14px;min-height:40px;cursor:pointer}
  #gbHist{position:absolute;z-index:6;left:12px;bottom:calc(max(86px,env(safe-area-inset-bottom) + 86px));border:3px solid #8a5a00;border-radius:16px;background:linear-gradient(#ffe27a,#f0b429);color:#4a2a00;font:900 14px/1.1 inherit;padding:8px 12px;box-shadow:0 4px 0 #8a5a00;cursor:pointer}
  @media (prefers-reduced-motion:reduce){#transicao .tFundo,#transicao .tBarco,#transicao .tGaivota,#transicao .tBalanco{animation:none}#transicao .tBarco{left:30%}}`;
  document.head.appendChild(css);

  const el = document.createElement('div'); el.id = 'transicao'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Transição da história');
  $('historia').parentNode.appendChild(el);

  let timer = null, fim = null, ativo = false;
  function parar() { clearTimeout(timer); timer = null; }
  function encerrar() {
    if (!ativo) return; ativo = false; parar();
    el.classList.remove('on'); el.innerHTML = '';
    if (typeof telaAtual !== 'undefined' && telaAtual !== 'sJogo') tocarMusica('exploracao');
    const f = fim; fim = null; if (f) f();
  }
  /* toca o filme da chegada à ilha i (1 a 5). depois() roda quando acabar ou for pulado. */
  function transicao(i, depois) {
    const F = FILMES[i]; if (!F) { if (depois) depois(); return; }
    ativo = true; fim = depois || null;
    S.cenas = S.cenas || {}; S.cenas['tr' + i] = 1; guardar();
    const AL = window.RR_VIDEO_REUSO || {}, arqV = AL[i] || i, comVideo = (window.RR_VIDEOS || []).includes(i) || !!AL[i];
    const fundo = IMG('ilhas/ilha-' + (i + 1));
    const dur = comVideo ? 3900 : 5200; // ms por legenda
    el.innerHTML =
      (comVideo ? `<video class="tVideo" src="assets/video/transicao-${arqV}.mp4" autoplay playsinline muted></video>` :
        `<img class="tFundo" src="${fundo}" alt="">` +
        `<img class="tGaivota" src="${IMG('mar/gaivotas')}" alt="" style="animation-delay:-4s"><img class="tGaivota" src="${IMG('mar/gaivotas')}" alt="" style="top:19%;width:min(18vw,120px);animation-delay:-11s;animation-duration:23s">` +
        `<div class="tMar">${[8, 30, 52, 74].map((t, k) => `<i class="tOnda" style="top:${t}%;animation-delay:${-k * .7}s;opacity:${.55 - k * .08}"></i>`).join('')}</div>` +
        `<div class="tBarco" style="animation-duration:${(F.falas.length * dur + 800) / 1000}s"><div class="tBalanco"><img src="${IMG('mar/jangada')}" alt=""><div class="tTrip">${F.quem.map(q => `<img${q === 'sheldon' ? ' class="cao"' : ''} src="${persSrc(q)}" alt="">`).join('')}</div></div></div>`) +
      `<div class="tCap"><small>Capítulo ${i + 1}</small><b>${NOME_ILHA[i]}</b></div>` +
      `<button class="tPular" type="button">Pular</button>` +
      `<div class="tLegenda"><p id="tTxt"></p><div class="tPontos">${F.falas.map(() => '<i></i>').join('')}</div></div>`;
    el.classList.add('on'); tocarMusica('menu');
    el.querySelector('.tPular').onclick = () => { som('click'); encerrar(); };
    const txt = el.querySelector('#tTxt'), pts = [...el.querySelectorAll('.tPontos i')];
    let k = 0;
    const passo = () => {
      if (!ativo) return;
      if (k >= F.falas.length) { timer = setTimeout(encerrar, 700); return; }
      txt.classList.remove('sai'); txt.textContent = F.falas[k];
      pts.forEach((p, n) => { p.className = n < k ? 'ok' : n === k ? 'on' : ''; p.style.setProperty('--d', dur + 'ms'); });
      k++; timer = setTimeout(() => { txt.classList.add('sai'); timer = setTimeout(passo, 450); }, dur);
    };
    passo();
    /* toque na legenda avança para a próxima fala */
    el.querySelector('.tLegenda').onclick = () => { if (!ativo) return; parar(); passo(); };
  }
  window.transicao = transicao;

  /* a história das chegadas passa a ser o filme + a conversa curta que já existia */
  const historiaOrig = window.historia;
  window.historia = function (nome, depois) {
    const m = /^dist(\d+)$/.exec(nome || '');
    if (m && FILMES[+m[1]] && !(S.cenas || {})['tr' + m[1]]) return transicao(+m[1], () => historiaOrig(nome, depois));
    return historiaOrig(nome, depois);
  };

  /* quem já passou da ilha e nunca viu o filme: toca uma vez ao voltar ao mapa */
  const ilhaAtual = () => { let i = 0; while (i < INICIO.length - 1 && S.prog >= INICIO[i + 1]) i++; return i; };
  setInterval(() => {
    if (ativo || !S.cenas || !S.cenas.inicio) return;
    const livre = !$('modal').classList.contains('on') && !$('historia').classList.contains('on') && !G && telaAtual === 'sReino';
    if (!livre) return;
    const k = ilhaAtual();
    if (k >= 1 && FILMES[k] && !S.cenas['tr' + k] && S.login === new Date().toLocaleDateString('sv')) transicao(k);
  }, 3000);

  /* botão "História": rever o começo e cada chegada */
  function janelaHistoria() {
    const vistos = Array.from({ length: NOME_ILHA.length - 1 }, (_, n) => n + 1).filter(i => (S.cenas || {})['tr' + i] || ilhaAtual() >= i);
    const linhas = [`<button class="btn" data-a="rv0" style="width:100%;margin:6px 0">O começo: a garrafa e o mapa</button>`]
      .concat(vistos.map(i => `<button class="btn" data-a="rv${i}" style="width:100%;margin:6px 0">Capítulo ${i + 1} · ${NOME_ILHA[i]}</button>`)).join('');
    janela(`<h3>Rever a história</h3><p>Escolha um trecho para assistir de novo.</p>${linhas}`,
      { rib: 'A história', gb: true, acao: a => { const n = /^rv(\d+)$/.exec(a); if (!n) return; fecharJanela(); setTimeout(() => (+n[1] === 0 ? historia('inicio') : transicao(+n[1])), 200); } });
  }
  const bt = document.createElement('button'); bt.id = 'gbHist'; bt.type = 'button'; bt.textContent = 'História';
  bt.onclick = () => { som('click'); janelaHistoria(); };
  document.getElementById('sReino').appendChild(bt);
})();
