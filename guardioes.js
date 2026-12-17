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
                   f(['davi', 'trolinho', 'leo'], 'leo', 'O que a gente escuta, a gente não esquece. Junte os Búzios, e escute o mar!')];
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
  const FIGS = [['', 'As falésias'], ['', 'Areia na garrafa'], ['', 'A jangada'], ['', 'O labirinto'], ['', 'Praia limpa'], ['', 'A memória']];
  const QUIZ = [
    ['Por que Morro Branco é conhecido no Brasil inteiro?', ['Pelas falésias de areias coloridas', 'Pela neve no inverno', 'Pelos prédios altos'], 0],
    ['Como se chama o bordado tradicional feito por mulheres da região?', ['Crochê de ferro', 'Labirinto', 'Mosaico'], 1],
    ['O que move uma jangada tradicional?', ['Motor de avião', 'Trilhos', 'O vento na vela'], 2],
    ['O que um guardião faz nas falésias?', ['Raspa para levar areia para casa', 'Admira e ajuda a preservar', 'Escreve o nome na parede'], 1]
  ];
  S.missoes = S.missoes || {};
  const M = S.missoes, limpa = t => String(t || '').replace(/[&<>"']/g, '');
  const tudo = () => S.prog >= NF && M.conhecer && M.escutar && M.cuidar;
  /* ícones desenhados em SVG (sem emoji) */
  const SV = {
    lupa: '<svg viewBox="0 0 48 48" width="34" height="34"><circle cx="20" cy="20" r="12" fill="#dff3ff" stroke="#1d4f9c" stroke-width="4"/><path d="M29 29l12 12" stroke="#1d4f9c" stroke-width="6" stroke-linecap="round"/><path d="M14 18a7 7 0 0 1 6-6" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
    ouvir: '<svg viewBox="0 0 48 48" width="34" height="34"><path d="M8 10h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H26l-8 8v-8H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#fff3d6" stroke="#9a4a00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="16" cy="22" r="2.8" fill="#9a4a00"/><circle cx="24" cy="22" r="2.8" fill="#9a4a00"/><circle cx="32" cy="22" r="2.8" fill="#9a4a00"/></svg>',
    muda: '<svg viewBox="0 0 48 48" width="34" height="34"><path d="M24 44V24" stroke="#2c7a1f" stroke-width="4" stroke-linecap="round"/><path d="M24 26C10 28 6 18 7 9c10-1 18 3 17 17z" fill="#8be06a" stroke="#2c7a1f" stroke-width="3" stroke-linejoin="round"/><path d="M24 30c0-9 6-15 17-14 1 10-5 17-17 14z" fill="#5cc23f" stroke="#2c7a1f" stroke-width="3" stroke-linejoin="round"/><path d="M14 44h20" stroke="#6b3e0c" stroke-width="4" stroke-linecap="round"/></svg>',
    ok: '<svg viewBox="0 0 48 48" width="34" height="34"><circle cx="24" cy="24" r="20" fill="#43c85a" stroke="#1d7a2e" stroke-width="3.5"/><path d="M14 25l7 7 13-15" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 48 48" width="38" height="38"><rect x="9" y="21" width="30" height="22" rx="6" fill="#ffd34d" stroke="#8a5a00" stroke-width="3.5"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#8a5a00" stroke-width="4"/><circle cx="24" cy="32" r="3.5" fill="#8a5a00"/></svg>',
    livro: '<svg viewBox="0 0 48 48" width="46" height="46"><path d="M6 8h15a5 5 0 0 1 3 1 5 5 0 0 1 3-1h15v32H27a4 4 0 0 0-3 1.5A4 4 0 0 0 21 40H6z" fill="#fff6dc" stroke="#6b3e0c" stroke-width="3" stroke-linejoin="round"/><path d="M24 9v32" stroke="#6b3e0c" stroke-width="3"/><path d="M11 16h8M11 22h8M29 16h8M29 22h8" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/></svg>',
    estrela: '<svg viewBox="0 0 48 48" width="22" height="22"><path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="#ffd23f" stroke="#8a5a00" stroke-width="3" stroke-linejoin="round"/></svg>'
  };
  function album() {
    const n = Math.min(S.prog, FIGS.length);
    const fig = FIGS.map(([e, nome], i) => {
      const on = S.prog > i, tilt = [-2.2, 1.6, -1.2][i % 3];
      return `<div class="gbFig${on ? ' on' : ''}" style="--t:${tilt}deg"><img src="assets/img/figurinhas/${i + 1}.webp" alt="${on ? nome : 'Figurinha bloqueada'}"><i class="num">${i + 1}</i>${on ? '' : `<span class="lk">${SV.lock}<b>Fase ${i + 1}</b></span>`}<small>${on ? nome : 'Bloqueada'}</small></div>`;
    }).join('');
    const mis = (k, cor, ic, t, d) => `<button class="gbMis ${cor}${M[k] ? ' ok' : ''}" data-a="${k}"><span class="ic">${M[k] ? SV.ok : ic}</span><div><b>${t}</b><small>${M[k] ? 'Missão cumprida! Toque para rever' : d}</small></div></button>`;
    const feitas = ['conhecer', 'escutar', 'cuidar'].filter(k => M[k]).length;
    janela(`<div class="gbAlb"><div class="gbE"><div class="gbTopo"><b>${n} de ${FIGS.length} figurinhas</b><span class="gbBarra"><i style="width:${n / FIGS.length * 100}%"></i></span><small>Vença uma fase para ganhar a próxima figurinha.</small></div>
      <div class="gbFigs">${fig}</div></div><div class="gbD">
      <h4 class="gbSub">Missões do guardião · ${feitas}/3</h4>
      <div class="gbMissoes">${mis('conhecer', 'azul', SV.lupa, 'Conhecer', 'Acerte o quiz de Morro Branco')}${mis('escutar', 'laranja', SV.ouvir, 'Escutar', 'Converse com uma pessoa mais velha')}${mis('cuidar', 'verde', SV.muda, 'Cuidar', 'Faça uma ação de cuidado')}</div>
      <button class="gbCert${tudo() ? ' pronto' : ''}" data-a="cert">${tudo() ? 'Ver meu certificado' : `Certificado · ${S.prog >= NF ? '' : 'vença as 6 fases e '}cumpra as 3 missões`}</button></div></div>`,
      { rib: 'Meu Álbum', gb: true, acao: a => { if (a === 'conhecer') quiz(0); else if (a === 'escutar') escutar(); else if (a === 'cuidar') cuidar(); else if (a === 'cert') { if (tudo()) certificado(); else toast('Falta: ' + (S.prog < NF ? 'vencer as 6 fases' : 'cumprir as 3 missões')); } } });
  }
  function quiz(n, aviso) {
    if (n >= QUIZ.length) { M.conhecer = 1; guardar(); album(); toast('Missão Conhecer cumprida!'); return; }
    const [p, ops, c] = QUIZ[n];
    janela(`<h3>Pergunta ${n + 1} de ${QUIZ.length}</h3>${aviso ? `<p style="color:#b3261e;font-weight:900">${aviso}</p>` : ''}<p>${p}</p><div class="gbOps">${ops.map((o, i) => `<button class="gbMis azul" data-a="${i}"><div><b>${o}</b></div></button>`).join('')}</div>`,
      { rib: 'Conhecer', gb: true, acao: a => { if (a === '0' || a === '1' || a === '2') { +a === c ? quiz(n + 1) : quiz(n, 'Quase! Tente outra resposta.'); } } });
  }
  function escutar() {
    janela(`<h3>Escutar</h3><p>Com um adulto por perto, converse com uma avó, um pescador, uma labirinteira ou um vizinho antigo. Pergunte:<br><b>Como era aqui quando você era criança?</b></p>
      <textarea id="gbTxt" rows="4" maxlength="600" placeholder="Escreva o que você aprendeu...">${limpa(M.escutaTxt)}</textarea><p style="font-size:12.5px">Não escreva nome completo, telefone ou endereço. O texto fica só neste aparelho.</p>
      <div class="botoes"><button class="btn" data-a="ok">Guardar a história</button></div>`,
      { rib: 'Escutar', gb: true, acao: a => { if (a !== 'ok') return; const t = $('gbTxt').value.trim(); if (t.length < 20) { toast('Conte um pouco mais do que você ouviu.'); return; } M.escutaTxt = t; M.escutar = 1; guardar(); album(); toast('Missão Escutar cumprida!'); } });
  }
  function cuidar() {
    janela(`<h3>Cuidar</h3><p>Escolha uma ação e faça com a turma ou a família, sempre com um adulto:</p><div class="gbOps">${['Recolher lixo da praia ou da praça', 'Plantar e regar uma muda', 'Fazer um cartaz sobre o nosso lugar', 'Visitar a Biblioteca Pública e ler sobre Beberibe'].map(o => `<button class="gbMis verde" data-a="c"><div><b>${o}</b></div></button>`).join('')}</div><p style="font-size:12.5px">Toque na ação só depois que ela for feita e o professor ou responsável confirmar.</p>`,
      { rib: 'Cuidar', gb: true, acao: a => { if (a === 'c') { M.cuidar = 1; guardar(); album(); toast('Missão Cuidar cumprida!'); } } });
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
  /* janelas do álbum: largas, com rolagem em vez de encolher */
  const janela0 = janela;
  janela = function (html, o) { $('mCard').classList.toggle('gbCard', !!(o && o.gb)); return janela0(html, o); };
  const cabrr = caberJanela;
  caberJanela = function () { const c = $('mCard'); if (c.classList.contains('gbCard')) { c.style.zoom = ''; c.style.maxHeight = '92vh'; c.style.overflowY = 'auto'; return; } cabrr(); };
  const css = document.createElement('style');
  css.textContent = `#sAbertura{background:url("assets/img/interface/abertura.webp") center bottom/cover !important}@media (orientation:portrait){#sAbertura{justify-content:space-between !important}}@media (orientation:landscape){#sAbertura{background-position:center 58% !important}}#heroIlha{visibility:hidden}
  #gbAlbum{position:absolute;right:10px;top:132px;z-index:6;width:74px;padding:8px 2px 6px;border-radius:20px;border:3px solid #ffc629;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-weight:900;font-size:13px;box-shadow:0 5px 0 #7a2e0e;cursor:pointer}
  #gbAlbum span{display:block;font-size:34px;line-height:1.1}
  #btPasse,#btRel,.secEsp{display:none !important}
  .gbCard{width:min(780px,96vw) !important}
  @media (min-width:820px){.gbCard{width:min(1040px,96vw) !important}.gbAlb{display:grid;grid-template-columns:1.15fr 1fr;gap:26px;align-items:start}.gbSub{margin-top:4px !important}.gbMis{min-height:64px}.gbCert{margin-top:16px}}
  .gbCard h3,.gbCard h4,.gbCard p{color:#fff3d0;text-shadow:0 2px 0 rgba(60,10,0,.5)}
  .gbCard h3{font-size:26px;margin:4px 0 10px}.gbCard p{font-size:18px;line-height:1.35}
  .gbTopo{text-align:center;margin:2px 0 14px;color:#fff3d0}.gbTopo b{font-size:20px;display:block;text-shadow:0 2px 0 rgba(60,10,0,.5)}
  .gbTopo small{display:block;margin-top:6px;font-size:14px;opacity:.9}
  .gbBarra{display:block;height:16px;margin:8px auto 0;max-width:420px;border-radius:99px;background:rgba(0,0,0,.35);border:2px solid #ffc629;overflow:hidden}
  .gbBarra i{display:block;height:100%;background:linear-gradient(#ffe27a,#ff9b2f);border-radius:99px;transition:width .5s}
  .gbFigs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 16px;padding:6px 8px 4px}
  .gbFig{position:relative;aspect-ratio:3/4;border-radius:16px;border:6px solid #fffaf0;background:#fffaf0;overflow:hidden;transform:rotate(var(--t));box-shadow:0 6px 0 #8a5a00,0 12px 18px rgba(0,0,0,.35);transition:transform .15s}
  .gbFig.on:hover{transform:rotate(0) scale(1.04)}
  .gbFig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
  .gbFig.on::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%);pointer-events:none}
  .gbFig:not(.on) img{filter:grayscale(1) blur(5px) brightness(.55)}
  .gbFig .lk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;font-size:17px;text-shadow:0 2px 0 #000}
  .gbFig small{position:absolute;left:0;right:0;bottom:0;padding:8px 4px 7px;text-align:center;font-weight:900;font-size:16px;color:#5a2a0a;background:linear-gradient(#fff3c9,#ffd467);border-top:3px solid #c98a12}
  .gbFig:not(.on) small{color:#fff;background:rgba(40,20,10,.8);border-top-color:#6b4b20}
  .gbFig .num{position:absolute;left:6px;top:6px;z-index:2;min-width:28px;height:28px;border-radius:50%;background:#e2663f;border:3px solid #fff;color:#fff;font:900 15px/22px inherit;font-style:normal;text-align:center;box-shadow:0 2px 0 #7a2e0e}
  .gbSub{margin:20px 0 8px;font-size:20px;text-align:center}
  .gbMissoes{display:flex;flex-direction:column;gap:12px}
  .gbMis{display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:12px 16px;min-height:72px;border-radius:20px;border:4px solid;color:#fff;font:inherit;cursor:pointer;transition:transform .1s}
  .gbMis:active{transform:translateY(3px)}
  .gbMis .ic{flex:none;width:54px;height:54px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
  .gbMis b{display:block;font-size:22px;text-shadow:0 2px 0 rgba(0,0,0,.35)}.gbMis small{display:block;font-size:15px;margin-top:2px;opacity:.97;text-shadow:0 1px 0 rgba(0,0,0,.3)}
  .gbMis.azul{background:linear-gradient(#6fb8ff,#2f86e8 55%,#1f5fbf);border-color:#164a96;box-shadow:0 6px 0 #164a96}
  .gbMis.laranja{background:linear-gradient(#ffc766,#ff9b2f 55%,#e8740c);border-color:#8a4200;box-shadow:0 6px 0 #8a4200}
  .gbMis.verde{background:linear-gradient(#8bf06a,#3fc22a 55%,#2fa51e);border-color:#1d7a12;box-shadow:0 6px 0 #1d7a12}
  .gbMis.ok{background:linear-gradient(#ffe27a,#f0b429 55%,#d98c0a);border-color:#8a5a00;box-shadow:0 6px 0 #8a5a00}
  .gbMis.ok b,.gbMis.ok small{color:#4a2a00;text-shadow:none}
  .gbOps{display:flex;flex-direction:column;gap:12px;margin:12px 0}
  .gbCert{display:block;width:100%;margin-top:20px;padding:16px 14px;border-radius:20px;border:4px solid #4a2a8a;background:linear-gradient(#b48cff,#7a4ad8 55%,#5b2fb8);box-shadow:0 6px 0 #3a1c78;color:#fff;font:900 20px/1.2 inherit;text-shadow:0 2px 0 rgba(0,0,0,.4);cursor:pointer}
  .gbCert.pronto{border-color:#8a5a00;background:linear-gradient(#ffe27a,#f0b429 55%,#d98c0a);box-shadow:0 6px 0 #8a5a00;color:#4a2a00;text-shadow:none;font-size:24px}
  .gbCert:active{transform:translateY(3px)}
  @media (max-width:560px){.gbFigs{gap:12px 10px}.gbFig{border-width:4px}.gbFig small{font-size:13px;padding:5px 2px}.gbMis b{font-size:19px}.gbMis small{font-size:13.5px}.gbMis .ic{width:46px;height:46px}.gbCard p{font-size:16px}}
  #gbTxt{box-sizing:border-box;width:100%;border-radius:14px;border:2px solid #e3c995;padding:10px;font:inherit;user-select:text;-webkit-user-select:text}`;
  document.head.appendChild(css);
  const bt = document.createElement('button'); bt.id = 'gbAlbum'; bt.innerHTML = '<span>'+SV.livro+'</span>Álbum';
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
