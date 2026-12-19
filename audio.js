/* =====================================================================
   REINO DO RESPEITO · BIBLIOTECA DE ÁUDIO INDEPENDENTE
   Cada som tem um NOME e uma FUNÇÃO. Para trocar um som, basta substituir o arquivo
   na pasta certa (mesmo nome), sem mexer em nenhuma linha do jogo.

   assets/audio/music/        músicas de fundo (BGM)
   assets/audio/effects/      efeitos sonoros (SFX)
   assets/audio/voices/       vozes e narrações (pt-BR)
   assets/audio/ambience/     sons de ambiente (mar, vento)
   assets/audio/transitions/  sons das transições (intro, whoosh, magic...)

   Canais com volume independente: música, efeitos, vozes e ambiente.
   ===================================================================== */
(function (root) {
  const BASE = root.RR_AUDIO_BASE || 'assets/audio/';

  /* ---------- 1. BIBLIOTECA: nome do som -> arquivo ---------- */
  const EFEITOS = ['faz-trator', 'faz-cavar', 'faz-planta', 'faz-galinha', 'faz-galo', 'faz-vaca', 'faz-cavalo', 'faz-motor', 'acerto', 'agua-gota', 'bau', 'bola', 'bomba', 'caixa', 'celular', 'click', 'coletar', 'combinar', 'combo-grande', 'combo-medio', 'construir', 'corrente', 'dinamite', 'derrota', 'embaralhar', 'erro-resposta', 'erro', 'especial', 'estrela', 'festa-final', 'figurinha', 'fogo-apagando', 'foguete', 'furadeira', 'gelo-quebrando', 'gelo-rachando', 'helice', 'hover', 'inicio-fase', 'janela', 'martelada', 'moeda', 'monstro-derrotado', 'poucas-jogadas', 'serrote', 'torre-caindo', 'troca', 'troll-dano', 'troll-derrotado', 'troll-risada', 'vitoria'];
  const TRANSICOES = ['ilha', 'intro', 'whoosh', 'magic', 'levelup', 'unlock', 'boss-intro', 'ending', 'gameover'];
  const AMBIENTES = ['ondas-do-mar', 'vento-suave'];
  const MUSICAS = ['musica-abertura', 'musica-mapa', 'musica-final', 'musica-troll', 'musica-suspense-1', 'musica-circo-1', 'musica-circo-2', 'musica-circo-3']
    .concat([1, 2, 3, 4, 5, 6, 7, 8].map(n => 'musica-ilha-' + n), Array.from({ length: 15 }, (_, k) => 'musica-extra-' + (k + 1)));

  /* funções das músicas (qual faixa toca em cada momento) */
  const PAPEL_MUSICA = {
    menu: 'musica-abertura',          // tela inicial
    exploracao: 'musica-mapa',        // reino, mapa e escolha de fases
    desafio: 'musica-suspense-1',     // ritmo tenso: fases difíceis e desafios
    chefe: 'musica-troll',            // batalha contra o Troll
    chefeFinal: 'musica-troll',       // batalha final (evolui durante a luta)
    bonus: 'musica-extra-2',          // fases bônus
    secreta: 'musica-suspense-1',     // fases secretas
    encerramento: 'musica-final'      // créditos e final do jogo
  };

  /* nomes usados pelo roteiro de áudio (jump, land, hit...) e o som equivalente neste jogo de combinar peças */
  const APELIDOS = {
    jump: 'troca', land: 'combinar', collect: 'coletar', coin: 'moeda', powerup: 'especial', hit: 'caixa',
    damage: 'erro', explosion: 'bomba', victory: 'vitoria', defeat: 'derrota', gameover: 'gameover',
    fogos: 'festa-final', brilho: 'coletar', abertura: 'inicio-fase', troll: 'troll-risada', conquista: 'levelup'
  };
  /* se um arquivo ainda não existir, toca um parecido */
  const RESERVA = { 'martelada': 'caixa', 'serrote': 'embaralhar', 'furadeira': 'helice', 'monstro-derrotado': 'troll-derrotado', 'gelo-rachando': 'caixa', 'gelo-quebrando': 'bomba', 'agua-gota': 'coletar', 'fogo-apagando': 'coletar', 'estrela': 'moeda', 'acerto': 'figurinha', 'erro-resposta': 'erro', 'torre-caindo': 'bomba' };

  /* volume base de cada efeito (0 a 1) */
  const VOL = { coletar: .45, troca: .5, click: .5, hover: .35, 'poucas-jogadas': .6, whoosh: .7, magic: .7, intro: .8, 'boss-intro': .9, ending: .8 };

  /* ---------- 2. VOZES (português do Brasil) ---------- */
  const VOZES = {
    'prepare-se': 'Prepare-se!', 'vamos-comecar': 'Vamos começar!', 'muito-bem': 'Muito bem!', 'excelente': 'Excelente!',
    'combo': 'Combo!', 'incrivel': 'Incrível!', 'fase-concluida': 'Fase concluída!', 'novo-nivel-desbloqueado': 'Novo nível desbloqueado!',
    'temos-um-vencedor': 'Temos um vencedor!', 'voce-venceu': 'Você venceu!', 'voce-conseguiu': 'Você conseguiu!', 'game-over': 'Game over!'
  };
  /* arquivos gravados: a lista fica em assets/audio/voices/lista.js. Sem gravação, nenhuma voz toca (não usamos mais a voz do navegador). */
  const GRAVADAS = new Set(root.RR_VOZES_GRAVADAS || []);

  /* ---------- 3. ESTADO E VOLUMES ---------- */
  const est = () => (typeof S !== 'undefined' && S) ? S : { musica: 1, som: 1, voz: 1, amb: 1 };
  const lig = k => { const s = est(); return !s.mudo && (s[k] === undefined ? 1 : s[k]); };
  const vol = (k, padrao) => { const s = est(), v = s[k]; return (v === undefined ? padrao : v) / 100; };

  const ativos = { efeitos: 0 };
  const SONS = {}, ultimo = {}, noAr = {};
  let carregou = false;

  function carregarSons() {
    if (carregou) return; carregou = true;
    const mk = (n, pasta) => { const a = new Audio(); a.preload = 'auto'; a.onerror = () => { SONS[n] = null; }; a.src = BASE + pasta + '/' + n + '.mp3'; SONS[n] = a; };
    EFEITOS.forEach(n => mk(n, 'effects'));
    TRANSICOES.forEach(n => mk(n, 'transitions'));
  }
  function resolver(n) {
    if (APELIDOS[n]) n = APELIDOS[n];
    if (SONS[n]) return n;
    if (RESERVA[n]) return resolver(RESERVA[n]);
    return null;
  }
  /* toca um efeito. Evita repetição descontrolada: intervalo mínimo por som, no máximo 3 iguais e 8 ao mesmo tempo */
  function som(n, v) {
    if (!lig('som')) return;
    n = resolver(n); if (!n) return;
    const t = performance.now(); if (ultimo[n] && t - ultimo[n] < 60) return; ultimo[n] = t;
    if (ativos.efeitos >= 8 || (noAr[n] || 0) >= 3) return;
    try {
      const c = SONS[n].cloneNode(); c.volume = Math.min(1, (v || VOL[n] || .7) * vol('volSom', 70) / .7);
      ativos.efeitos++; noAr[n] = (noAr[n] || 0) + 1;
      const fim = () => { ativos.efeitos = Math.max(0, ativos.efeitos - 1); noAr[n] = Math.max(0, (noAr[n] || 1) - 1); };
      c.addEventListener('ended', fim, { once: true }); c.addEventListener('error', fim, { once: true });
      c.play().catch(fim);
    } catch (e) { }
  }

  /* ---------- 4. MÚSICA com transição suave (fade entre faixas) ---------- */
  const canais = [new Audio(), new Audio()]; canais.forEach(c => { c.loop = true; c.preload = 'auto'; try { c.preservesPitch = true; } catch (e) { } });
  let ativo = 0, musicaAtual = '', musicaReserva = '', baseMusica = .28, taxa = 1, fadeT = 0;
  const arquivoMusica = n => BASE + 'music/' + (PAPEL_MUSICA[n] || n) + '.mp3';
  const volAlvo = () => Math.min(1, baseMusica * vol('volMus', 50) / .5);
  function ajustarVolMusica() { baseMusica = musicaAtual === 'musica-final' ? .7 : musicaAtual === 'faz-musica' ? .13 : .28; const c = canais[ativo]; if (!fadeT) c.volume = lig('musica') ? volAlvo() : 0; }
  function fade(de, para, ms) {
    clearInterval(fadeT); const t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { de.volume = Math.max(0, (lig('musica') ? volAlvo() : 0) * (1 - k)); para.volume = Math.max(0, (lig('musica') ? volAlvo() : 0) * k); } catch (e) { }
      if (k >= 1) { clearInterval(fadeT); fadeT = 0; de.pause(); }
    }, 40);
  }
  function tocarMusica(n, reserva) {
    musicaReserva = reserva || '';
    if (PAPEL_MUSICA[n]) n = PAPEL_MUSICA[n];
    if (!lig('musica')) { canais.forEach(c => c.pause()); musicaAtual = n; return; }
    if (musicaAtual === n && !canais[ativo].paused) { ajustarVolMusica(); return; }
    const antigo = canais[ativo]; ativo = 1 - ativo; const novo = canais[ativo];
    musicaAtual = n; baseMusica = n === 'musica-final' ? .7 : n === 'faz-musica' ? .13 : .28; taxa = 1;
    novo.onerror = () => { if (musicaReserva && musicaAtual !== musicaReserva) { const r = musicaReserva; musicaReserva = ''; musicaAtual = ''; tocarMusica(r); } };
    novo.src = arquivoMusica(n); novo.playbackRate = 1; novo.volume = 0;
    const p = novo.play(); if (p && p.catch) p.catch(() => { });
    if (antigo.src && !antigo.paused) fade(antigo, novo, 900); else { clearInterval(fadeT); fadeT = 0; novo.volume = volAlvo(); }
  }
  function pararMusica() { canais.forEach(c => c.pause()); }
  function retomarMusica() { if (lig('musica') && musicaAtual) { const c = canais[ativo]; ajustarVolMusica(); c.play().catch(() => { }); } }
  /* a música da batalha fica mais intensa quando o chefe perde energia (fase 1, 2 ou 3 da luta) */
  function evoluirChefe(fase) {
    const c = canais[ativo]; taxa = [1, 1, 1.06, 1.12][fase] || 1; baseMusica = [.28, .28, .34, .42][fase] || .28;
    try { c.playbackRate = taxa; } catch (e) { } ajustarVolMusica();
  }

  /* qual música toca em cada fase */
  function musicaDaFase(L) {
    const F = RRFases.FASE(L), esp = typeof L === 'string';
    if (esp) { const m = RRFases.TIPOS[F.tipo].musica; return [m === 'chefe' ? 'chefe' : m === 'bonus' ? 'bonus' : m === 'secreta' ? 'secreta' : 'desafio', 'musica-mapa']; }
    const i = RRFases.ilhaDe(L), k = L - RRFases.INICIO[i];
    if (F.troll) return [L === RRFases.FASES.length - 1 ? 'chefeFinal' : 'chefe', 'musica-troll'];
    if (F.torres || F.goals.some(g => g.t === 'gigante')) return ['desafio', 'musica-troll'];
    /* Regra por fase: a cada 4 fases, 3 tocam as músicas de circo (1, 2, 3 em sequência) e a 4ª toca uma música existente. */
    const circo = (L % 4) !== 3;
    if (circo) {
      const n = L - Math.floor(L / 4);                     // posição entre as fases de circo
      return ['musica-circo-' + ((n % 3) + 1), 'musica-circo-' + (((L % 4) % 3) + 1)];
    }
    const propria = 'musica-ilha-' + ((i % 8) + 1);
    return (Math.floor(L / 4) % 2 === 0) ? [propria, propria] : ['musica-extra-' + ((Math.floor(L / 4) % 15) + 1), propria];
  }

  /* ---------- 5. AMBIENTE (mar e vento, bem baixinho) ---------- */
  const amb = new Audio(); amb.loop = true; let ambAtual = '';
  const volAmb = () => lig('amb') ? Math.min(1, .35 * vol('volAmb', 35) / .35) : 0;
  function ambiente(n) {
    if (!n) { amb.pause(); ambAtual = ''; return; }
    if (!lig('amb')) { amb.pause(); ambAtual = n; return; }
    if (ambAtual !== n) { ambAtual = n; amb.src = BASE + 'ambience/' + n + '.mp3'; }
    amb.volume = volAmb(); amb.play().catch(() => { });
  }
  function ajustarAmbiente() { amb.volume = volAmb(); if (!lig('amb')) amb.pause(); else if (ambAtual) amb.play().catch(() => { }); }

  /* ---------- 6. VOZES ---------- */
  let ultimaVoz = 0, vozAudio = null, vozPt = null;
  function escolherVozPt() {
    if (vozPt || !('speechSynthesis' in root)) return vozPt;
    const L = speechSynthesis.getVoices().filter(v => /^pt[-_]BR/i.test(v.lang));
    vozPt = L.find(v => /google|luciana|francisca|maria|microsoft/i.test(v.name)) || L[0] || null; return vozPt;
  }
  if ('speechSynthesis' in root) { try { speechSynthesis.onvoiceschanged = () => { vozPt = null; escolherVozPt(); }; } catch (e) { } }
  /* prioridade alta interrompe a voz anterior */
  /* narração desligada: para ligar de novo, troque para true */
  const NARRACAO = false;
  function voz(chave, prioridade) {
    if (!NARRACAO || !lig('voz') || !VOZES[chave]) return;
    const t = performance.now(); if (!prioridade && t - ultimaVoz < 2200) return; ultimaVoz = t;
    const v = Math.min(1, vol('volVoz', 80));
    if (vozAudio) { try { vozAudio.pause(); } catch (e) { } vozAudio = null; }
    try { if ('speechSynthesis' in root) speechSynthesis.cancel(); } catch (e) { }
    if (GRAVADAS.has(chave)) {
      const a = new Audio(BASE + 'voices/' + chave + '.mp3'); a.volume = v; vozAudio = a; a.play().catch(() => { }); return;
    }
  }

  /* ---------- 7. PAUSA GERAL (aba escondida, pausa do jogo) ---------- */
  function pausarTudo() { pararMusica(); amb.pause(); try { speechSynthesis.cancel(); } catch (e) { } }
  function retomarTudo() { retomarMusica(); if (ambAtual) ajustarAmbiente(); }
  function silenciar(ligar) { est().mudo = ligar ? 1 : 0; if (ligar) pausarTudo(); else retomarTudo(); }

  function relatorio() { return { efeitos: EFEITOS.length, transicoes: TRANSICOES.length, musicas: MUSICAS.length, ambientes: AMBIENTES.length, vozes: Object.keys(VOZES).length, vozesGravadas: GRAVADAS.size }; }

  /* ---------- 8. o que o jogo enxerga ---------- */
  const api = { EFEITOS, TRANSICOES, AMBIENTES, MUSICAS, PAPEL_MUSICA, VOZES, relatorio, canais, amb };
  root.RRAudio = api;
  Object.assign(root, { carregarSons, som, tocarMusica, ajustarVolMusica, musicaDaFase, pararMusica, retomarMusica, evoluirChefe, ambiente, ajustarAmbiente, voz, pausarTudo, retomarTudo, silenciar });
  Object.defineProperty(root, 'musicaAtual', { get: () => musicaAtual, configurable: true });
})(window);
