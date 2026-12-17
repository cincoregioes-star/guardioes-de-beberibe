/* =====================================================================
   GUARDIÕES DE BEBERIBE · Missão Morro Branco
   História, textos, álbum de figurinhas e missões. Carrega por cima do motor do jogo.
   ===================================================================== */
(function () {
  const NOMES = ['Mirante das Falésias', 'Casa da Areia Colorida', 'Porto das Jangadas', 'Casa das Labirinteiras', 'Praça da Praia Limpa', 'Casa dos Guardiões'];
  ILHAS[0].cons.forEach((c, i) => { if (NOMES[i]) c[0] = NOMES[i]; });
  const txtLugar = [
    'Do alto, dá para ver o mar e as cores da areia. As falésias são um patrimônio de Beberibe: a gente olha, fotografa e não raspa.',
    'Aqui a areia vira desenho dentro da garrafa. É trabalho de artesão, aprendido com paciência.',
    'A jangada é a casa de trabalho do pescador. Quem escuta um jangadeiro aprende sobre vento, maré e coragem.',
    'O labirinto é um bordado feito fio por fio. Cada peça guarda horas de vida de uma mulher da comunidade.',
    'Praia limpa é responsabilidade de todo mundo: de quem mora, de quem visita e de quem trabalha aqui.',
    'Ser guardião é conhecer o lugar, escutar quem chegou antes e cuidar do que é de todos.'
  ];
  NOMES.forEach((n, i) => { LUGARES[n] = [txtLugar[i]]; });
  ELOGIOS.splice(0, ELOGIOS.length, 'Boa!', 'Muito bem!', 'Arretado!', 'Que equipe!', 'Eita, coisa linda!', 'Guardião em ação!', 'Excelente!');
  TITULOS.splice(0, TITULOS.length, [0, 'Curioso'], [2, 'Explorador'], [4, 'Aprendiz de Guardião'], [6, 'Guardião de Morro Branco']);

  /* ---------- história ---------- */
  const f = (quem, q, texto) => fala('ilha-1', quem, q, texto);
  Object.keys(CENAS).forEach(k => { delete CENAS[k]; });
  CENAS.inicio = [
    f(['leo', 'lucia'], 'leo', 'Vó, por que as falésias de Morro Branco têm tantas cores?'),
    f(['leo', 'lucia'], 'lucia', 'Ah, meu filho... Eu sabia muitas histórias sobre elas. Mas um tal de Troll do Esquecimento anda por aqui, e quando ninguém pergunta, as histórias vão sumindo.'),
    f(['leo', 'lucia'], 'leo', 'Então eu vou perguntar! E vou chamar minha turma inteira.'),
    f(['bia', 'leo', 'davi'], 'bia', 'Três missões: conhecer o nosso lugar, escutar quem chegou antes e cuidar do que é de todos. Bora ser Guardiões de Beberibe!')
  ];
  CENAS.batalha = [f(['davi', 'trolinho', 'leo'], 'trolinho', 'Pra que perguntar coisa velha para gente velha? Deixa isso pra lá... deixa tudo sumir...'),
                   f(['davi', 'trolinho', 'leo'], 'leo', 'O que a gente escuta, a gente não esquece. Junte as peças de Escuta!')];
  CENAS.final = [f(['leo', 'lucia'], 'lucia', 'Você perguntou, Léo. E eu lembrei de tudo.'),
                 f(['bia', 'leo', 'davi'], 'leo', 'Morro Branco está a salvo. Agora falta a parte de verdade: abrir o Álbum e cumprir as missões fora da tela.')];
  [CENA_ANTES, CENA_APOS].forEach(o => Object.keys(o).forEach(k => { delete o[k]; }));
  CENA_APOS[NF - 1] = 'final';
  Object.assign(CAPITULOS[0], { nome: 'Morro Branco', intro: 'Léo e a turma descobrem que o lugar onde vivem tem histórias que podem sumir.', personagens: ['leo', 'bia', 'davi', 'lucia'], desafios: 'Falésias, areia colorida, jangadas, labirinto e praia limpa', recompensa: 'Certificado de Guardião(ã) de Beberibe', encerramento: 'As histórias voltaram. Agora é cumprir as missões do Álbum.', gancho: 'Outras regiões de Beberibe esperam pelos guardiões.' });
  CREDITOS.splice(0, CREDITOS.length,
    { t: 'GUARDIÕES DE BEBERIBE', h: 'h2' }, { t: 'Missão Morro Branco', h: 'h4' },
    { t: 'Idealização e projeto pedagógico', h: 'h4' }, 'Prof. Carlos André Tavares de Lima',
    { t: 'Uma mensagem', h: 'h4' }, 'Conhecer, escutar e cuidar.', 'Todo mundo pode ser guardião do seu lugar.',
    { t: 'Protótipo feito sobre o motor do Reino do Respeito · Edição Aventura.', h: 'h5' });

  /* ---------- álbum e missões ---------- */
  const FIGS = [['🏜️', 'As falésias'], ['🏺', 'Areia na garrafa'], ['⛵', 'A jangada'], ['🧵', 'O labirinto'], ['🐚', 'Praia limpa'], ['👵🏽', 'A memória']];
  const QUIZ = [
    ['Por que Morro Branco é conhecido no Brasil inteiro?', ['Pelas falésias de areias coloridas', 'Pela neve no inverno', 'Pelos prédios altos'], 0],
    ['Como se chama o bordado tradicional feito por mulheres da região?', ['Crochê de ferro', 'Labirinto', 'Mosaico'], 1],
    ['O que move uma jangada tradicional?', ['Motor de avião', 'Trilhos', 'O vento na vela'], 2],
    ['O que um guardião faz nas falésias?', ['Raspa para levar areia para casa', 'Admira e ajuda a preservar', 'Escreve o nome na parede'], 1]
  ];
  S.missoes = S.missoes || {};
  const M = S.missoes, limpa = t => String(t || '').replace(/[&<>"']/g, '');
  const tudo = () => S.prog >= NF && M.conhecer && M.escutar && M.cuidar;
  function album() {
    const fig = FIGS.map(([e, n], i) => `<div class="gbFig${S.prog > i ? ' on' : ''}">${S.prog > i ? `<img src="assets/img/figurinhas/${i + 1}.webp" alt="">` : '<span>?</span>'}<small>${S.prog > i ? n : 'Fase ' + (i + 1)}</small></div>`).join('');
    const mis = (k, ic, t, d) => `<button class="gbMis${M[k] ? ' ok' : ''}" data-a="${k}"><span>${M[k] ? '✅' : ic}</span><div><b>${t}</b><small>${d}</small></div></button>`;
    janela(`<h3>Meu Álbum</h3><div class="gbFigs">${fig}</div><p style="margin:10px 0 6px;font-weight:900">Missões do guardião</p>
      ${mis('conhecer', '🔎', 'Conhecer', 'Acerte o quiz de Morro Branco')}
      ${mis('escutar', '👂🏽', 'Escutar', 'Converse com uma pessoa mais velha')}
      ${mis('cuidar', '🌱', 'Cuidar', 'Faça uma ação de cuidado')}
      <div class="botoes"><button class="btn" data-a="cert" ${tudo() ? '' : 'disabled'}>${tudo() ? 'Ver meu certificado' : 'Certificado: falta completar'}</button></div>`,
      { rib: 'Álbum', acao: a => { if (a === 'conhecer') quiz(0); else if (a === 'escutar') escutar(); else if (a === 'cuidar') cuidar(); else if (a === 'cert' && tudo()) certificado(); } });
  }
  function quiz(n, aviso) {
    if (n >= QUIZ.length) { M.conhecer = 1; guardar(); album(); toast('Missão Conhecer cumprida!'); return; }
    const [p, ops, c] = QUIZ[n];
    janela(`<h3>Pergunta ${n + 1} de ${QUIZ.length}</h3>${aviso ? `<p style="color:#b3261e;font-weight:900">${aviso}</p>` : ''}<p>${p}</p><div class="gbOps">${ops.map((o, i) => `<button class="gbMis" data-a="${i}"><div><b>${o}</b></div></button>`).join('')}</div>`,
      { rib: 'Conhecer', acao: a => { if (a === '0' || a === '1' || a === '2') { +a === c ? quiz(n + 1) : quiz(n, 'Quase! Tente outra resposta.'); } } });
  }
  function escutar() {
    janela(`<h3>Escutar</h3><p>Com um adulto por perto, converse com uma avó, um pescador, uma labirinteira ou um vizinho antigo. Pergunte:<br><b>Como era aqui quando você era criança?</b></p>
      <textarea id="gbTxt" rows="4" maxlength="600" placeholder="Escreva o que você aprendeu...">${limpa(M.escutaTxt)}</textarea><p style="font-size:12.5px">Não escreva nome completo, telefone ou endereço. O texto fica só neste aparelho.</p>
      <div class="botoes"><button class="btn" data-a="ok">Guardar a história</button></div>`,
      { rib: 'Escutar', acao: a => { if (a !== 'ok') return; const t = $('gbTxt').value.trim(); if (t.length < 20) { toast('Conte um pouco mais do que você ouviu.'); return; } M.escutaTxt = t; M.escutar = 1; guardar(); album(); toast('Missão Escutar cumprida!'); } });
  }
  function cuidar() {
    janela(`<h3>Cuidar</h3><p>Escolha uma ação e faça com a turma ou a família, sempre com um adulto:</p><div class="gbOps">${['Recolher lixo da praia ou da praça', 'Plantar e regar uma muda', 'Fazer um cartaz sobre o nosso lugar', 'Visitar a Biblioteca Pública e ler sobre Beberibe'].map(o => `<button class="gbMis" data-a="c"><div><b>${o}</b></div></button>`).join('')}</div><p style="font-size:12.5px">Toque na ação só depois que ela for feita e o professor ou responsável confirmar.</p>`,
      { rib: 'Cuidar', acao: a => { if (a === 'c') { M.cuidar = 1; guardar(); album(); toast('Missão Cuidar cumprida!'); } } });
  }
  certificado = function () {
    if (!tudo()) { album(); return; }
    janela(`<div class="cert"><p style="margin:0;font-weight:900;color:#8a5a00">Certificado</p><h3 class="t" style="font-size:27px">Guardião(ã) de Beberibe</h3>
      <input id="certNome" value="${limpa(S.cert)}" placeholder="Digite seu nome" aria-label="Seu nome" maxlength="40">
      <p>completou a <b>Missão Morro Branco</b>: conheceu o seu lugar, escutou quem chegou antes e cuidou do que é de todos.</p>
      <p style="font-size:13px;color:#24365f">Guardiões de Beberibe · Prof. Carlos André Tavares de Lima</p></div>
      <div class="botoes"><button class="btn" data-a="ok">Guardar meu nome</button></div>`,
      { rib: 'Parabéns!', ribCor: 'verde', acao: a => { if (a === 'ok') { S.cert = $('certNome').value.trim(); guardar(); fecharJanela(); toast('Certificado guardado!'); } } });
    festaFogos(45);
  };
  const css = document.createElement('style');
  css.textContent = `#sAbertura{background:url("assets/img/interface/abertura.webp") center bottom/cover !important}@media (orientation:portrait){#sAbertura{justify-content:space-between !important}}@media (orientation:landscape){#sAbertura{background-position:center 58% !important}}#heroIlha{visibility:hidden}
  #gbAlbum{position:absolute;right:10px;top:132px;z-index:6;width:74px;padding:8px 2px 6px;border-radius:20px;border:3px solid #ffc629;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-weight:900;font-size:13px;box-shadow:0 5px 0 #7a2e0e;cursor:pointer}
  #gbAlbum span{display:block;font-size:34px;line-height:1.1}
  .gbFigs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .gbFig{aspect-ratio:3/4;border-radius:14px;border:2px dashed #c9a46a;background:#f3e6c8;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#9b7b45}
  .gbFig.on{border:3px solid #ffc629;background:linear-gradient(#bfe6ff,#ffe9b8);color:#5a2a0a;box-shadow:0 3px 8px rgba(0,0,0,.18)}
  .gbFig{overflow:hidden;position:relative}.gbFig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.gbFig.on small{position:absolute;left:0;right:0;bottom:0;background:rgba(255,248,230,.92)}.gbFig span{font-size:38px;line-height:1.1}.gbFig small{font-weight:900;font-size:11px;text-align:center;padding:4px}
  .gbMis{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:6px 0;padding:9px 10px;border-radius:14px;border:2px solid #e3c995;background:#fff;color:#24365f;font:inherit;cursor:pointer}
  .gbMis.ok{background:#e6f6e6;border-color:#43b95a}.gbMis>span{font-size:26px}.gbMis b{display:block}.gbMis small{font-size:12px}
  #gbTxt{box-sizing:border-box;width:100%;border-radius:14px;border:2px solid #e3c995;padding:10px;font:inherit;user-select:text;-webkit-user-select:text}`;
  document.head.appendChild(css);
  const bt = document.createElement('button'); bt.id = 'gbAlbum'; bt.innerHTML = '<span>📒</span>Álbum';
  bt.onclick = () => { som('click'); album(); };
  document.getElementById('sReino').appendChild(bt);
  /* toque em qualquer lugar: encerra a leitura da fase e começa o jogo; na história, avança a cena */
  $('modal').addEventListener('click', e => {
    if (!$('mCard').classList.contains('preCard')) return;
    if (e.target.closest('[data-a="pre"],[data-a="fechar"],[data-a="jogar"]')) return;
    const j = $('mCard').querySelector('[data-a="jogar"]'); if (j) j.click();
  });
  $('modal').addEventListener('click', e => {
    const c = $('mCard').querySelector('[data-a="cont"]'); if (!c || e.target.closest('[data-a]')) return;
    c.click();
  });
  $('historia').addEventListener('click', e => {
    if (e.target.closest('#hBtn,#hPular')) return;
    const b = $('hBtn'); if (b) b.click();
  });
  window.GB = { album };
})();
