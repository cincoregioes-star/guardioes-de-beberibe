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
      cons: [['Mirante das Falésias', '1-patio', 20, 'predio'], ['Casa da Areia Colorida', '1-biblioteca', 25, 'predio'], ['Porto das Jangadas', '1-mural', 30, 'predio'], ['Casa das Labirinteiras', 'decor/canteiro', 10, 'enfeite'], ['Fonte de Água Doce', 'decor/fonte', 10, 'enfeite'], ['Praça dos Guardiões', 'decor/coreto', 10, 'enfeite']] },
    { nome: 'Centro de Beberibe', tema: 'Praça Matriz, Prefeitura, escolas, assistência social e esporte', ceu: ['#3aa7f4', '#ffe3a8'], cons: [] },
    { nome: 'Sítio Lucas', tema: 'Casa-grande, engenho, casa de farinha e a história das famílias', ceu: ['#3aa7f4', '#ffe3a8'], cons: [] },
    { nome: 'Praia das Fontes e Uruaú', tema: 'Bicas, lagoa, dunas, rio e tapioca', ceu: ['#3aa7f4', '#ffe3a8'], cons: [] },
    { nome: 'Litoral de Beberibe', tema: 'Parajuru, Sucatinga e Paripueira', ceu: ['#3aa7f4', '#ffe3a8'], cons: [] },
    { nome: 'Interior de Beberibe', tema: 'Itapeim, Serra do Félix e Forquilha', ceu: ['#3aa7f4', '#ffe3a8'], cons: [] }
  ];
  const QTD = [6, 6, 6, 6, 6, 6];
  const INICIO = [0, 6, 12, 18, 24, 30];

  const T = (hp, fraco, qtd, cada) => ({ hp, fraco, qtd: qtd || 2, cada: cada || 4 });
  const FASES = [
    { nome: 'As falésias', cores: 5, moves: 24, mask: CHEIO, obs: null, goals: [cor(2, 15), cor(0, 15)], txt: 'As falésias de Morro Branco levaram muito tempo para ganhar essas cores. Junte Cajus e Estrela-do-mar para acordar a primeira cor.' },
    { nome: 'Areia na garrafa', cores: 5, moves: 24, mask: CHEIO, obs: ob({ 3: '..cccc..', 4: '..cccc..' }), goals: [G.caixa], txt: 'Os artesãos desenham paisagens inteiras com areia colorida dentro de uma garrafa. Abra os caixotes e encontre as garrafinhas.' },
    { nome: 'As jangadas', cores: 6, moves: 29, mask: CANTOS, obs: ob({ 3: '..gggg..' }), goals: [G.gelo, cor(5, 12)], txt: 'Ninguém empurra uma jangada sozinho até o mar. Junte Jangadas e quebre o gelo batendo ao lado dele.' },
    { nome: 'As labirinteiras', cores: 5, moves: 29, mask: OVAL, obs: ob({ 3: '.kkkkkk.' }), goals: [G.corrente, cor(1, 12)], txt: 'O labirinto é um bordado que passa de mãe para filha. Solte os fios presos para esse saber não se perder.' },
    { nome: 'Praia limpa', cores: 5, moves: 28, mask: CHEIO, obs: ob({ 2: 'cc....cc', 5: '..cccc..' }), goals: [G.caixa, cor(4, 18)], txt: 'Depois do fim de semana, ficou lixo na areia. Junte Cocos e limpe a praia antes que a maré leve tudo para o mar.' },
    { nome: 'O Troll do Esquecimento', cores: 5, moves: 32, mask: CHEIO, obs: ob({ 7: 'cc....cc' }), goals: [G.troll], troll: T(200, 3), txt: 'O Troll quer que ninguém pergunte mais nada aos mais velhos. O ponto fraco dele é o Búzio: quem escuta o búzio escuta o mar!' },
    { nome: 'A Praça Matriz', cores: 5, moves: 27, mask: CHEIO, obs: null, goals: [cor(0, 16), cor(2, 14)], txt: 'A Praça Matriz é onde Beberibe se encontra: festa, feira, conversa. Junte Estrelas-do-mar e Cajus para reunir a turma.' },
    { nome: 'A Prefeitura', cores: 5, moves: 29, mask: CANTOS, obs: ob({ 3: '..cccc..', 4: '..cccc..' }), goals: [G.caixa, cor(1, 12)], txt: 'A Prefeitura cuida das ruas, das escolas e dos serviços da cidade. Abra os caixotes dos pedidos e junte Tapiocas.' },
    { nome: 'Secretaria de Educação', cores: 5, moves: 30, mask: OVAL, obs: ob({ 2: '.g....g.', 5: '.g....g.' }), goals: [G.gelo, cor(3, 14)], txt: 'Escola, merenda, transporte e professores: tudo passa pela Educação. Quebre o gelo e junte Búzios.' },
    { nome: 'Assistência Social', cores: 5, moves: 30, mask: CHEIO, obs: ob({ 3: 'kk....kk', 4: 'kk....kk' }), goals: [G.corrente, cor(4, 14)], txt: 'A Assistência Social apoia famílias que precisam de ajuda e garante direitos. Solte as correntes e junte Cocos.' },
    { nome: 'Escola de futebol BEC', cores: 6, moves: 31, mask: JANELAS, obs: ob({ 3: '.cc..cc.', 4: '.cc..cc.' }), goals: [G.caixa, cor(5, 14)], txt: 'No esporte a gente aprende a ganhar, a perder e a jogar em equipe. Quebre os caixotes e junte Jangadas.' },
    { nome: 'A ponte do Centro', cores: 5, moves: 31, mask: CHEIO, obs: ob({ 2: 'cc....cc', 5: '..cccc..' }), goals: [G.caixa, cor(2, 16)], txt: 'O Centro se liga aos sítios e às praias por estradas e pontes. Abra os caixotes e siga viagem.' },
    { nome: 'A Casa-grande', cores: 5, moves: 28, mask: CHEIO, obs: null, goals: [cor(0, 15), cor(1, 15)], txt: 'Casas antigas guardam a memória das famílias que fizeram Beberibe crescer. Junte Estrelas-do-mar e Tapiocas.' },
    { nome: 'O engenho de cana', cores: 5, moves: 31, mask: OVAL, obs: ob({ 3: '..gggg..' }), goals: [G.gelo, cor(4, 14)], txt: 'O nome Beberibe, conta a história do município, lembra um lugar onde a cana crescia. Quebre o gelo e junte Cocos.' },
    { nome: 'A casa de farinha', cores: 5, moves: 31, mask: CANTOS, obs: ob({ 2: 'k......k', 5: 'k......k' }), goals: [G.corrente, cor(2, 15)], txt: 'Na casa de farinha todo mundo ajuda: é trabalho em mutirão. Solte as correntes e junte Cajus.' },
    { nome: 'A capelinha', cores: 5, moves: 31, mask: JANELAS, obs: ob({ 3: '.cccccc.' }), goals: [G.caixa, cor(3, 14)], txt: 'As capelas e festas antigas reúnem a comunidade há muitos anos. Abra os caixotes e junte Búzios.' },
    { nome: 'Horta e pomar', cores: 6, moves: 33, mask: CHEIO, obs: ob({ 2: 'g......g', 4: '..gggg..' }), goals: [G.gelo, cor(5, 14)], txt: 'Cuidar da terra é cuidar de todos: a horta alimenta a vizinhança. Quebre o gelo e junte Jangadas.' },
    { nome: 'A ponte do Sítio', cores: 5, moves: 32, mask: CHEIO, obs: ob({ 1: 'cc....cc', 6: 'cc....cc' }), goals: [G.caixa, cor(1, 16)], txt: 'Dos sítios, a estrada segue até o mar. Abra os caixotes e atravesse a ponte.' },
    { nome: 'Bicas da Praia das Fontes', cores: 5, moves: 29, mask: OVAL, obs: null, goals: [cor(4, 16), cor(5, 12)], txt: 'Na Praia das Fontes, a água doce brota nas bicas, ao pé das falésias. Junte Cocos e Jangadas.' },
    { nome: 'Lagoa do Uruaú', cores: 5, moves: 32, mask: CHEIO, obs: ob({ 3: '..pppp..' }), goals: [G.celular, cor(2, 14)], txt: 'Lagoa limpa é vida: peixe, sombra e lazer. Tire os celulares que distraem a turma e junte Cajus.' },
    { nome: 'A Duna do Pôr do Sol', cores: 6, moves: 33, mask: DIAMANTE, obs: null, goals: [cor(0, 18), cor(2, 14)], txt: 'As dunas se movem com o vento e são frágeis: a gente brinca onde é permitido. Junte Estrelas e Cajus.' },
    { nome: 'Foz do Rio Choró', cores: 5, moves: 33, mask: PONTE, obs: ob({ 2: '..kkkk..' }), goals: [G.corrente, cor(3, 14)], txt: 'O rio chega ao mar e leva tudo o que a gente joga nele. Solte as correntes e junte Búzios.' },
    { nome: 'Barraca de tapioca', cores: 5, moves: 32, mask: CHEIO, obs: ob({ 2: 'cc....cc', 3: 'cc....cc' }), goals: [G.caixa, cor(4, 15)], txt: 'Tapioca, côco e caldo de cana: comida que vem da nossa terra e sustenta famílias. Abra os caixotes e junte Cocos.' },
    { nome: 'A ponte das Praias', cores: 6, moves: 34, mask: CHEIO, obs: ob({ 3: 'g.gggg.g' }), goals: [G.gelo, cor(1, 16)], txt: 'Do litoral das Fontes seguimos para os distritos do mar. Quebre o gelo e junte Tapiocas.' },
    { nome: 'Igreja de Parajuru', cores: 5, moves: 30, mask: CANTOS, obs: null, goals: [cor(2, 16), cor(3, 14)], txt: 'Em Parajuru, a igreja de Bom Jesus dos Navegantes olha para o mar e para os pescadores. Junte Cajus e Búzios.' },
    { nome: 'Mirante do Pontal', cores: 5, moves: 32, mask: ESCADA, obs: ob({ 4: '.cccc...' }), goals: [G.caixa, cor(5, 14)], txt: 'Do alto do mirante se vê a costa inteira. Abra os caixotes e junte Jangadas.' },
    { nome: 'Barra da Sucatinga', cores: 5, moves: 33, mask: CHEIO, obs: ob({ 3: 'k.kkkk.k' }), goals: [G.corrente, cor(0, 16)], txt: 'Em Sucatinga, o rio encontra o mar e a pesca ajuda a sustentar famílias. Solte as correntes e junte Estrelas.' },
    { nome: 'Rancho de Paripueira', cores: 6, moves: 34, mask: OVAL, obs: ob({ 3: '.gggggg.' }), goals: [G.gelo, cor(5, 15)], txt: 'Em Paripueira, os pescadores consertam redes e jangadas juntos. Quebre o gelo e junte Jangadas.' },
    { nome: 'Escola de kitesurf', cores: 5, moves: 33, mask: CHEIO, obs: ob({ 2: 'pp....pp' }), goals: [G.celular, cor(1, 16)], txt: 'O vento forte do litoral também vira esporte e turismo. Tire os celulares e junte Tapiocas.' },
    { nome: 'A ponte do Litoral', cores: 6, moves: 35, mask: CHEIO, obs: ob({ 2: 'cc....cc', 5: 'kk....kk' }), goals: [G.caixa, G.corrente], txt: 'Falta pouco: o interior de Beberibe espera os guardiões. Abra os caixotes e solte as correntes.' },
    { nome: 'Cruzeiro de Itapeim', cores: 5, moves: 31, mask: JANELAS, obs: null, goals: [cor(3, 16), cor(4, 14)], txt: 'Itapeim já se chamou Cruzeiro, nome que lembra a cruz da praça. Junte Búzios e Cocos.' },
    { nome: 'Serra do Félix', cores: 6, moves: 34, mask: CHEIO, obs: ob({ 3: 'cc.gg.cc' }), goals: [G.caixa, G.gelo], txt: 'Na Serra do Félix, o interior de Beberibe tem outro clima e outras histórias. Abra os caixotes e quebre o gelo.' },
    { nome: 'Forquilha', cores: 5, moves: 33, mask: CANTOS, obs: ob({ 2: 'k......k', 3: '.cccccc.' }), goals: [G.caixa, G.corrente], txt: 'Cada distrito tem escola, praça e gente que cuida. Abra os caixotes e solte as correntes.' },
    { nome: 'Memorial de Beberibe', cores: 6, moves: 35, mask: CHEIO, obs: ob({ 2: 'g.gggg.g', 5: 'pp....pp' }), goals: [G.gelo, G.celular], txt: 'Um memorial guarda a memória da cidade para quem ainda vai nascer. Quebre o gelo e tire os celulares.' },
    { nome: 'Parque da cidade', cores: 5, moves: 35, mask: DIAMANTE, obs: null, goals: [cor(1, 20), cor(5, 16)], txt: 'Um parque cuidado é lugar de encontro para todas as idades. Junte Tapiocas e Jangadas.' },
    { nome: 'O Grande Troll do Esquecimento', cores: 5, moves: 38, mask: CHEIO, obs: ob({ 7: 'cc....cc' }), goals: [G.troll], troll: T(320, 3), txt: 'O Troll quer que Beberibe esqueça suas histórias, seus lugares e sua gente. Quem escuta o búzio escuta o mar: acerte o Búzio!' }
  ];
  const DICAS = ['Não suba nas falésias nem raspe a areia delas: elas são protegidas e se desgastam.', 'Comprar do artesão da cidade faz o dinheiro ficar na comunidade.', 'Pergunte a um pescador como ele sabe que o tempo vai mudar. Isso também é Geografia.', 'Na sua família alguém borda, pesca, planta ou cozinha algo especial? Peça para aprender.', 'Leve uma sacola quando for à praia e volte com o seu lixo e mais três.', 'Sente com uma pessoa idosa e pergunte: como era aqui quando você era criança?', 'Pergunte na sua escola quem já foi à Praça Matriz em festa antiga e o que mudou.', 'Pergunte onde a sua família resolve documentos e serviços da cidade.', 'Conheça a escola do seu bairro: quem a faz funcionar todos os dias?', 'Ajudar quem precisa é um direito e também um gesto de vizinhança.', 'Esporte é para todo mundo: convide quem costuma ficar de fora.', 'Pergunte a um vizinho como era a estrada quando ele era criança.', 'Visite uma casa antiga com um adulto e peça para contarem a história dela.', 'Pergunte quem na família já trabalhou com cana, mandioca ou roçado.', 'Mutirão é quando muita gente junta faz o trabalho ficar leve.', 'Peça para um mais velho contar uma festa de igreja de antigamente.', 'Plante uma muda: um pé de fruta pode alimentar a rua inteira.', 'Estradas e pontes ligam lugares e também pessoas.', 'Água doce é rara e preciosa: use só o necessário.', 'Lagoa limpa: leve de volta o seu lixo.', 'Dunas são frágeis: fique nas trilhas permitidas.', 'Rio sujo chega ao mar: não jogue lixo na rua nem na água.', 'Prefira comprar comida de quem produz na região.', 'Quem viaja também precisa cuidar do lugar que visita.', 'Pergunte a um pescador como se prepara uma ida ao mar.', 'Os mirantes mostram como a nossa costa é bonita e frágil.', 'Peça a um pescador para explicar como ele lê o vento.', 'Redes e jangadas são consertadas em grupo: ninguém faz tudo sozinho.', 'O vento é força da natureza e pode virar energia e esporte.', 'Cada distrito tem um nome com história: pergunte de onde veio o do seu.', 'Descubra qual é a serra ou o morro mais próximo de você.', 'Escola rural também é lugar de encontro da comunidade.', 'Visite o museu ou a biblioteca da sua cidade: é de graça e é de todos.', 'Parque limpo é parque bonito: cada um faz a sua parte.', 'Você aprendeu, escutou e cuidou: agora conte para alguém!'];
  FASES.forEach((f, i) => { f.dica = DICAS[i] || ''; f.id = i; });

  /* ---- fases extras (fases-extra.js): entram antes da última fase (ponte) de cada ilha ---- */
  if (root.RR_EXTRA) {
    const velhas = FASES.slice(), ini0 = INICIO.slice(), novas = [], novoIni = [];
    ILHAS.forEach((I, i) => {
      novoIni.push(novas.length);
      const base = velhas.slice(ini0[i], ini0[i] + QTD[i]), ex = root.RR_EXTRA[i] || [];
      base.slice(0, -1).forEach(f => novas.push(f));
      ex.forEach((e, j) => {
        const mod = base[(j * 2 + 1) % (base.length - 1)], f = JSON.parse(JSON.stringify(mod));
        delete f.troll; f.nome = e[0]; f.txt = e[1]; f.dica = e[2]; f.extra = true; f.perg = [e[3], [e[4], e[5], e[6]]];
        f.goals = f.goals.map(g => g.t === 'cor' ? { t: 'cor', c: (g.c + j + 1) % 5, n: g.n + 1 + j } : g);
        f.moves = mod.moves + 1; novas.push(f);
      });
      novas.push(base[base.length - 1]);
      QTD[i] = base.length + ex.length;
    });
    FASES.length = 0; novas.forEach(f => FASES.push(f));
    novoIni.forEach((v, i) => { INICIO[i] = v; });
    FASES.forEach((f, i) => { f.id = i; });
  }
  /* 10 fases por ilha (a cada 10 fases muda a ilha): 5 fases originais + 4 extras + o chefe. As imagens 3D acompanham cada fase (imgO / imgE). */
  { let o = 0, e = 0; FASES.forEach(f => { if (f.extra) f.imgE = ++e; else f.imgO = ++o; });
    const keep = [], EXTRAS_QUE_FICAM = [0, 3, 6, 9], nIni = [], nQtd = [];
    ILHAS.forEach((I, i) => {
      const ini = INICIO[i], q = QTD[i], orig = [], ex = [];
      for (let k = 0; k < q - 1; k++) (FASES[ini + k].extra ? ex : orig).push(FASES[ini + k]);
      nIni.push(keep.length);
      orig.slice(0, 5).forEach(f => keep.push(f)); EXTRAS_QUE_FICAM.forEach(j => ex[j] && keep.push(ex[j])); keep.push(FASES[ini + q - 1]);
      nQtd.push(keep.length - nIni[i]);
    });
    FASES.length = 0; keep.forEach(f => FASES.push(f)); nIni.forEach((v, i) => { INICIO[i] = v; QTD[i] = nQtd[i]; }); FASES.forEach((f, i) => { f.id = i; });
  }
  /* ilhas 7 a 20 (ilhas-novas.js) */
  if (root.RR_NOVAS && root.RR_NOVAS_APLICAR) root.RR_NOVAS_APLICAR({ ILHAS, FASES, QTD, INICIO });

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

  const EX = null, OBD = null;
  /* Bombas com contagem regressiva: umas fases com 3 jogadas, outras com 5; algumas fases-prêmio têm uma fileira inteira de bombas.
     [índice da fase (0 = fase 1), jogadas até explodir, posições [linha, coluna] ou fila: linha inteira] */
  /* Desde a fase 7: uma fase com bomba a cada 3 fases (7, 10, 13...). A dificuldade sobe a cada uma: o pavio encurta (9 jogadas até 3) e aparecem mais bombas. As fases-prêmio (75, 125, 155, 195) têm uma fileira inteira. */
  /* fases com jogadas demais: reduz o excesso (acima de 40), sem mexer nas fases de Troll */
  FASES.forEach(f => { if (!f.troll && f.moves > 40) f.moves = 40 + Math.round((f.moves - 40) * .45); });
  /* Mais desafio: menos jogadas. O fator cai de 0,88 (fase 1) até 0,64 (fase 200); as 3 primeiras fases ficam suaves. */
  FASES.forEach((f, i) => { const k = i < 3 ? .95 : .88 - .24 * (i / Math.max(1, FASES.length - 1)); f.moves = Math.max(i < 3 ? 15 : 11, Math.round(f.moves * k)); });
  [10, 16, 17, 18, 25, 26, 27, 33].forEach(i => { FASES[i].moves += 3; });
  /* ainda menos jogadas (pedido: tinha jogadas demais) */
  FASES.forEach((f, i) => { if (!f.troll) f.moves = Math.max(i < 3 ? 14 : 11, Math.round(f.moves * .88)); });
  /* BOMBAS DE CONTAGEM REGRESSIVA EM TODAS AS FASES: o último algarismo do número da fase diz quantas (fase 1 = 1 bomba, fase 5 = 5, fase 10 = 10, fase 21 = 1...). */
  FASES.forEach((f, i) => {
    if (f.especial) return;
    const qtd = (i + 1) % 10 || 10, cd = 10;
    if (!f.obs) f.obs = Array(8).fill('........');
    f.obs = f.obs.slice(); f.bcd = cd;
    const cand = []; for (let r = 1; r <= 6; r++) for (let c = 0; c < 8; c++) cand.push([r, c, (r * 7 + c * 13 + i * 5) % 17]);
    cand.sort((p, q) => p[2] - q[2] || p[0] - q[0] || p[1] - q[1]);
    let colocadas = 0;
    for (const [r, c] of cand) {
      if (colocadas >= qtd) break;
      const row = f.obs[r], on = !f.mask || f.mask[r][c] !== '0';
      if (on && row[c] === '.') { f.obs[r] = row.slice(0, c) + 'z' + row.slice(c + 1); colocadas++; }
    }
    if (!f.goals.some(g => g.t === 'bomba')) f.goals = f.goals.concat([{ t: 'bomba' }]);
    if (i === 74) f.premioBomba = 150;
  });
  const CAP_EXTRA = EX ? EX.CAP : [];
  const ilhaDe = L => { let i = 0; while (i < INICIO.length - 1 && L >= INICIO[i + 1]) i++; return i; };
  /* acesso unificado: número = fase principal; texto ("B1") = fase especial */
  const FASE = L => typeof L === 'string' ? ESPECIAIS.find(e => e.id === L) : FASES[L];
  const ilhaDeFase = L => typeof L === 'string' ? FASE(L).ilha : ilhaDe(L);

  const api = { ILHAS, FASES, ESPECIAIS, TIPOS, INICIO, QTD, ilhaDe, ilhaDeFase, FASE, CAP_EXTRA };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RRFases = api;
})(typeof window !== 'undefined' ? window : globalThis);
