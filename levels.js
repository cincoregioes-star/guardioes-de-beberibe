/* Reino do Respeito: Edição Aventura. 8 ilhas, 50 fases principais e 10 fases especiais (bônus, secretas, desafio, sobrevivência e chefes).
   Este arquivo reúne a estrutura das fases. Para mudar uma fase, edite aqui. Cores das peças: Cores das peças: 0 Respeito, 1 Empatia, 2 Amizade, 3 Diálogo, 4 Proteção, 5 Paz */
(function (root) {
  const F = '11111111';
  const CHEIO = [F, F, F, F, F, F, F, F];
  const CANTOS = ['01111110', F, F, F, F, F, F, '01111110'];
  const OVAL = ['00111100', '01111110', F, F, F, F, '01111110', '00111100'];
  const JANELAS = [F, '10011001', F, F, F, F, '10011001', F];
  const PONTE = ['11100111', '11100111', F, F, F, F, '11100111', '11100111'];
  const CORACAO = ['01100110', F, F, F, F, '01111110', '00111100', '00011000'];
  const DIAMANTE = ['00011000', '00111100', '01111110', F, F, '01111110', '00111100', '00011000'];
  const ESCADA = ['11110000', '11111000', '11111100', F, F, '00111111', '00011111', '00001111'];
  const V = '........';
  const ob = rows => { const o = [V, V, V, V, V, V, V, V]; for (const k in rows) o[k] = rows[k]; return o; };
  const cor = (c, n) => ({ t: 'cor', c, n });
  const G = { viral: { t: 'viral' }, caixa: { t: 'caixa' }, celular: { t: 'celular' }, corrente: { t: 'corrente' }, troll: { t: 'troll' }, torre: { t: 'torre' }, gelo: { t: 'gelo' }, fogo: { t: 'fogo' }, gigante: { t: 'gigante' }, carta: { t: 'carta' } };

  const ILHAS = [
    { nome: 'Morro Branco', tema: 'Falésias, jangadas, renda e gente do mar', ceu: ['#3aa7f4', '#ffe3a8'],
      cons: [['Mirante das Falésias', '1-patio', 20, 'predio'], ['Casa da Areia Colorida', '1-biblioteca', 25, 'predio'], ['Porto das Jangadas', '1-mural', 30, 'predio'], ['Casa das Labirinteiras', 'decor/canteiro', 10, 'enfeite'], ['Fonte de Água Doce', 'decor/fonte', 10, 'enfeite'], ['Praça dos Guardiões', 'decor/coreto', 10, 'enfeite']] }
  ];
  const QTD = [6];
  const INICIO = [0];

  const T = (hp, fraco, qtd, cada) => ({ hp, fraco, qtd: qtd || 2, cada: cada || 4 });
  const FASES = [
    { nome: 'As falésias', cores: 5, moves: 24, mask: CHEIO, obs: null, goals: [cor(2, 15), cor(0, 15)], txt: 'As falésias de Morro Branco levaram muito tempo para ganhar essas cores. Junte Natureza e Memória para acordar a primeira cor.' },
    { nome: 'Areia na garrafa', cores: 5, moves: 24, mask: CHEIO, obs: ob({ 3: '..cccc..', 4: '..cccc..' }), goals: [G.caixa], txt: 'Os artesãos desenham paisagens inteiras com areia colorida dentro de uma garrafa. Abra os caixotes e encontre as garrafinhas.' },
    { nome: 'As jangadas', cores: 5, moves: 24, mask: CANTOS, obs: ob({ 3: '..gggg..' }), goals: [G.gelo, cor(5, 12)], txt: 'Ninguém empurra uma jangada sozinho até o mar. Junte União e quebre o gelo batendo ao lado dele.' },
    { nome: 'As labirinteiras', cores: 5, moves: 24, mask: OVAL, obs: ob({ 3: '.kkkkkk.' }), goals: [G.corrente, cor(1, 12)], txt: 'O labirinto é um bordado que passa de mãe para filha. Solte os fios presos para esse saber não se perder.' },
    { nome: 'Praia limpa', cores: 5, moves: 24, mask: CHEIO, obs: ob({ 2: 'cc....cc', 5: '..cccc..' }), goals: [G.caixa, cor(4, 18)], txt: 'Depois do fim de semana, ficou lixo na areia. Junte Cuidado e limpe a praia antes que a maré leve tudo para o mar.' },
    { nome: 'O Troll do Esquecimento', cores: 5, moves: 26, mask: CHEIO, obs: ob({ 7: 'cc....cc' }), goals: [G.troll], troll: T(200, 3), txt: 'O Troll quer que ninguém pergunte mais nada aos mais velhos. O ponto fraco dele é a Escuta!' }
  ];
  const DICAS = ['Não suba nas falésias nem raspe a areia delas: elas são protegidas e se desgastam.', 'Comprar do artesão da cidade faz o dinheiro ficar na comunidade.', 'Pergunte a um pescador como ele sabe que o tempo vai mudar. Isso também é Geografia.', 'Na sua família alguém borda, pesca, planta ou cozinha algo especial? Peça para aprender.', 'Leve uma sacola quando for à praia e volte com o seu lixo e mais três.', 'Sente com uma pessoa idosa e pergunte: como era aqui quando você era criança?'];
  FASES.forEach((f, i) => { f.dica = DICAS[i] || ''; f.id = i; });

  /* ================= FASES ESPECIAIS =================
     tipo: bonus (recompensas), secreta (escondida até ser liberada), desafio, sobrevivencia, chefe.
     req (como liberar): { prog: n } termina n fases principais · { conq: 'id' } conquista · { esp: 'id' } outra fase especial
     secreta: true → aparece como "???" até ser liberada. */
  const ESPECIAIS = [];
  const TIPOS = {
    bonus: { nome: 'Fase Bônus', icone: '🎁', cor: '#f5b400', musica: 'bonus' },
    secreta: { nome: 'Fase Secreta', icone: '🔮', cor: '#8a5cff', musica: 'secreta' },
    desafio: { nome: 'Fase Desafio', icone: '🔥', cor: '#e8402a', musica: 'desafio' },
    sobrevivencia: { nome: 'Sobrevivência', icone: '🌊', cor: '#1f86d6', musica: 'desafio' },
    chefe: { nome: 'Chefe Especial', icone: '👑', cor: '#5a1fa5', musica: 'chefe' }
  };
  const EST_ESP = {"B1": [2250, 2750], "B2": [2050, 2400], "B3": [2700, 3000], "S1": [2050, 2750], "S2": [2650, 3400], "S3": [1700, 2050], "D1": [1450, 1800], "V1": [2600, 3450], "C1": [3500, 3950], "C2": [4000, 4350]};
  ESPECIAIS.forEach(f => { f.especial = true; f.estrelas = EST_ESP[f.id]; });

  /* Parte 2: 15 ilhas e 150 fases novas (levels_extra.js) */
  const EX = (typeof module !== 'undefined' && module.exports) ? require('./levels_extra.js') : root.RR_EXTRA;
  if (EX) {
    ILHAS[7].cons.push(['Ponte para ' + EX.ILHAS[0].nome, 'ponte', 60, 'ponte']); // a Parte 1 passa a ter ponte para a Parte 2
    EX.ILHAS.forEach(i => ILHAS.push(i)); EX.FASES.forEach(f => FASES.push(f));
    EX.QTD.forEach(q => { INICIO.push(INICIO[INICIO.length - 1] + QTD[QTD.length - 1]); QTD.push(q); });
  }
  /* obstáculos do catálogo (colunas, muros, vasos, tartarugas...), distribuídos pelas fases: obst_dados.js */
  const OBD = (typeof module !== 'undefined' && module.exports) ? require('./obst_dados.js') : root.RR_OBST;
  if (OBD) FASES.forEach((f, i) => { const o = OBD[i]; if (o) { f.obs = o.obs; f.goals = o.goals; f.moves = o.moves; } });
  /* Bombas com contagem regressiva: umas fases com 3 jogadas, outras com 5; algumas fases-prêmio têm uma fileira inteira de bombas.
     [índice da fase (0 = fase 1), jogadas até explodir, posições [linha, coluna] ou fila: linha inteira] */
  /* Desde a fase 7: uma fase com bomba a cada 3 fases (7, 10, 13...). A dificuldade sobe a cada uma: o pavio encurta (9 jogadas até 3) e aparecem mais bombas. As fases-prêmio (75, 125, 155, 195) têm uma fileira inteira. */
  const BOMBAS = [];
  for (let n = 0, i = 6; i < 199; n++, i += 3) {
    const cd = Math.max(3, 9 - Math.floor(n / 7)), qtd = Math.min(5, 1 + Math.floor(n / 4)), pos = [];
    for (let k = 0; k < qtd; k++) pos.push([[5, 4, 6, 3][(n + k) % 4], [3, 4, 2, 5, 1, 6][(n * 2 + k * 3) % 6]]);
    if (FASES[i] && !FASES[i].obs) FASES[i].obs = Array(8).fill('........');
    BOMBAS.push([i, cd, pos]);
  }
  BOMBAS.push([74, 10, 'fila:5', 150], [124, 10, 'fila:5', 200], [154, 10, 'fila:5', 250], [194, 10, 'fila:5', 300]);
  BOMBAS.forEach(([i, cd, pos, premio]) => {
    const f = FASES[i]; if (!f || !f.obs) return; f.bcd = cd;
    const lista = typeof pos === 'string' ? Array.from({ length: 8 }, (_, c) => [+pos.split(':')[1], c]) : (pos || []);
    f.obs = f.obs.slice();
    let colocadas = 0;
    const poe = (r, c) => { const row = f.obs[r], on = !f.mask || f.mask[r][c] !== '0'; if (on && row[c] === '.') { f.obs[r] = row.slice(0, c) + 'z' + row.slice(c + 1); colocadas++; return true; } return false; };
    lista.forEach(([r, c]) => poe(r, c));
    if (!colocadas && pos) for (const r of [5, 4, 6, 3, 2]) { if ([3, 4, 2, 5, 1, 6].some(c => poe(r, c))) break; }
    if (!f.goals.some(g => g.t === 'bomba')) f.goals = f.goals.concat([{ t: 'bomba' }]);
    if (premio) f.premioBomba = premio;
  });
  /* fases com jogadas demais: reduz o excesso (acima de 40), sem mexer nas fases de Troll */
  FASES.forEach(f => { if (!f.troll && f.moves > 40) f.moves = 40 + Math.round((f.moves - 40) * .45); });
  /* Mais desafio: menos jogadas. O fator cai de 0,88 (fase 1) até 0,64 (fase 200); as 3 primeiras fases ficam suaves. */
  FASES.forEach((f, i) => { const k = i < 3 ? .95 : .88 - .24 * (i / 199); f.moves = Math.max(i < 3 ? 15 : 11, Math.round(f.moves * k)); });
  const CAP_EXTRA = EX ? EX.CAP : [];
  const ilhaDe = L => { let i = 0; while (i < INICIO.length - 1 && L >= INICIO[i + 1]) i++; return i; };
  /* acesso unificado: número = fase principal; texto ("B1") = fase especial */
  const FASE = L => typeof L === 'string' ? ESPECIAIS.find(e => e.id === L) : FASES[L];
  const ilhaDeFase = L => typeof L === 'string' ? FASE(L).ilha : ilhaDe(L);

  const api = { ILHAS, FASES, ESPECIAIS, TIPOS, INICIO, QTD, ilhaDe, ilhaDeFase, FASE, CAP_EXTRA };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RRFases = api;
})(typeof window !== 'undefined' ? window : globalThis);
