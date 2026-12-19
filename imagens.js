/* Reino do Respeito — troca os desenhos simples pelas imagens prontas da pasta img/ (os desenhos ficam de reserva) */
(function (root) {
  const A = root.RRArte, B = root.RR_IMG_BASE || 'img/';
  const PECA = ['respeito', 'empatia', 'amizade', 'dialogo', 'protecao', 'paz'];
  const ARQ = {
    rh: 'especiais/foguete', rv: 'especiais/foguete', din: 'especiais/dinamite', tnt: 'especiais/bomba', spin: 'especiais/catavento', ball: 'especiais/bola',
    caixa1: 'obstaculos/caixa1', caixa2: 'obstaculos/caixa2', celular1: 'obstaculos/celular1', celular2: 'obstaculos/celular2', corrente: 'obstaculos/corrente',
    gelo1: 'obstaculos/gelo1', gelo2: 'obstaculos/gelo2', gelo3: 'obstaculos/gelo3', gota: 'especiais/gota', fogo: 'obstaculos/fogo'
  };
  PECA.forEach((n, i) => ARQ['p' + i] = 'pecas/' + n);
  const img = c => B + c + '.webp?v=11';
  const URL = {}; for (const k in ARQ) URL[k] = img(ARQ[k]);
  /* Bomba e Catavento: só usam a imagem do Flow se o arquivo estiver listado em assets/img/especiais/lista.js; senão ficam com o desenho em código */
  const ESP = root.RR_ESP_ARQUIVOS || [];
  if (!ESP.includes('bomba')) URL.tnt = A.URL_IC.tnt;
  if (!ESP.includes('catavento')) URL.spin = A.URL_IC.spin;
  // tamanho de cada imagem dentro da casa do tabuleiro
  const ESC = { gelo1: 1.02, gelo2: 1.02, gelo3: 1.02, gota: .78, fogo: .95, caixa1: 1, caixa2: 1, celular1: .98, celular2: .98, corrente: 1.04, rh: .96, rv: .96 };
  for (const k in A.URL_IC) if (!(k in URL)) { URL[k] = (root.RR_OB_ARQUIVOS || []).includes(k) ? img('obstaculos/' + k) : A.URL_IC[k]; ESC[k] = 1; }  // obstáculos novos: se não existir assets/img/obstaculos/ob_NOME.webp, usa o desenho em código

  function makeSprites(px) {
    const out = {};
    return Promise.all(Object.keys(URL).map(k => new Promise(res => {
      const im = new Image();
      const pinta = (src, reserva) => {
        const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d');
        const e = reserva ? 1 : (ESC[k] || .92), w = px * e, h = w * (src.naturalHeight / src.naturalWidth || 1);
        x.translate(px / 2, px / 2); if (k === 'rv' && !reserva) x.rotate(Math.PI / 2);
        x.imageSmoothingQuality = 'high'; x.drawImage(src, -w / 2, -h / 2, w, h); out[k] = c; res();
      };
      im.onload = () => pinta(im);
      im.onerror = () => { const r = new Image(); r.onload = () => pinta(r, true); r.onerror = () => res(); r.src = A.URL_IC[k]; };
      im.src = URL[k];
    }))).then(() => out);
  }

  const tag = (c, w, alt, extra) => `<img src="${img(c)}" alt="${alt || ''}" style="width:${w};height:auto;display:block${extra || ''}" draggable="false">`;
  const px = s => typeof s === 'number' ? s + 'px' : s;
  const TROLL = (w, pose) => tag('personagens/troll-' + (pose || 'corpo'), px(w), 'Troll do Esquecimento');
  const HEROI = (w, humor) => tag('personagens/leo-' + (humor || 'retrato'), px(w), 'Léo');

  const ic = (c, alt) => s => `<img class="icImg" src="${img('interface/' + c)}" alt="${alt}" width="${s}" height="${s}" style="width:${s}px;height:${s}px;object-fit:contain;flex:none" draggable="false">`;
  const IC = Object.assign({}, A.IC, {
    coracao: ic('vida', 'Vidas'), moeda: ic('moeda', 'Moedas'), cristal: ic('cristal', 'Joias'), bau: ic('bau', 'Baú'),
    martelo: ic('martelo', 'Martelo'), ariete: ic('ariete', 'Aríete'), broca: ic('broca', 'Broca'), varinha: ic('varinha', 'Varinha Mágica')
  });
  /* ícones 3D da interface (assets/img/ui3d), quando listados em lista.js */
  const U3 = root.RR_U3D || [];
  [['cadeado', 'Bloqueado'], ['check', 'Feito'], ['engrenagem', 'Configurações']].forEach(([c, alt]) => {
    if (U3.includes(c)) IC[c] = s => `<img class="icImg" src="assets/img/ui3d/${c}.webp" alt="${alt}" width="${s}" height="${s}" style="width:${s}px;height:${s}px;object-fit:contain;flex:none" draggable="false">`;
  });

  /* posição dos três terrenos de cada ilha (centro do terreno, em % da imagem) */
  const LOTES = [
    [[37, 44], [45, 39], [53, 31]],
    [[40.6, 58.1], [28.5, 48.3], [33.2, 32.9], [46.1, 23.1], [64.5, 31.5]],
    [[45.3, 44.1], [56.6, 34.3], [33.6, 53.2], [71.5, 42.7], [47.7, 61.6]],
    [[40.6, 37.1], [50.8, 47.6], [72.7, 45.5], [28.9, 47.6], [53.9, 66.5]],
    [[48.4, 61.6], [33.6, 45.5], [50.8, 31.5], [71.1, 45.5], [60.9, 53.9]],
    [[25.8, 49], [36.7, 35.7], [43, 60.9], [49.2, 46.2], [63.3, 55.3], [53.1, 27.3]],
    [[46, 34], [60, 29], [60, 45]],
    [[45, 36], [67, 45], [55, 58]]
  ];
  /* parte visível de cada imagem de prédio (x0, y0, x1, y1 em fração), para assentar o prédio pronto no mesmo terreno da obra */
  const BBOX = {"1-biblioteca": [0.055, 0.036, 0.948, 0.964], "1-mural": [0.036, 0.146, 0.964, 0.852], "1-patio": [0.036, 0.133, 0.964, 0.867], "2-centro-comunitario": [0.036, 0.07, 0.964, 0.93], "2-ponto-onibus": [0.036, 0.161, 0.964, 0.836], "2-praca": [0.036, 0.148, 0.964, 0.852], "3-arquibancada": [0.036, 0.036, 0.961, 0.964], "3-quadra": [0.036, 0.115, 0.964, 0.885], "3-vestiario": [0.036, 0.049, 0.964, 0.951], "4-central-ajuda": [0.073, 0.036, 0.927, 0.964], "4-praca-wifi": [0.036, 0.151, 0.964, 0.846], "4-torre-sinal": [0.141, 0.036, 0.859, 0.964], "5-arena-gamer": [0.036, 0.154, 0.964, 0.844], "5-laboratorio": [0.036, 0.12, 0.964, 0.88], "5-torre-privacidade": [0.242, 0.036, 0.758, 0.964], "6-jardim": [0.036, 0.091, 0.964, 0.906], "6-ponte": [0.036, 0.167, 0.964, 0.833], "6-sala-escuta": [0.044, 0.036, 0.956, 0.964], "7-casa-familia": [0.036, 0.117, 0.964, 0.883], "7-coordenacao": [0.036, 0.104, 0.964, 0.896], "7-farol": [0.18, 0.036, 0.82, 0.964], "8-anfiteatro": [0.036, 0.146, 0.964, 0.854], "8-arvore-paz": [0.073, 0.036, 0.924, 0.964], "8-castelo": [0.115, 0.036, 0.885, 0.964], "construcao": [0.036, 0.148, 0.964, 0.852]};
  const W_OBRA = 11, W_ENF = 7, AR = 1280 / 714; // larguras em % da ilha: cabem dentro da cerca de cada terreno
  function posLote(p, nome) { // devolve {l, t, w} em % para a imagem 'nome' assentada no terreno p
    const c = BBOX.construcao, b = BBOX[nome] || c;
    const w = W_OBRA * Math.max(1, Math.min(1.15, (c[2] - c[0]) / (b[2] - b[0])));
    const base = p[1] - W_OBRA * AR * .5 + c[3] * W_OBRA * AR;   // chão da obra
    return { l: p[0] - (b[0] + b[2]) / 2 * w, t: base - b[3] * w * AR, w };
  }
  /* ===== objetos assentados no chão =====
     Todas as imagens de img/base/ (prédios, enfeites e etapas de obra) foram tratadas: sem o bloco de terra por baixo
     e com o losango do chão sempre no mesmo lugar da tela 384x640 (centro em 192,530; largura = 90% da tela).
     Assim, qualquer objeto é colocado dizendo só ONDE fica o centro do chão (p, em % da ilha) e a LARGURA do chão (w). */
  const BASE_CX = .5, BASE_CY = 530 / 384, BASE_DW = .9, BASE_RAZAO = 640 / 384;
  const BASE_TOPO = {"predios/6-ponte": 0.547, "decor/arvore": 0.359, "decor/bancos": 0.506, "decor/canteiro": 0.509, "decor/coreto": 0.459, "decor/estatua": 0.441, "decor/fonte": 0.495, "decor/horta": 0.503, "decor/horta2": 0.53, "decor/pomar": 0.478, "decor/pomar2": 0.52, "decor/secretaria": 0.531, "decor/tomate": 0.494, "decor/tomate2": 0.519, "obra/obra-1": 0.566, "obra/obra-2": 0.531, "obra/obra-3": 0.544, "obra/obra-4": 0.541, "obra/obra-5": 0.525, "obra/obra-6": 0.486, "obra/obra-7": 0.495, "obra/obra-8": 0.453, "predios/1-biblioteca": 0.392, "predios/1-mural": 0.492, "predios/1-patio": 0.534, "predios/2-centro-comunitario": 0.456, "predios/2-ponto-onibus": 0.545, "predios/2-praca": 0.531, "predios/3-arquibancada": 0.434, "predios/3-quadra": 0.509, "predios/3-vestiario": 0.444, "predios/4-central-ajuda": 0.4, "predios/4-praca-wifi": 0.547, "predios/4-torre-sinal": 0.167, "predios/5-arena-gamer": 0.548, "predios/5-laboratorio": 0.48, "predios/5-torre-privacidade": 0.017, "predios/6-jardim": 0.502, "predios/6-sala-escuta": 0.436, "predios/7-casa-familia": 0.495, "predios/7-coordenacao": 0.484, "predios/7-farol": 0.205, "predios/8-anfiteatro": 0.528, "predios/8-arvore-paz": 0.145, "predios/8-castelo": 0.364, "predios/construcao": 0.523};
  const W_LOTE = 12.5; // largura do chão de um prédio/obra (cabe no terreno cercado do desenho)
  const ESCALA = { 'predios/5-torre-privacidade': .72, 'predios/4-torre-sinal': .8, 'predios/7-farol': .85, 'predios/8-arvore-paz': .85 };
  const posBase = (p, wChao) => { const w = wChao / BASE_DW; return { l: p[0] - BASE_CX * w, t: p[1] - BASE_CY * w * AR, w }; };
  const DY_LOTE = 2; // o centro do terreno fica um pouco abaixo do ponto marcado em LOTES
  const posObra = (p, w) => posBase([p[0], p[1] + DY_LOTE], w || W_LOTE);
  const OBRA_RAZAO = BASE_RAZAO;
  /* ilha com os prédios: construídos aparecem prontos; os outros mostram a obra */
  /* lugares de grama livre para os enfeites (estátua, fonte...) em cada ilha, em % da imagem */
  const ENFEITES = [ // centro do chão de cada enfeite (na ordem das tarefas de enfeite da ilha), em gramado livre, longe de coqueiros e da água
    [[38.5,60.0], [51.0,54.5], [62.0,57.0], [68.0,41.5], [58.5,49.0], [44.0,59.0]],
    [[68.0,64.0], [60.0,70.0], [47.0,67.0], [30.0,58.0], [43.5,53.0], [63.0,54.0]],
    [[50.5,35.0], [65.5,66.5], [52.0,46.0], [43.5,41.5], [72.0,60.0], [48.0,62.0]],
    [[73.0,67.5], [66.0,63.0], [57.0,67.0], [66.5,49.0], [46.0,40.0], [49.0,55.0], [35.0,60.0]],
    [[57.0,59.0], [68.0,59.0], [55.0,44.5], [64.0,68.0], [51.0,61.0], [78.0,59.0], [47.0,45.0]],
    [[56.0,41.5], [33.0,63.0], [49.0,57.5], [46.5,46.5], [67.0,71.0], [72.0,56.0]],
    [[68,55], [50,56], [46.0,63.5], [70,64], [58,68], [48.5,54.0], [53.5,66.5]],
    [[64.0,66.0], [72.0,65.0], [50.0,66.0], [30.0,62.0], [54.5,33.5], [50.0,48.0], [62.0,40.0]]
  ];
  /* personagens do álbum passeando pelas ruas de cada ilha (aparecem conforme as fases da ilha são vencidas) */
  /* quem passeia em cada ilha: alunos do álbum e gente da comunidade (os primeiros aparecem primeiro) */
  const GENTE_ILHA = [
    ['dandara', 'sheldon', 'merendeira'],
    ['nina', 'henrique', 'sheldon'],
    ['tico', 'sheldon', 'joaquim'],
    ['joaquim', 'nina', 'sheldon'],
    ['duda', 'sheldon', 'tico'],
    ['henrique', 'duda', 'sheldon', 'dandara'],
    ['zefa', 'raimundo', 'conselheira', 'dandara'],
    ['dandara', 'nina', 'vendedora', 'lia2', 'merendeira']
  ];
  const RAZAO = { dandara: 1.356, nina: 1.492, tico: 1.855, henrique: 1.823, duda: 1.153, joaquim: 1.592, sheldon: 1.538, zefa: 0.949, raimundo: 1.29, lia2: 1.342, 'leo-corpo': 2.246, bia: 1.616, davi: 2.7, tito: 2.5, 'professora-ana': 2.14, 'dona-lucia': 2.246, merendeira: 1.981, porteiro: 1.888, pescador: 1.922, 'agente-saude': 2.634, rendeira: 1.823, conselheira: 3.107, vendedora: 2.051 };
  const ALTURA = n => n === 'sheldon' ? 6.5 : n === 'lia2' ? 9.5 : ['dandara', 'nina'].includes(n) ? 10 : 10.5; // % da altura da ilha
  const RUAS = [
    [[56, 40], [55, 52], [63, 49], [40, 57], [47, 47]],
    [[50, 42], [50, 55], [44, 62], [66, 46], [34, 48]],
    [[48, 58], [56, 38], [44, 66], [36, 48], [62, 30]],
    [[49, 40], [49, 55], [60, 62], [40, 64], [66, 40]],
    [[46, 45], [50, 62], [60, 55], [50, 70], [52, 30]],
    [[47, 44], [49, 60], [58, 52], [52, 66], [64, 44]],
    [[50, 42], [46, 54], [40, 62], [54, 46], [56, 30]],
    [[50, 38], [52, 52], [44, 62], [62, 64], [70, 40]]
  ];
  const W_GENTE = 2.6;
  /* ponte para a próxima ilha, na beira direita de cada ilha */
  const PONTES = [[79, 58], [88, 51], [88, 50], [89, 51], [88, 50], [80, 52], [84, 42], [80, 52], [82, 52], [86, 52], [84, 50], [88, 45], [83, 48], [84, 55], [86, 45], [82, 50], [86, 52], [84, 55], [86, 55], [80, 52]];
  const W_PONTE = 13, AR_PONTE = 283 / 768;
  const posPonte = p => ({ l: p[0] - W_PONTE / 2, t: p[1] - W_PONTE * AR_PONTE * AR / 2, w: W_PONTE });
  const maxGente = i => Math.min((RUAS[i] || []).length, (GENTE_ILHA[i] || []).length, 2 + Math.floor(i * 3 / 7)); // poucas pessoas nas primeiras ilhas, mais nas últimas
  const W_CHAO = { 'decor/arvore': 7, 'decor/bancos': 6, 'decor/canteiro': 6, 'decor/coreto': 6.5, 'decor/estatua': 5.5, 'decor/fonte': 6.5, 'decor/horta': 7.5, 'decor/horta2': 7.5, 'decor/pomar': 7.5, 'decor/pomar2': 7.5, 'decor/tomate': 4.5, 'decor/tomate2': 4.5, 'decor/secretaria': 8.5 }; // largura do chão de cada enfeite
  const W_DECOR = { 'decor/horta': 8.5, 'decor/horta2': 8.5, 'decor/pomar': 8, 'decor/pomar2': 8, 'decor/tomate': 4.5, 'decor/tomate2': 4.5, 'decor/secretaria': 9.5 };
  const posEnfeite = (p, nome) => { const w = W_DECOR[nome] || W_ENF; return { l: p[0] - w / 2, t: p[1] - w * AR * .78, w }; };
  /* ===== construções douradas: o lugar de cada uma (a construção k do distrito usa o k-ésimo lugar) ===== */
  const EXTRA = [[50, 50], [44, 46], [58, 52], [40, 56], [62, 40], [36, 40]];
  /* lugares das 15 construções de cada ilha (arte nova): centros dos terrenos cercados, com 2 ou 3 prédios por terreno */
  const TERRENOS = [null,
    [[45.9,23.4],[34.7,32.8],[62.3,30.9],[29.3,48.4],[72.7,44.4],[41.1,58.7],[61.2,56.1]],
    [[56.7,34.5],[46.2,43.1],[71.4,43.5],[35,53.9],[59.7,53],[50,62.3]],
    [[40.8,39],[28,48.3],[49.7,47.6],[72.2,48.3],[39.2,58.7],[61.7,57.3],[53.2,66.3]],
    [[53.6,30.4],[42.1,40.7],[30.3,47.6],[71.8,45.5],[58.2,53.8],[48.1,62.1]],
    [[51,29],[36.9,36.6],[66,37.5],[26.3,49.7],[50.5,47.5],[61.8,56.6],[44.6,61.9]],
    [[64.5,32.8],[72.2,42.9],[25.9,44],[36.9,54.3],[63.4,52.7],[49.2,63.3]],
    [[42.7,37.3],[57.8,34.4],[33.8,50.7],[53.9,49.3],[66.9,44.3],[61.6,64.9]],
    [[54.7,26.1],[64.1,28.6],[29.7,35.6],[23.9,45.1],[72.2,51.3],[64,63.3],[40.9,64.1]],
    [[51.4,24.6],[63.3,32.8],[41.6,32.8],[52.5,42.6],[73,42.9],[64.2,52.9],[57,63.3]],
    [[50.2,26.7],[60.5,32.5],[50.6,42.9],[69.8,43],[36.5,51.9],[62,52.5],[49.9,61.8]],
    [[42.5,29.7],[66.5,31.3],[32,35.4],[49.8,43.5],[71.6,45.2],[30,52.3],[64.7,58.2],[39.9,62.5]],
    [[43.5,30.2],[71.6,39.1],[33.1,40.4],[65.5,53.2],[25.3,54],[49.9,68.1]],
    [[30.9,43.7],[22.3,48.7],[29.5,55.8],[49,46],[66.9,43.1],[70.5,54.5],[64,62.1]],
    [[49.9,29.6],[61.3,36.7],[70.2,45.1],[29.4,47.1],[39.9,55.5],[48.6,64.5]],
    [[28.9,45.9],[35.3,52.4],[43.3,60.5],[50.6,66.7],[57.8,59.9],[65.3,51.5],[71.7,45.4]],
    [[22.7,44.8],[30.5,52.9],[50.5,68.3],[68.4,55.5],[75.5,46.8],[29.7,34.5],[38,27.5]],
    [[44,32.8],[56.3,32.3],[33.7,41.7],[67.8,41.7],[33.8,53.6],[66.6,53.4],[56.9,63.7],[43.9,64.7]],
    [[46.3,41.5],[54.7,48.7],[38.9,47.6],[47.3,54.6],[30.6,54.1],[39.5,61.9]],
    [[29.2,51.8],[37.5,59.4],[50.8,56.9],[61.7,60.2],[70.6,53.2],[49.5,66.9]]];
  const SLOT = [[-4,-1.8],[4,1],[0,3.2]], W_SPOT = 10.5, W_SPOT_N = 9.5;
  const SPOTS = TERRENOS.map((T, i) => {
    if (!T) return i === 0 ? [[46,33],[58,32],[40,40],[52,40],[64,40],[34,47],[46,47],[58,47],[70,47],[40,54],[52,54],[64,54],[76,54],[28,61],[64,61]].map(p => [p[0], p[1], W_SPOT]) : null;
    return Array.from({ length: 15 }, (_, k) => { const t = T[k % T.length], s = SLOT[Math.floor(k / T.length)] || SLOT[2]; return [t[0] + s[0], t[1] + s[1] + 2.2, i > 5 ? W_SPOT_N : W_SPOT]; });
  });
  /* afasta as construções de cada ilha para ninguém ficar em cima de ninguém (só a base do prédio conta; um pode ficar atrás do outro) */
  SPOTS.forEach((sp, i) => {
    if (!sp || !TERRENOS[i]) return;
    const N = 10, home = sp.slice(0, N).map(p => p.slice()), P = sp.slice(0, N);
    const hw = p => p[2] * .46, hh = p => p[2] * AR * 130 / 120 * .2;
    for (let it = 0; it < 260; it++) {
      for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
        const A1 = P[a], B1 = P[b], dx = B1[0] - A1[0], dy = B1[1] - A1[1], ox = hw(A1) + hw(B1) - Math.abs(dx), oy = hh(A1) + hh(B1) - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox / (hw(A1) + hw(B1)) < oy / (hh(A1) + hh(B1))) { const m = (dx >= 0 ? 1 : -1) * ox / 2 * 1.02; A1[0] -= m; B1[0] += m; }
          else { const m = (dy >= 0 ? 1 : -1) * oy / 2 * 1.02; A1[1] -= m; B1[1] += m; }
        }
      }
      P.forEach((p, k) => { p[0] += (home[k][0] - p[0]) * .01; p[1] += (home[k][1] - p[1]) * .01; p[0] = Math.max(11, Math.min(89, p[0])); p[1] = Math.max(24, Math.min(80, p[1])); });
    }
    P.forEach((p, k) => { p[0] = +p[0].toFixed(1); p[1] = +p[1].toFixed(1); sp[k] = p; });
  });
  const spotCons = (art, k) => {   // [x, y do chão, largura em % da ilha]
    if (SPOTS[art] && SPOTS[art][k]) return SPOTS[art][k];
    const L = LOTES[art].length;
    if (k < L) return [LOTES[art][k][0], LOTES[art][k][1] + DY_LOTE + 2, 11.5];
    const e = ENFEITES[art][k - L]; if (e) return [e[0], e[1] + 1, 9.5];
    const x = EXTRA[(k - L - ENFEITES[art].length) % EXTRA.length]; return [x[0], x[1], 9.5];
  };
  const posCons = (sp, c) => { const esc = root.RRConst ? root.RRConst.escala(c) : 1, w = sp[2] * esc, h = w * AR * 130 / 120; return { l: sp[0] - w / 2, t: sp[1] - h * 118 / 130, w }; };
  const caminho = c => c === 'ponte' ? 'decor/ponte' : c.startsWith('decor/') ? c : 'predios/' + c;
  function ilha(i, I, built, h, comCeu, gente) {
    const i0 = i, EST = (root.RR_ESTADO && root.RR_ESTADO(i0)) || { lib: [], preco: () => 0 };
    const propria = (root.RR_ILHAS_PROPRIAS || []).includes(i + 1);   // arte nova feita no Flow (assets/img/ilhas/lista.js)
    const matiz = !propria && I && I.matiz; if (!propria && I && I.art !== undefined) i = I.art; // ilhas da Parte 2 reutilizam a arte e as posições de uma ilha original
    const pecas = [];
    const nG = Math.min(maxGente(i), Math.max(0, gente | 0));
    for (let g = 0; g < nG; g++) {
      const p = RUAS[i][g], nome = (GENTE_ILHA[i] || [])[g]; if (!nome) continue;
      const hh = ALTURA(nome), w = hh / ((RAZAO[nome] || 2.2) * AR);
      pecas.push(`<img class="lote gente${nome === 'rendeira' ? ' parado' : ''}" src="${img('personagens/' + nome)}" alt="" style="left:${p[0] - w / 2}%;top:${p[1] - hh}%;width:${w}%;z-index:${Math.round(p[1])};animation-delay:-${g * 1.7}s${g % 2 ? ';--vira:-1' : ''}" draggable="false">`);
    }
    const prox = (root.RR_ESTADO && root.RR_ESTADO(i)) ? (root.RR_ESTADO(i).prox) : (built ? built.indexOf(0) : 0);
    I.cons.forEach((c, k) => {
      if (c[3] === 'ponte') return;
      const ok = built && built[k], sp = spotCons(i, k);
      if (ok) { const q = posCons(sp, c); pecas.push(`<img class="lote pronto dourada" data-k="${k}" src="${root.RRConst.url(c, img)}" alt="${c[0]}" style="left:${q.l}%;top:${q.t}%;width:${q.w}%;aspect-ratio:120/130;z-index:${Math.round(sp[1])}" draggable="false">`); }
      else if (EST.lib[k]) {
        const q = posBase([sp[0], sp[1] - 2], 7);
        pecas.push(`<img class="lote obra pronta" data-k="${k}" src="${img('base/predios/construcao')}" alt="" style="left:${q.l}%;top:${q.t}%;width:${q.w}%;z-index:${Math.round(sp[1])}" draggable="false">`);
        pecas.push(`<button class="lote balao" data-i="${i0}" data-k="${k}" style="left:${sp[0]}%;top:${sp[1] - sp[2] * AR * .9}%;z-index:${Math.round(sp[1]) + 40}"><small>${c[0]}</small><span class="preco"><i class="gem"></i>${EST.preco(k)}</span></button>`);
      }
      else if (k === prox && !(built && built[k])) { const q = posBase([sp[0], sp[1] - 2], 7); pecas.push(`<img class="lote obra" data-k="${k}" src="${img('base/predios/construcao')}" alt="Próxima construção" style="left:${q.l}%;top:${q.t}%;width:${q.w}%;z-index:${Math.round(sp[1])};opacity:.55;filter:grayscale(.6)" draggable="false">`); }
    });
    I.cons.forEach((c, k) => {
      if (c[3] !== 'ponte' || !(built && built[k]) || !PONTES[i]) return;
      const q = posPonte(PONTES[i]);
      pecas.push(`<img class="lote pronto ponte" data-k="${k}" src="${img('decor/ponte')}" alt="${c[0]}" style="left:${q.l}%;top:${q.t}%;width:${q.w}%;z-index:${Math.round(PONTES[i][1])}" draggable="false">`);
    });
    return `<div class="ilhaImg${comCeu ? ' ceu' : ''}" style="${h ? `height:${h}px;` : ''}"><img class="base" src="${img('ilhas/ilha-' + (i + 1))}" alt="${I.nome}" draggable="false"${matiz ? ` style="filter:hue-rotate(${matiz}deg) saturate(1.05)"` : ''}>${pecas.join('')}</div>`;
  }
  const predio = (c, w) => `<img class="miniImg" src="${img(caminho(c))}" alt="" style="width:${px(w || 44)};height:${px(w || 44)}" draggable="false">`;

  root.RRArte = Object.assign({}, A, { SPOTS, URL_IC: URL, makeSprites, TROLL, HEROI, IC, ilha, predio, IMG: img, LOTES, posLote, ENFEITES, posEnfeite, maxGente, PONTES, posPonte, posObra, OBRA_RAZAO, posBase, W_CHAO, W_LOTE, ESCALA, BASE_TOPO, spotCons, posCons });
})(window);
