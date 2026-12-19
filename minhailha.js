/* Guardiões de Beberibe · MINHA ILHA = FAZENDA (regras no estilo Hay Day, ver fazenda.js). Estrada fixa, campos para plantar, terreno da casa, bichos, banca e pedidos.
   (histórico) construtor de cidade
   Ganha-se ao cumprir a 5ª missão do dia. O mundo é uma grade de células: o jogador PINTA o chão (grama, terra, asfalto, calçada), coloca peças pequenas, arrasta a tela
   para os lados, dá zoom, liga o modo noite (os postes e casas acendem) e COMPRA terrenos vizinhos para expandir a ilha.
   Dados em S.mi = { v:2, nome, tem:{}, itens:[{u,id,x,y}] (x,y em células), chao:{"c,r":"t|a|c|g"}, lotes:["2,2",...], prox }.
   Peças novas: acrescente linhas em assets/img/mi/lista.js (RR_MI_EXTRA) com a imagem em assets/img/mi/. */
(function () {
  const MIN = 3, ms = () => (S.cont && S.cont.missoes) || 0;
  const A = p => 'assets/img/' + p + '.webp?v=2';
  const CS = 56, ESC = .65, LOTE = 8, GL = 9, GB = 5, N = LOTE * GL;
  /* visão isométrica (estilo Hay Day): célula = losango TW×TH; PX/PY convertem célula → pixel do mundo, INV faz o caminho de volta */
  const TW = 80, TH = 40, SP = 64, OX = N * TW / 2, OY = 190, WW = N * TW, HH = N * TH + OY + 90;
  const PX = (c, r) => (c - r) * TW / 2 + OX, PY = (c, r) => (c + r) * TH / 2 + OY, INV = (X, Y) => { const a = (X - OX) / (TW / 2), b = (Y - OY) / (TH / 2); return [(a + b) / 2, (b - a) / 2]; };                  // célula em px, células por terreno, terrenos por lado, células por lado
  /* id: [nome, categoria, imagem, largura em células, moedas, joias, missões exigidas (prêmio), luz] */
  const CAT = {
    casa_praia: ['Casa de praia', 'casas', 'mi/casa-praia', 3.4, 0, 0, 5, 1],
    sobrado:    ['Sobrado colonial', 'casas', 'mi/sobrado', 2.5, 0, 60, 0, 1],
    picape:     ['Picape de cocos', 'carros', 'mi/picape', 1.5, 0, 0, 10],
    buggy:      ['Buggy das dunas', 'carros', 'mi/buggy', 1.5, 0, 40],
    jangada:    ['Jangada', 'carros', 'mi/jangada', 2, 250, 0],
    mesa:       ['Mesa com guarda-sol', 'moveis', 'mi/mesa', 1.5, 0, 0, 15],
    rede:       ['Rede entre coqueiros', 'moveis', 'mi/rede', 2, 180, 0],
    jardim:     ['Banco e lampião', 'moveis', 'mi/jardim', 1.6, 120, 0, 0, 1],
    bancos:     ['Bancos da praça', 'moveis', 'decor/bancos', 1.3, 90, 0],
    lagoa:      ['Lagoa com cachoeira', 'cenario', 'mi/lagoa', 3, 0, 35],
    trofeu:     ['Fonte do Campeão', 'cenario', 'mi/trofeu', 1.8, 0, 0, 99],
    arvore:     ['Árvore frondosa', 'cenario', 'decor/arvore', 1.3, 60, 0],
    canteiro:   ['Canteiro de flores', 'cenario', 'decor/canteiro', 1.2, 80, 0],
    horta:      ['Horta', 'cenario', 'decor/horta', 1.6, 140, 0],
    pomar:      ['Pomar', 'cenario', 'decor/pomar', 1.8, 200, 0],
    tomate:     ['Plantação de tomate', 'cenario', 'decor/tomate', 1.5, 160, 0],
    fonte:      ['Fonte da praça', 'cenario', 'decor/fonte', 1.6, 0, 20],
    coreto:     ['Coreto', 'cenario', 'decor/coreto', 2, 0, 25, 0, 1],
    estatua:    ['Estátua do Guardião', 'cenario', 'decor/estatua', 1.3, 0, 30]
  };
  const EXTRA = window.RR_MI_EXTRA || [];           // [{id,nome,cat,img,w,moedas,joias,luz}] vindo de assets/img/mi/lista.js
  EXTRA.forEach(e => { CAT[e.id] = [e.nome, e.cat, 'mi/' + e.img, e.w || 1.2, e.moedas || 0, e.joias || 0, e.req || 0, e.luz ? 1 : 0, e.luzY]; });
  const CATS = [['faz', '🚜 Fazenda'], ['casas', '🏠 Casas'], ['carros', '🚗 Carros'], ['moveis', '🪑 Móveis'], ['cenario', '🌴 Cenário'], ['urbano', '🚦 Cidade']];
  const CHAO = { g: ['Grama', 0, 'solo-grama'], t: ['Caminho de terra', 0, 'solo-terra'], a: ['Asfalto', 5, 'solo-asfalto'], c: ['Calçada', 2, 'solo-calcada'], f: ['Faixa de pedestre', 8, 'solo-asfalto'] }, PALETA = ['g', 't', 'c'];
  const PERS = { dandara: .95, nina: 1.5, tico: .8, henrique: .75, duda: 1.1, joaquim: .85 }; // largura do personagem em células
  const NOMES = ['Ilha do Sol', 'Refúgio do Mar', 'Recanto dos Guardiões', 'Ilha Coqueiral', 'Porto Feliz', 'Ilha da Jangada'];
  const mi = () => S.mi;
  let el = null, mundo = null, cv = null, ctx = null, vista = null, sel = null, painel = false, pintar = null, noite = false, tx = 0, ty = 0, z = 1, imgs = {};

  const liberada = () => ms() >= MIN;
  const lotes = () => mi().lotes;
  const dono = (c, r) => c >= 0 && r >= 0 && c < N && r < N && lotes().includes(Math.floor(c / LOTE) + ',' + Math.floor(r / LOTE));
  const baseL = k => { const [a, b] = k.split(',').map(Number); return a < GB && b < GB; }, precoLote = () => 400 * lotes().filter(baseL).length;
  const heroiKey = () => { const k = ((RRMeta.HEROIS[S.heroi || 'leo'] || {}).arq || 'dandara').replace('-retrato', ''); return PERS[k] ? k : 'dandara'; };

  function premiosAuto() { if (!S.mi) return; Object.keys(S.miPre || {}).forEach(id => { S.mi.tem[id] = 1; }); S.miPre = {};
    Object.keys(CAT).forEach(id => { const r = CAT[id][6]; if (r && r <= ms() && r !== 99 && !S.mi.tem[id]) { S.mi.tem[id] = 1; S.mi.novo = (S.mi.novo || []).concat(id); } }); }


  function migrar() {
    const m = S.mi; if (!m || m.v === 2) return;
    const nv = { v: 2, nome: m.nome || 'Minha ilha', tem: m.tem || {}, chao: {}, lotes: ['2,2'], prox: m.prox || 4, itens: [] };
    (m.itens || []).forEach(o => nv.itens.push({ u: o.u, id: o.id, x: 20 + (o.x - 50) / 10, y: 20 + (o.y - 60) / 10 }));
    S.mi = nv; guardar();
  }
  function abrir() {
    if (!liberada()) { toast(`Cumpra ${MIN} missões do dia para ganhar sua ilha! (${ms()}/${MIN})`); som('erro'); return; }
    if (!S.mi) { criar(); return; }
    migrar(); if (!S.mi.faz) { RRFaz.init(S.mi); guardar(); setTimeout(() => toast('Sua ilha virou uma fazenda! As peças da cidade foram para o inventário (Loja > Colocar).'), 700); }
    premiosAuto(); montar();
    if (S.mi.novo && S.mi.novo.length) { const n = S.mi.novo.map(i => CAT[i][0]).join(', '); S.mi.novo = []; guardar(); setTimeout(() => toast('Prêmio por missões: ' + n + '!'), 600); }
  }
  function criar() {
    const sug = NOMES[Math.floor(Math.random() * NOMES.length)];
    el = el || document.createElement('div'); el.id = 'miTela'; document.body.appendChild(el);
    el.innerHTML = `<div class="miNovo"><h2>Parabéns! Você ganhou uma ilha!</h2><p>Dê um nome para a sua ilha. Nela você planta, colhe, cria bichos e vende na banca da estrada.</p>
      <input id="miNome" maxlength="22" value="${sug}" autocomplete="off"><div class="miSug">${NOMES.map(n => `<button data-nome="${n}">${n}</button>`).join('')}</div>
      <p class="miAviso">O nome da ilha só aparece para você.</p><button class="btn" id="miOk">Criar minha ilha</button><button class="btn peq cinza" id="miSai">Depois</button></div>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.nome) document.getElementById('miNome').value = b.dataset.nome;
      else if (b.id === 'miSai') fechar();
      else if (b.id === 'miOk') { const nome = (document.getElementById('miNome').value || '').trim().slice(0, 22) || sug;
        S.mi = { v: 2, nome, tem: { casa_praia: 1 }, chao: {}, lotes: ['2,2'], prox: 4, itens: [{ u: 1, id: '@eu', x: 22.9, y: 20.9 }, { u: 2, id: '@sheldon', x: 22.0, y: 21.2 }] }; RRFaz.init(S.mi);
        guardar(); som('construir'); premiosAuto(); montar(); } };
  }

  /* ---------- peças ---------- */
  const acessorios = () => { const eq = ((S.deco || {}).eq || {})[S.heroi || 'leo'] || {}, a = window.RR_ACESS || [], o = []; ['corpo', 'cabeca', 'rosto'].forEach(sl => { const x = a.find(v => v.id === eq[sl]); if (x && x.id !== 'bandana') o.push(x); }); return o; };
  const CAB = { dandara: 62, nina: 46, tico: 62, henrique: 58, duda: 50, joaquim: 62 };
  function htmlEu(h) { const w = CAB[h] || 55; return `<img class="miCorpo" src="assets/img/personagens/${h}-corpo.webp" alt="" draggable="false">` + acessorios().map(x => { const u = 'assets/img/acessorios/' + x.img + '.webp';
    const st = x.slot === 'cabeca' ? `left:50%;top:10%;width:${w * 1.25}%;transform:translate(-50%,-100%)` : x.slot === 'rosto' ? `left:50%;top:12.5%;width:${w * .72}%;transform:translate(-50%,-50%)` : `left:50%;top:24%;width:${x.id === 'capa' ? 96 : 88}%;transform:translateX(-50%)`;
    return `<img class="miAc" src="${u}" style="${st}" alt="" draggable="false">`; }).join(''); }
  const temBandana = () => (((S.deco || {}).eq || {})[S.heroi || 'leo'] || {}).corpo === 'bandana';
  function itemEl(o) {
    if (o.id.indexOf('faz_') === 0) { const b = RRFaz.BLD[o.id]; if (!b) return null; const d = document.createElement('div'), wp = b.w * ESC * SP * (o.s || 1); d.dataset.u = o.u; d.dataset.id = o.id; d.className = 'miIt miFaz'; d.innerHTML = RRFaz.icone(o.id.slice(4), b.e) + `<small>${b.n}</small>`;
      d.style.cssText = `left:${PX(o.x, o.y)}px;top:${PY(o.x, o.y)}px;width:${wp}px;font-size:${wp * .62}px;z-index:${Math.round((o.x + o.y) * 10)}`; if (sel === o.u) d.classList.add('sel'); return d; }
    const d = document.createElement(o.id[0] === '@' ? 'div' : 'img'); d.dataset.u = o.u; d.className = 'miIt';
    let w;
    if (o.id === '@eu') { const h = heroiKey(); w = PERS[h] * ESC / .65 * .8 * SP / CS; d.classList.add('miEu'); d.innerHTML = htmlEu(h); }
    else if (o.id === '@sheldon') { w = .62 * SP / CS; d.classList.add('miEu'); d.innerHTML = '<img class="miCorpo" src="assets/img/personagens/sheldon-corpo.webp" alt="" draggable="false">' + (temBandana() ? '<img class="miAc" src="assets/img/acessorios/bandana.webp" style="left:46%;top:38%;width:46%;transform:translate(-50%,-50%)" alt="" draggable="false">' : ''); }
    else { const c = CAT[o.id]; if (!c) return null; d.src = A(c[2]); d.draggable = false; w = c[3] * ESC * SP / CS; if (c[7]) d.dataset.luz = 1; }
    d.style.cssText = `left:${PX(o.x, o.y)}px;top:${PY(o.x, o.y)}px;width:${w * CS * (o.s || 1)}px;z-index:${Math.round((o.x + o.y) * 10)}`; if (sel === o.u) d.classList.add('sel'); return d;
  }

  /* ---------- chão (canvas) ---------- */
  /* blocos de rua em 3D (opcionais): rua-ASFALTO|TERRA-reta|curva|t|cruz|fim .webp. Se faltar algum, usa o chão simples. Convenção: reta liga L-O; curva liga S-L; T liga O-L-S; fim liga só S. */
  const RUAS = ['asfalto', 'terra'], FORMAS = ['reta', 'curva', 't', 'cruz', 'fim', 'faixa'];
  function carregaRuas() { RUAS.forEach(r => FORMAS.forEach(f => { const k = 'rua-' + r + '-' + f; if (imgs[k] !== undefined) return; imgs[k] = null; const i = new Image(); i.onload = () => { imgs[k] = i; if (ctx) desenha(); }; i.src = A('mi/' + k).replace('v=2', 'v=4'); })); }
  const ehRua = (c, r) => { const t = tipo(c, r); return t === 'a' || t === 't' || t === 'f'; };
  /* devolve [forma, giros de 90° no sentido horário] a partir de quais lados têm rua (N=0, L=1, S=2, O=3) */
  function formaRua(c, r) {
    const v2 = mi().faz && mi().faz.v2, d = [ehRua(c, r - 1) && !(v2 && r === RRFaz.ROAD + 1 && tipo(c, r - 1) === 'a'), ehRua(c + 1, r), ehRua(c, r + 1) && !(v2 && r === RRFaz.ROAD && tipo(c, r + 1) === 'a'), ehRua(c - 1, r)], n = d.filter(Boolean).length;
    if (n === 0) return ['fim', 0];
    if (n === 1) return ['fim', (d.indexOf(true) - 2 + 4) % 4];
    if (n === 4) return ['cruz', 0];
    if (n === 3) return ['t', d.indexOf(false)];
    if (d[1] && d[3]) return ['reta', 0]; if (d[0] && d[2]) return ['reta', 1];
    for (let k = 0; k < 4; k++) if (d[(2 + k) % 4] && d[(1 + k) % 4]) return ['curva', k];   // base liga S e L; cada giro leva S→O→N→L
    return ['reta', 0];
  }
  function carregar(cb) { const nomes = ['grama', 'areia', 'agua', 'terra', 'asfalto', 'calcada']; let n = 0; nomes.forEach(k => { if (imgs[k]) { if (++n === nomes.length) cb(); return; } const i = new Image(); i.onload = i.onerror = () => { imgs[k] = i; if (++n === nomes.length) cb(); }; i.src = A('mi/solo-' + k).replace('v=2','v=6'); }); }
  /* ilha de formato orgânico (estilo ISLANDERS): máscaras suaves geradas a partir dos lotes comprados */
  let redes = 0, masc = null, mascK = '', temp = null;
  const rnd = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; };
  function caixaBorra(a, w, h, r) { const t = new Float32Array(w * h); for (let p = 0; p < 3; p++) { for (let y = 0; y < h; y++) { let s = 0; const o = y * w; for (let x = -r; x <= r; x++) s += a[o + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { t[o + x] = s / (2 * r + 1); s += a[o + Math.min(w - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
      for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * r + 1); s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } } } }
  function fazMascara(inset) {
    const Q = 4, W = N * Q, c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, W); g.fillStyle = '#fff';
    const L = LOTE * Q, has = (x, y) => lotes().includes(x + ',' + y);
    lotes().forEach(k => { const [lx, ly] = k.split(',').map(Number), R = rnd('lote' + k);
      const lado = (dx, dy) => has(lx + dx, ly + dy) ? -1.2 : inset + R() * 2.4;       // dentro do lote: negativo = avança sobre o vizinho
      const e = lado(-1, 0), d = lado(1, 0), t = lado(0, -1), bx = lado(0, 1);
      g.fillRect(lx * L + e, ly * L + t, L - e - d, L - t - bx);
      // saliências de praia nos lados voltados para o mar
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => { if (has(lx + dx, ly + dy)) return; const n = 2 + Math.floor(R() * 2); for (let i = 0; i < n; i++) { const u = .2 + R() * .6, r = 2.2 + R() * 2.2, px = dx ? (dx < 0 ? lx * L + inset + 1 : (lx + 1) * L - inset - 1) : lx * L + u * L, py = dy ? (dy < 0 ? ly * L + inset + 1 : (ly + 1) * L - inset - 1) : ly * L + u * L; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); } }); });
    const id = g.getImageData(0, 0, W, W), a = new Float32Array(W * W); for (let i = 0; i < a.length; i++) a[i] = id.data[i * 4] / 255; caixaBorra(a, W, W, 2);
    for (let i = 0; i < a.length; i++) { const v = Math.min(1, Math.max(0, (a[i] - .5) * 5 + .5)); id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = 255; id.data[i * 4 + 3] = v * 255; }
    g.putImageData(id, 0, 0); return c;
  }
  function mascaras() { const k = lotes().slice().sort().join('|'); if (masc && mascK === k) return masc; mascK = k; masc = { fora: fazMascara(0), dentro: fazMascara(3.6), meio: fazMascara(2.2) }; return masc; }
  function desenha() {
    if (!ctx || !imgs.grama || !imgs.areia) return; const D = 1, W = cv.width, H = cv.height, M = mascaras(), ISO = [TW / 2, TH / 2, -TW / 2, TH / 2, OX, OY];
    if (!temp) temp = document.createElement('canvas'); if (temp.width !== W) { temp.width = W; temp.height = H; }
    const tc = temp.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    const camada = (fn, mk, dy, alfa) => { tc.setTransform(1, 0, 0, 1, 0, 0); tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, W, H); tc.setTransform(...ISO); const old = ctx; ctx = tc; fn(); ctx = old;
      tc.setTransform(TW / 2, TH / 2, -TW / 2, TH / 2, OX, OY + (dy || 0)); tc.globalCompositeOperation = 'destination-in'; tc.drawImage(mk, 0, 0, N, N); tc.setTransform(1, 0, 0, 1, 0, 0); tc.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alfa || 1; ctx.drawImage(temp, 0, 0); ctx.globalAlpha = 1; };
    const todas = (f, ext) => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { if (dono(c, r) || (ext && (dono(c - 1, r) || dono(c + 1, r) || dono(c, r - 1) || dono(c, r + 1) || dono(c - 1, r - 1) || dono(c + 1, r - 1) || dono(c - 1, r + 1) || dono(c + 1, r + 1)))) f(c, r); } };
    const tile = (im, c, r) => ctx.drawImage(im, c, r, 1.012, 1.012);
    camada(() => { todas((c, r) => { const i = imgs.terra || imgs.grama; tile(i, c, r); }, true); ctx.fillStyle = 'rgba(40,20,0,.42)'; ctx.fillRect(0, 0, N, N); }, M.fora, 34);           // barranco (frente da ilha)
    camada(() => todas((c, r) => tile(imgs.areia, c, r), true), M.fora, 0);                                                                                             // praia
    camada(() => todas((c, r) => pinta(c, r, 'g')), M.dentro, 0);                                                                                                       // grama
    camada(() => todas((c, r) => pinta(c, r, 'p')), M.meio, 0);                                                                                                         // ruas e calçadas
  }
  function tipo(c, r) {
    if (!dono(c, r)) return 'agua';
    if (r === RRFaz.ROAD || (r === RRFaz.ROAD + 1 && mi().faz && mi().faz.v2)) return 'a';                                   // estrada fixa da fazenda
    if (mi().faz && mi().faz.campos[c + ',' + r] !== undefined) return 'k';   // campo de plantio
    const t = (mi().chao || {})[c + ',' + r]; if (t) return t;
    // borda da ilha vira areia
    if (!dono(c - 1, r) || !dono(c + 1, r) || !dono(c, r - 1) || !dono(c, r + 1)) return 'areia';
    return 'g';
  }
  const IMG_DE = { k: 'terra', f: 'asfalto', g: 'grama', a: 'asfalto', t: 'terra', c: 'calcada', areia: 'areia', agua: 'agua' };
  function pinta(c, r, modo) {
    const k = tipo(c, r), pint = k === 'a' || k === 't' || k === 'f' || k === 'c' || k === 'k';
    if (k === 'agua' || (modo === 'p') !== pint) { if (!(modo === 'g' && !pint && k !== 'agua')) return; }
    const im = imgs[pint ? IMG_DE[k] : 'grama']; if (!im) return; const x = c, y = r, E = 1.012;
    if (k === 'k') { ctx.drawImage(im, x, y, E, E); ctx.fillStyle = 'rgba(70,32,6,.42)'; ctx.fillRect(x, y, 1, 1); ctx.strokeStyle = 'rgba(255,214,140,.6)'; ctx.lineWidth = .05; ctx.strokeRect(x + .04, y + .04, .92, .92); return; }
    if (k === 'a' || k === 't' || k === 'f') { const [f0, g] = formaRua(c, r), f = k === 'f' && f0 === 'reta' ? 'faixa' : f0, bl = imgs['rua-' + (k === 't' ? 'terra' : 'asfalto') + '-' + f];
      if (bl) { ctx.save(); ctx.translate(x + .5, y + .5); ctx.rotate(g * Math.PI / 2); ctx.drawImage(bl, -.506, -.506, E, E); ctx.restore(); return; } }
    ctx.drawImage(im, x, y, E, E);
    if (k === 'a' || k === 't' || k === 'f') { const lado = (dc, dr) => { const t2 = tipo(c + dc, r + dr); return t2 !== k && t2 !== 'agua'; }, w = .04;
      ctx.fillStyle = k !== 't' ? 'rgba(0,0,0,.28)' : 'rgba(60,30,0,.22)'; if (lado(0, -1)) ctx.fillRect(x, y, 1, w); if (lado(0, 1)) ctx.fillRect(x, y + 1 - w, 1, w); if (lado(-1, 0)) ctx.fillRect(x, y, w, 1); if (lado(1, 0)) ctx.fillRect(x + 1 - w, y, w, 1); }
  }

  /* ---------- montagem ---------- */
  function montar(manter) {
    el = el || document.createElement('div'); el.id = 'miTela'; if (!el.isConnected) document.body.appendChild(el); el.onclick = null;
    const antes = manter && vista ? { tx, ty, z } : null;
    if (!manter) { clearTimeout(entra); entra = setTimeout(() => { if (!el) return; try { tocarMusica('faz-musica'); sonsFazenda(); } catch (e) { } }, 5000); }   /* a música do jogo toca 5 s e some, entra o áudio da fazenda */
    el.innerHTML = `<div class="miTopo"><button class="miX" data-a="sair">✕</button><b class="miTit">${mi().nome}</b><button class="miLapis" data-a="nome">✏️</button></div>
      <div class="miHud" id="miHud"></div><div class="miFerr" id="miFerr"></div>
      <div class="miLado"><button data-f="abrir:arm">📦<small>Armazém</small></button><button data-f="abrir:ped" id="miBPed">🚚<small>Pedidos</small></button><button data-f="colhertudo" id="miBCol">🧺<small>Colher</small></button><button data-f="abrir:plantar">🌱<small>Plantar</small></button><button data-f="abrir:exp">🗺<small>Expandir</small></button><button data-f="tutreset">❓<small>Ajuda</small></button></div>
      <div class="miVista" id="miVista"><div class="miMundo" id="miMundo"><canvas id="miCv"></canvas><div class="miPecas" id="miPecas"></div><div class="miNuvens" id="miNuvens"></div><div class="miLotes" id="miLotes"></div><div class="miBolhas" id="miBolhas"></div><div class="miNoite" id="miNoite"></div></div></div>
      <div class="miChao ${pintar ? 'on' : ''}" id="miChao">${(mi().nome === 'ADMIN' ? ['g', 't', 'c', 'a', 'f'] : PALETA).map(k => `<button data-brush="${k}" class="${pintar === k ? 'sel' : ''}"><i style="background-image:url(${A('mi/' + CHAO[k][2])})"></i><span>${CHAO[k][0]}</span><small>${CHAO[k][1] ? '🪙' + CHAO[k][1] + '/cél.' : 'grátis'}</small></button>`).join('')}</div>
      <div class="miBarra"><button class="btn peq ${painel ? 'laranja' : ''}" data-a="loja">🛍️ Loja</button><button class="btn peq ${pintar ? 'laranja' : 'azul'}" data-a="chao">🛤️ Caminhos</button><button class="btn peq verde" data-a="terra">🌍 Terra</button><button class="btn peq ${noite ? 'laranja' : 'cinza'}" data-a="noite">${noite ? '☀️ Dia' : '🌙 Noite'}</button><button class="btn peq azul miMM" data-a="menos" ${sel ? '' : 'disabled'} aria-label="Diminuir peça">➖</button><button class="btn peq azul miMM" data-a="mais" ${sel ? '' : 'disabled'} aria-label="Aumentar peça">➕</button><button class="btn peq cinza" data-a="guardar" ${semGuardar(sel) ? 'disabled' : ''} aria-label="Guardar peça no inventário">🗑</button></div>
      <div class="miPainel ${painel ? 'on' : ''}" id="miPainel"></div>`;
    vista = document.getElementById('miVista'); vista.style.filter = noite ? 'brightness(.5) saturate(.9) hue-rotate(8deg)' : ''; mundo = document.getElementById('miMundo'); cv = document.getElementById('miCv');
    cv.width = WW; cv.height = HH; cv.style.width = WW + 'px'; cv.style.height = HH + 'px'; ctx = cv.getContext('2d');
    mundo.style.width = WW + 'px'; mundo.style.height = HH + 'px';
    if (antes) { tx = antes.tx; ty = antes.ty; z = antes.z; } else { z = Math.min(1, (vista.clientWidth - 12) / (LOTE * TW) * 1.4); const cc = 2 * LOTE + LOTE / 2; tx = vista.clientWidth / 2 - PX(cc, cc) * z; ty = vista.clientHeight / 2 - PY(cc, cc) * z; }
    aplica(); carregar(() => { desenha(); carregaRuas(); }); camada(); nuvens(); balaoLotes(); lojaPainel(); noiteFx(); hud(); ferrChip(); RRFaz.tutIniciar(); clearInterval(relogio); relogio = setInterval(ticar, 1000);
    const tit = el.querySelector('.miTit'); if (tit) { let n = 0, t0 = 0; tit.onclick = () => { const t = Date.now(); n = t - t0 < 700 ? n + 1 : 1; t0 = t; if (n >= 7) { n = 0; if (confirm('Montar a ilha VITRINE (tudo comprado, muitas plantações e bichos) para gravar vídeo? A fazenda atual fica salva como cópia.')) { RRFaz.vitrine(); montar(); toast('Ilha vitrine pronta!'); } } }; }
    el.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const a = b.dataset.a; if (b.dataset.f) { som('click'); RRFaz.agir(b.dataset.f); return; } if (b.dataset.brush) { pintar = pintar === b.dataset.brush ? null : b.dataset.brush; ferr = null; montar(true); return; }
      som('click');
      if (a === 'sair') fechar();
      else if (a === 'loja') { painel = !painel; if (painel) { pintar = null; ferr = null; } montar(true); }
      else if (a === 'chao') { pintar = pintar ? null : 'g'; painel = false; ferr = null; montar(true); }
      else if (a === 'terra') { const b2 = document.querySelector('.miLote'); if (!b2) { toast('Você já comprou todas as terras!'); } else { const bx = parseFloat(b2.style.left), by = parseFloat(b2.style.top); tx = vista.clientWidth / 2 - bx * z; ty = vista.clientHeight / 2 - by * z; limita(); aplica(); toast('Toque no balão verde para comprar esta terra.'); } }
      else if (a === 'noite') { noite = !noite; montar(true); }
      else if (a === 'ferrx') { ferr = null; ferrChip(); }
      else if ((a === 'mais' || a === 'menos') && sel) { const it = mi().itens.find(o => o.u === sel); if (it) { it.s = Math.max(.4, Math.min(2.6, +((it.s || 1) * (a === 'mais' ? 1.12 : 1 / 1.12)).toFixed(3))); guardar(); camada(); } }
      else if (a === 'guardar' && sel) { const g0 = mi().itens.find(o => o.u === sel); if (g0 && CAT[g0.id]) { mi().tem[g0.id] = 1; toast('Guardada no inventário! Reponha pela Loja > Colocar.'); } mi().itens = mi().itens.filter(o => o.u !== sel); sel = null; guardar(); montar(true); }
      else if (a === 'nome') { const n = prompt('Nome da ilha (só você vê):', mi().nome); if (n && n.trim()) { mi().nome = n.trim().slice(0, 22); guardar(); montar(true); } }
      else if (b.dataset.cat) { cat = b.dataset.cat; montar(true); }
      else if (b.dataset.buy) comprar(b.dataset.buy); else if (b.dataset.put) colocar(b.dataset.put); else if (b.dataset.lote) comprarLote(b.dataset.lote); };
    gestos();
  }
  let cat = 'faz', entra = 0, esporadico = 0;
  /* de vez em quando, baixinho: bicho ou trator da fazenda */
  function sonsFazenda() { clearTimeout(esporadico); esporadico = setTimeout(() => { if (!el) return; const l = ['faz-galinha', 'faz-vaca', 'faz-galo', 'faz-cavalo', 'faz-trator']; try { som(l[Math.floor(Math.random() * l.length)], .22); } catch (e) { } sonsFazenda(); }, 12000 + Math.random() * 15000); }
  let ferrIni = 0, ferr = null, relogio = 0, sigC = '';
  const semGuardar = u => { if (!u) return true; if (String(u).startsWith('@')) return true; const o = mi().itens.find(x => x.u === u); return !o || o.id.indexOf('faz_') === 0; };
  const hud = () => { const h = document.getElementById('miHud'); if (h) h.innerHTML = RRFaz.hudHtml(); const bp = document.getElementById('miBPed'), bc = document.getElementById('miBCol'); if (bp) bp.classList.toggle('al', RRFaz.entregaveis() > 0); if (bc) bc.classList.toggle('al', RRFaz.prontos() > 0); };
  const ferrChip = () => { const f = document.getElementById('miFerr'); if (!f) return; if (!ferr) { f.innerHTML = ''; f.className = 'miFerr'; return; } f.className = 'miFerr on'; f.innerHTML = (ferr.t === 'campo' ? `Toque na grama para criar campos (🪙 ${mi().faz ? 20 + 10 * Math.max(0, Object.keys(mi().faz.campos).length - 6) : 20} cada)` : `Plantando ${RRFaz.PROD[ferr.cul].e} ${RRFaz.PROD[ferr.cul].n}: toque nos campos vazios`) + ' <button data-a="ferrx">✕</button>'; };
  /* plantas e avisos dos campos: um elemento por campo ocupado, na mesma pilha de profundidade das peças */
  function camposDom(forca) {
    const P = document.getElementById('miPecas'); if (!P || !mi().faz) return; const ks = Object.keys(mi().faz.campos).filter(k => mi().faz.campos[k]);
    const sg = ks.map(k => { const e = RRFaz.est(k); return k + e.st + (e.st === 'cresce' ? (e.pct < .4 ? 0 : 1) : ''); }).join('|');
    if (forca || sg !== sigC) { sigC = sg; P.querySelectorAll('.miCampo').forEach(x => x.remove());
      ks.forEach(k => { const [c, r] = k.split(',').map(Number), e = RRFaz.est(k), pr = RRFaz.PROD[e.c.c], est = e.st === 'pronto' ? 2 : e.pct < .4 ? 0 : 1, em = est === 0 ? '🌱' : est === 1 ? '🌿' : pr.e, d = document.createElement('div');
        d.className = 'miCampo ' + (e.st === 'pronto' ? 'pronto' : ''); d.dataset.k = k; d.innerHTML = RRFaz.icone(e.c.c + '-' + est, em) + (e.st === 'pronto' ? '<u>✔</u>' : '<i><b></b></i>');
        d.style.cssText = `left:${PX(c + .5, r + .5)}px;top:${PY(c + .5, r + .5) + 6}px;z-index:${Math.round((c + r + 1) * 10) - 1}`; P.appendChild(d); }); }
    P.querySelectorAll('.miCampo:not(.pronto)').forEach(d => { const e = RRFaz.est(d.dataset.k), b = d.querySelector('i b'); if (b && e.st === 'cresce') b.style.width = Math.round(e.pct * 100) + '%'; });
  }
  function ticar() { if (!el) return; { const m = mi(), f = m && m.faz; if (m && m.nome === 'ADMIN' && f && f.tut === 'fim' && !f.enc) { RRFaz.encher(); montar(); return; } if (m && m.nome === 'ADMIN' && f && f.tut === 'fim' && !f.ex2) { RRFaz.liberarTudo(); montar(); return; } if (m && m.nome === 'ADMIN' && f && f.tut === 'fim' && !f.ex4) { RRFaz.presente(); montar(); return; } } camposDom(false); hud(); RRFaz.tick(); document.querySelectorAll('.miFaz').forEach(d => { if (d.dataset.id === 'faz_caminhao') d.classList.toggle('fora', !!(mi().faz.cam && mi().faz.cam > Date.now())); const o = mi().itens.find(x => x.u === +d.dataset.u); d.classList.toggle('alerta', !!(o && RRFaz.alerta(o))); }); }
  RRFaz.ligar({ remonta: () => { if (el) montar(true); }, motorista: txt => { document.querySelectorAll('.miMot').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'miMot'; d.innerHTML = '<div class="mImg">' + RRFaz.icone('motorista', '👷') + '</div><b>' + txt + '</b>'; el.appendChild(d); setTimeout(() => d.remove(), 4200); }, cat: () => Object.keys(CAT).map(i => [i, CAT[i][1], CAT[i][3]]), raiz: () => el, refresh: () => { hud(); camposDom(false); ticar(); renderTopo(); }, redesenha: () => { desenha(); camposDom(true); },
    zoom: () => z, pos: (c, r) => [PX(c, r), PY(c, r)], bolhas: () => document.getElementById('miBolhas'), ferr: () => ferr, setFerr: f => { ferr = f; pintar = null; painel = false; montar(true); },
    tipo: (c, r) => tipo(c, r), gramaLivre: (c, r) => tipo(c, r) === 'g' && !mi().itens.some(o => o.id[0] !== '@' && Math.abs(o.x - c - .5) < .6 && Math.abs(o.y - r - .5) < .6),
    centro: () => { const r = vista.getBoundingClientRect(); return INV((r.width / 2 - tx) / z, (r.height / 2 - ty) / z); }, fechaLoja: () => { painel = false; montar(true); },
    voa: (k, txt) => { const [c, r] = k.split(',').map(Number), d = document.createElement('div'); d.className = 'miVoa'; d.textContent = txt; d.style.cssText = `left:${PX(c + .5, r + .5)}px;top:${PY(c + .5, r + .5) - 10}px`; const B = document.getElementById('miBolhas'); if (B) { B.appendChild(d); setTimeout(() => d.remove(), 1100); } } });
  const aplica = () => { if (mundo) mundo.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; };
  function limita() { const vw = vista.clientWidth, vh = vista.clientHeight, W = WW * z, H2 = HH * z; tx = Math.min(vw * .6, Math.max(vw * .4 - W, tx)); ty = Math.min(vh * .6, Math.max(vh * .4 - H2, ty)); }
  function camada() {
    const P = document.getElementById('miPecas'); if (!P) return; P.innerHTML = '';
    mi().itens.slice().sort((a, b) => a.y - b.y).forEach(o => { const e = itemEl(o); if (e) P.appendChild(e); });
    camposDom(true); noiteFx();
  }
  function noiteFx() {
    const Nz = document.getElementById('miNoite'); if (!Nz) return; Nz.className = 'miNoite' + (noite ? ' on' : ''); Nz.innerHTML = '';
    if (!noite) return;
    mi().itens.forEach(o => { const c = CAT[o.id]; if (!c || !c[7]) return; const g = document.createElement('i'); const w = c[3] * ESC * SP; g.style.cssText = `left:${PX(o.x, o.y)}px;top:${PY(o.x, o.y) - (c[8] ? c[8] * ESC * SP : c[3] * ESC * SP * .45)}px;width:${w * 2.2}px;height:${w * 2.2}px;margin:${-w * 1.1}px 0 0 ${-w * 1.1}px`; Nz.appendChild(g); });
  }

  /* nuvens sobre as terras bloqueadas: somem quando a terra é comprada. Arte 3D em assets/img/mi/nuvem1..3.webp (se faltar, usa uma névoa simples) */
  let nuvImgs = null;
  function sondaNuvens(cb) { if (nuvImgs) return cb(); nuvImgs = []; let n = 0; [1, 2, 3, 4].forEach(i => { const im = new Image(); im.onload = () => { nuvImgs.push('mi/nuvem' + i); if (++n === 4) cb(); }; im.onerror = () => { if (++n === 4) cb(); }; im.src = A('mi/nuvem' + i); }); }
  function nuvens() {
    const Nv = document.getElementById('miNuvens'); if (!Nv) return;
    sondaNuvens(() => { if (!document.getElementById('miNuvens')) return;
      for (let ly = 0; ly < GL; ly++) for (let lx = 0; lx < GL; lx++) { const k = lx + ',' + ly, ex = Nv.querySelector(`[data-nl="${k}"]`);
        if (lotes().includes(k)) { if (ex && !ex.classList.contains('some')) { ex.classList.add('some'); setTimeout(() => ex.remove(), 1100); } continue; }
        if (ex) continue; if (!lotes().some(q => { const [a, b] = q.split(',').map(Number); return Math.max(Math.abs(a - lx), Math.abs(b - ly)) <= 1; })) continue; const d = document.createElement('div'); d.className = 'miNuvem'; d.dataset.nl = k; const cx0 = PX(lx * LOTE + LOTE / 2, ly * LOTE + LOTE / 2), cy0 = PY(lx * LOTE + LOTE / 2, ly * LOTE + LOTE / 2), BW = LOTE * TW, BH = LOTE * TH; d.style.cssText = `left:${cx0 - BW / 2}px;top:${cy0 - BH / 2}px;width:${BW}px;height:${BH}px`;
        if (!nuvImgs.length) d.classList.add('nevoa');
        else { const pos = [[.3, -.02, .4], [.02, .22, .4], [.58, .22, .4], [.3, .3, .4], [.3, .55, .4]]; d.innerHTML = pos.map(([x, y, w], i) => `<img src="${A(nuvImgs[(lx * 3 + ly * 5 + i) % nuvImgs.length])}" alt="" draggable="false" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;animation-delay:${-i * 1.7}s">`).join(''); }
        Nv.appendChild(d); } });
  }
  function balaoLotes() {
    const L = document.getElementById('miLotes'); if (!L) return; L.innerHTML = '';
    if (lotes().length >= GL * GL) return;
    for (let ly = 0; ly < GL; ly++) for (let lx = 0; lx < GL; lx++) { const k = lx + ',' + ly; if (lotes().includes(k) || !baseL(k)) continue;
      const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => lotes().includes((lx + a) + ',' + (ly + b))); if (!viz) continue;
      const b = document.createElement('button'); b.dataset.lote = k; b.className = 'miLote'; b.style.cssText = `left:${PX((lx + .5) * LOTE, (ly + .5) * LOTE)}px;top:${PY((lx + .5) * LOTE, (ly + .5) * LOTE)}px`;
      b.innerHTML = `<small>Comprar terra</small><span>🪙 ${precoLote()}</span>`; L.appendChild(b); }
  }
  function comprarLote(k) {
    const p = precoLote(); if (S.moedas < p) { som('erro'); toast(`Faltam ${p - S.moedas} moedas para comprar esta terra.`); return; }
    S.moedas -= p; mi().lotes.push(k); guardar(); som('construir'); renderTopo(); toast('Terra comprada! Sua ilha cresceu.'); desenha(); nuvens(); balaoLotes();
  }

  /* ---------- gestos: arrastar a tela, zoom, mover peças e pintar o chão ---------- */
  function botoes(on, char) { const q = k => el.querySelector('[data-a=' + k + ']'); ['menos', 'mais'].forEach(k => { const b = q(k); if (b) b.disabled = !on; }); const g = q('guardar'); if (g) g.disabled = !on || !!char || semGuardar(sel); }
  function gestos() {
    const ptr = new Map(); let modo = null, ref = null, item = null, pinch = null, custo = 0, avisou = false, ini = [0, 0], moveu = false;
    const mundoXY = (e) => { const r = vista.getBoundingClientRect(); return INV((e.clientX - r.left - tx) / z, (e.clientY - r.top - ty) / z); };
    const pinta1 = (e) => { const [x, y] = mundoXY(e), c = Math.floor(x), r = Math.floor(y); if (!dono(c, r) || r === RRFaz.ROAD || tipo(c, r) === 'k') return; const k = c + ',' + r, atual = tipo(c, r), b = pintar;
      if (atual === b || (b === 'g' && !(mi().chao || {})[k])) return; const pr = CHAO[b][1]; if (pr && S.moedas < pr) { if (!avisou) { avisou = true; som('erro'); toast('Moedas insuficientes para pintar mais ruas.'); } return; }
      S.moedas -= pr; custo += pr; mi().chao = mi().chao || {}; if (b === 'g') delete mi().chao[k]; else mi().chao[k] = b; if (!redes) redes = requestAnimationFrame(() => { redes = 0; desenha(); }); };
    vista.onpointerdown = e => { if (e.target.closest('.miLote') || e.target.closest('.miBolha')) return; vista.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z, cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 }; modo = 'pinch'; return; }
      const it = ferr ? null : e.target.closest('.miIt');
      if (pintar && !it) { modo = 'pintar'; custo = 0; avisou = false; pinta1(e); return; }          // um toque = um pedaço (não pinta arrastando)
      if (it) { const u = +it.dataset.u; sel = u; item = mi().itens.find(o => o.u === u); document.querySelectorAll('.miIt').forEach(x => x.classList.toggle('sel', +x.dataset.u === sel)); botoes(true, item.id[0] === '@');
        const [x, y] = mundoXY(e); ref = [x - item.x, y - item.y]; modo = 'item'; ini = [e.clientX, e.clientY]; moveu = false; it.classList.add('pega'); return; }
      if (sel) { sel = null; document.querySelectorAll('.miIt.sel').forEach(x => x.classList.remove('sel')); botoes(false); }
      modo = 'pan'; ref = [e.clientX - tx, e.clientY - ty]; ini = [e.clientX, e.clientY]; moveu = false; };
    vista.onpointermove = e => { if (!ptr.has(e.pointerId)) return; ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (modo === 'pinch' && ptr.size >= 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), nz = Math.max(.14, Math.min(2.4, pinch.z * d / pinch.d)), r = vista.getBoundingClientRect(), px = pinch.cx - r.left, py = pinch.cy - r.top; tx = px - (px - tx) * nz / z; ty = py - (py - ty) * nz / z; z = nz; limita(); aplica(); return; }
      if (modo === 'pan') { if (Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 8) moveu = true; tx = e.clientX - ref[0]; ty = e.clientY - ref[1]; limita(); aplica(); }
            else if (modo === 'item' && item) { if (Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 8) moveu = true; const [x, y] = mundoXY(e); item.x = Math.max(.5, Math.min(N - .5, x - ref[0])); item.y = Math.max(.5, Math.min(N - .5, y - ref[1])); const t = document.querySelector(`.miIt[data-u="${item.u}"]`); if (t) { t.style.left = PX(item.x, item.y) + 'px'; t.style.top = PY(item.x, item.y) + 'px'; t.style.zIndex = Math.round((item.x + item.y) * 10); } } };
    const fim = e => { ptr.delete(e.pointerId); if (modo === 'pinch') { if (ptr.size < 2) modo = null; return; }
      if (modo === 'item') { document.querySelectorAll('.miIt.pega').forEach(x => x.classList.remove('pega')); noiteFx(); guardar(); if (!moveu && item && item.id.indexOf('faz_') === 0) RRFaz.abrirBld(item); }
      if (modo === 'pan') { if (!moveu) { const [x, y] = mundoXY(e), c = Math.floor(x), r = Math.floor(y); RRFaz.fechaBolha(); if (ferr && ferr.t === 'campo') RRFaz.comprarCampo(c, r); else if (mi().faz && mi().faz.campos[c + ',' + r] !== undefined) RRFaz.toque(c, r); } } if (modo === 'pintar') { guardar(); renderTopo(); } modo = null; item = null; };
    vista.onpointerup = vista.onpointercancel = fim;
    vista.onwheel = e => { e.preventDefault(); const nz = Math.max(.14, Math.min(2.4, z * (e.deltaY < 0 ? 1.12 : 1 / 1.12))), r = vista.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; tx = px - (px - tx) * nz / z; ty = py - (py - ty) * nz / z; z = nz; limita(); aplica(); };
  }

  /* ---------- loja da ilha ---------- */
  function lojaPainel() {
    const P = document.getElementById('miPainel'); if (!P || !painel) return;
    const ids = Object.keys(CAT).filter(i => CAT[i][1] === cat);
    if (cat === 'faz') { P.innerHTML = `<div class="miAbas">${CATS.map(([k, n]) => `<button data-cat="${k}" class="${k === cat ? 'sel' : ''}">${n}</button>`).join('')}<button data-a="loja" style="background:#e2663f;color:#fff;border-color:#b9381f">✕</button><span class="miSaldo">🪙 ${S.moedas} · 💎 ${S.cristais || 0}</span></div>` + RRFaz.lojaHtml(); return; }
    P.innerHTML = `<div class="miAbas">${CATS.map(([k, n]) => `<button data-cat="${k}" class="${k === cat ? 'sel' : ''}">${n}</button>`).join('')}<button data-a="loja" style="background:#e2663f;color:#fff;border-color:#b9381f">✕</button><span class="miSaldo">🪙 ${S.moedas} · 💎 ${S.cristais}</span></div>
      <div class="miGrade">${ids.length ? ids.map(id => { const c = CAT[id], tem = mi().tem[id], req = c[6];
        const bt = tem ? `<button class="btn peq" data-put="${id}">Colocar</button>` : req === 99 ? '<small>🏆 Prêmio do campeonato</small>' : req ? `<small>🔒 Cumpra ${req} missões (${Math.min(ms(), req)}/${req})</small>`
          : `<button class="btn peq ${(c[4] ? S.moedas >= c[4] : S.cristais >= c[5]) ? 'azul' : 'cinza'}" data-buy="${id}">${c[4] ? '🪙 ' + c[4] : '💎 ' + c[5]}</button>`;
        return `<div class="miCard ${tem ? '' : 'lock'}"><img src="${A(c[2])}" alt=""><b>${c[0]}</b>${bt}</div>`; }).join('') : '<p class="miVazio">Postes, semáforos, placas e cercas chegam em breve!</p>'}</div>`;
  }
  function comprar(id) { const c = CAT[id]; if ((c[4] && S.moedas < c[4]) || (c[5] && S.cristais < c[5])) { som('erro'); toast(c[4] ? 'Moedas insuficientes.' : `Faltam ${c[5] - S.cristais} joias.`); return; }
    S.moedas -= c[4] || 0; S.cristais -= c[5] || 0; mi().tem[id] = 1; guardar(); som('construir'); renderTopo(); toast('Comprado! Toque em Colocar.'); montar(true); }
  function colocar(id) { const u = (mi().prox = (mi().prox || 4) + 1), r = vista.getBoundingClientRect(), [x, y] = INV((r.width / 2 - tx) / z, (r.height / 2 - ty) / z);
    mi().itens.push({ u, id, x, y }); sel = u; painel = false; guardar(); som('coletar'); montar(true); toast('Arraste a peça para onde quiser!'); }
  function fechar() { RRFaz.tutParar(); clearInterval(relogio); clearTimeout(entra); clearTimeout(esporadico); try { tocarMusica('exploracao'); } catch (e) { } RRFaz.fechaModal(); ferr = null; if (el) { el.remove(); el = null; vista = mundo = cv = ctx = null; } sel = null; pintar = null; painel = false; if (typeof renderReino === 'function') renderReino(); }

  window.RRMinhaIlha = { abrir, liberada, MIN, ms, premiar: id => { if (S.mi) { S.mi.tem[id] = 1; guardar(); } else { S.miPre = S.miPre || {}; S.miPre[id] = 1; guardar(); } } };
  const st = document.createElement('style'); st.textContent = `
#miTela{position:fixed;inset:0;z-index:99990;background:#2aa6c9;display:flex;flex-direction:column;align-items:center;overflow:hidden;font-family:"Nunito",sans-serif;touch-action:none}
.miTopo{position:absolute;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:10px;padding:6px 14px;border-radius:20px;background:linear-gradient(#7a1626,#4a0a16);border:3px solid #ffcf3f;color:#ffe97a}.miTit{font:400 22px "Lilita One","Nunito",sans-serif;white-space:nowrap}
.miX,.miLapis{width:36px;height:36px;border-radius:50%;border:3px solid #ffcf3f;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-size:17px;font-weight:900}.miLapis{background:linear-gradient(#7cc4ff,#1f5fbf)}
.miVista{position:absolute;inset:0;overflow:hidden;cursor:grab;touch-action:none;background:#34b8cc url(assets/img/mi/solo-agua.webp?v=6) 0 0/140px}
.miMundo{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}.miMundo canvas{position:absolute;left:0;top:0;image-rendering:auto}
.miPecas,.miNoite,.miLotes{position:absolute;inset:0;pointer-events:none}.miPecas{pointer-events:none}
.miIt{position:absolute;height:auto;transform:translate(-50%,-100%);pointer-events:auto;touch-action:none;cursor:pointer;filter:drop-shadow(0 3px 2px rgba(0,30,60,.4));user-select:none;-webkit-user-drag:none}
.miIt.miEu{filter:drop-shadow(0 3px 2px rgba(0,30,60,.4))}.miEu img{position:absolute;height:auto;pointer-events:none}.miEu img.miCorpo{position:static;width:100%;display:block}.miEu .miAc{position:absolute}
.miIt.sel{outline:2px dashed #fff;outline-offset:2px}.miIt.pega{filter:drop-shadow(0 8px 6px rgba(0,30,60,.5)) brightness(1.1)}
.miLote{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 10px;border-radius:14px;border:3px solid #ffcf3f;background:linear-gradient(#5fd33c,#2c9a14);color:#fff;font-family:"Lilita One","Nunito",sans-serif;box-shadow:0 3px 0 #14500a,0 0 16px rgba(255,236,120,.9);animation:miPula 1.2s ease-in-out infinite;z-index:3}
.miLote small{font-size:13px;text-shadow:0 1px 0 #14500a}.miLote span{font-size:18px;text-shadow:0 2px 0 #14500a}@keyframes miPula{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.08)}}
.miNoite.on{background:rgba(8,16,70,.25);mix-blend-mode:multiply}.miNoite.on i{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,236,140,.95),rgba(255,200,60,.35) 45%,rgba(255,200,60,0) 70%);mix-blend-mode:screen;pointer-events:none}
.miChao{position:absolute;left:50%;transform:translate(-50%,20px);bottom:calc(76px + env(safe-area-inset-bottom));z-index:5;display:none;gap:6px;padding:6px 8px;border-radius:16px;border:3px solid #ffcf3f;background:linear-gradient(#2a4f9a,#13306a)}.miChao.on{display:flex;transform:translate(-50%,0)}
.miChao button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 6px;border-radius:12px;border:3px solid transparent;background:rgba(255,255,255,.12);color:#fff;font-weight:900;font-size:11px}.miChao button.sel{border-color:#ffcf3f;background:rgba(255,207,63,.3)}.miChao i{width:34px;height:34px;border-radius:8px;border:2px solid #fff;background-size:cover}.miChao small{font-size:10px;opacity:.9}
.miBarra{position:absolute;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));z-index:5;display:flex;gap:4px;padding:6px 7px;max-width:98vw;border-radius:18px;border:3px solid #ffcf3f;background:linear-gradient(#2a4f9a,#13306a)}.miBarra .btn{font-size:13.5px!important;padding:6px 8px!important;height:auto!important;min-height:0!important;width:auto!important;white-space:nowrap}
.miPainel{position:absolute;left:0;right:0;bottom:0;max-height:55vh;transform:translateY(105%);transition:transform .25s;background:linear-gradient(#fff6d8,#f0dca8);border-top:4px solid #c98a00;border-radius:22px 22px 0 0;padding:10px;overflow-y:auto;z-index:6}.miPainel.on{transform:none}
.miAbas{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}.miAbas button{padding:6px 10px;border-radius:12px;border:2px solid #c98a00;background:#fff;font-weight:900;color:#4a2a00}.miAbas button.sel{background:#ffcf3f}.miSaldo{margin-left:auto;font-weight:900;color:#12457f}
.miGrade{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.miCard{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px 8px;border-radius:14px;background:#fffdf4;border:3px solid #c98a00;text-align:center}.miCard img{height:66px;object-fit:contain}.miCard b{font-size:12px;color:#4a2a00;line-height:1.1}.miCard small{font-size:11px;font-weight:900;color:#7a2a2a}.miCard.lock img{filter:grayscale(.8) brightness(.9)}.miVazio{grid-column:1/-1;text-align:center;font-weight:800;color:#6a4a10}
.miNovo{margin:auto;width:min(92vw,520px);padding:16px;border-radius:24px;background:linear-gradient(#fff6d8,#f0dca8);border:5px solid #c98a00;text-align:center;color:#4a2a00}.miNovo h2{margin:0 0 4px;font:400 26px "Lilita One","Nunito",sans-serif;color:#7a1626}
#miNome{width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:3px solid #c98a00;font:900 20px "Nunito",sans-serif;text-align:center}.miSug{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.miSug button{padding:4px 10px;border-radius:12px;border:2px solid #c98a00;background:#fff;font-weight:800;font-size:13px}.miAviso{font-size:12px;font-weight:800;margin:4px}`;
  st.textContent += `
#miTut{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(10px,env(safe-area-inset-top)) + 128px);z-index:25;width:min(92vw,420px);box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:16px;background:#fff6d8;border:4px solid #e2663f;color:#4a2a00;font:900 14px "Nunito",sans-serif;box-shadow:0 4px 0 #8a2a10}#miTut b{flex:1}
#miMao{position:absolute;z-index:30;pointer-events:none;font-size:46px;line-height:1;transform:translate(-30%,-8%);animation:miToca .8s ease-in-out infinite;filter:drop-shadow(0 3px 2px rgba(0,0,0,.5))}@keyframes miToca{50%{transform:translate(-30%,-8%) translateY(-14px)}}
.tutAlvo{outline:4px solid #ffe97a!important;outline-offset:3px;border-radius:12px;animation:miAlvo .8s ease-in-out infinite}@keyframes miAlvo{50%{box-shadow:0 0 22px 6px #ffe97a}}

.miHud{position:absolute;top:calc(max(10px,env(safe-area-inset-top)) + 54px);left:50%;transform:translateX(-50%);z-index:5;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:96vw;pointer-events:none}
.miHud span{padding:3px 9px;border-radius:12px;background:rgba(10,30,70,.78);border:2px solid #ffcf3f;color:#fff;font:900 13px "Nunito",sans-serif;white-space:nowrap}
.miNv{display:flex;align-items:center;gap:5px}.miNv i{display:block;width:44px;height:8px;border-radius:5px;background:#12306a;overflow:hidden}.miNv b{display:block;height:100%;background:#5fd33c}
.miFerr{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:6;display:none;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:#2c9a14;border:3px solid #ffcf3f;color:#fff;font:900 13px "Nunito",sans-serif;text-align:center;max-width:92vw}.miFerr.on{display:flex}.miFerr button{width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:#e2663f;color:#fff;font-weight:900}
.miLado{position:absolute;right:6px;top:34%;z-index:5;display:flex;flex-direction:column;gap:6px}
.miLado button{display:flex;flex-direction:column;align-items:center;width:54px;padding:4px 0;border-radius:14px;border:3px solid #ffcf3f;background:linear-gradient(#2a4f9a,#13306a);color:#fff;font-size:22px;line-height:1.1}.miLado small{font:900 9px "Nunito",sans-serif}
.miLado button.al{animation:miPula2 1s ease-in-out infinite;border-color:#fff;box-shadow:0 0 12px #ffe97a}@keyframes miPula2{50%{transform:scale(1.1)}}
.miCampo{position:absolute;transform:translate(-50%,-70%);pointer-events:none;text-align:center;font-size:30px;line-height:1;filter:drop-shadow(0 2px 1px rgba(0,0,0,.35))}
.miCampo .fI{width:84px;display:block}.miCampo:has(img.fI){transform:translate(-50%,-100%);margin-top:22px}.miCampo i{display:block;width:34px;height:5px;margin:2px auto 0;border-radius:3px;background:rgba(0,0,0,.45);overflow:hidden}.miCampo i b{display:block;height:100%;width:0;background:#7be04a}
.miCampo.pronto{animation:none}.miCampo u{animation:miAnel 1.8s ease-out infinite;border:2px solid #fff;box-sizing:content-box;position:absolute;right:-8px;top:-6px;font-size:13px;text-decoration:none;background:#2c9a14;color:#fff;border-radius:50%;width:18px;height:18px;line-height:18px;font-weight:900}@keyframes miSalta{50%{translate:0 -10px}}@keyframes miAnel{0%{box-shadow:0 0 0 0 rgba(120,255,80,.95)}70%,100%{box-shadow:0 0 0 11px rgba(120,255,80,0)}}
.miFaz{text-align:center;line-height:1}.miFaz .fE{display:block}.miFaz .fI{width:100%;display:block}.miFaz small{display:block;font:900 11px "Nunito",sans-serif;color:#fff;background:rgba(0,0,0,.5);border-radius:8px;padding:1px 6px;margin:2px auto 0;width:max-content;max-width:100%}
.miFaz.fora{display:none}.miMot{position:absolute;z-index:40;left:50%;top:118px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:max-content;max-width:88%;padding:8px 14px 8px 8px;border-radius:18px;background:#fff8e1;border:3px solid #ffcf3f;box-shadow:0 6px 18px rgba(0,0,0,.4);color:#5a3200;font:900 15px/1.2 "Nunito",sans-serif;animation:miMotIn .4s ease-out,miMotOut .4s 3.8s forwards}.miMot .mImg{width:64px;height:64px;flex:none;font-size:46px;display:flex;align-items:center;justify-content:center}.miMot .mImg img{width:100%;height:100%;object-fit:contain}@keyframes miMotIn{from{opacity:0;transform:translate(-50%,-20px)}}@keyframes miMotOut{to{opacity:0;transform:translate(-50%,-20px)}}.miFaz.alerta::after{content:"!";position:absolute;right:-4px;top:-8px;width:22px;height:22px;border-radius:50%;background:#ffd23a;border:2px solid #d4351f;color:#d4351f;font:900 15px/18px "Nunito",sans-serif;animation:miAnel2 1.8s ease-out infinite}@keyframes miAnel2{0%{box-shadow:0 0 0 0 rgba(255,210,58,.9)}70%,100%{box-shadow:0 0 0 10px rgba(255,210,58,0)}}
.miBolhas{position:absolute;inset:0;pointer-events:none;z-index:40}
.miBolha{position:absolute;pointer-events:auto;padding:7px 9px;border-radius:14px;background:#fff6d8;border:3px solid #c98a00;color:#4a2a00;font:900 13px "Nunito",sans-serif;text-align:center;display:flex;flex-direction:column;gap:5px;white-space:nowrap}.miBolha div{display:flex;gap:3px}.miBolha .btn{font-size:12px!important;padding:4px 6px!important;height:auto!important;min-height:0!important;width:auto!important}
.miVoa{position:absolute;transform:translate(-50%,-50%);font:400 22px "Lilita One",sans-serif;color:#fff;text-shadow:0 2px 0 #14500a,0 0 6px #14500a;animation:miSobe 1.1s ease-out forwards;pointer-events:none}@keyframes miSobe{to{transform:translate(-50%,-90px);opacity:0}}
#miModal{position:absolute;inset:0;z-index:20;background:rgba(0,20,50,.5);display:flex;align-items:center;justify-content:center;touch-action:auto}
.miMc{position:relative;width:min(94vw,480px);max-height:82vh;overflow:auto;padding:14px 12px 12px;border-radius:22px;background:linear-gradient(#fff6d8,#f0dca8);border:5px solid #c98a00;color:#4a2a00;font-weight:800}.miMc h3{margin:0 30px 8px 0;font:400 24px "Lilita One","Nunito",sans-serif;color:#7a1626}
.miMx{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:50%;border:3px solid #ffcf3f;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-weight:900}
.fRow{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:6px 0;flex-wrap:wrap}.fChips{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px}.fChip{padding:3px 9px;border-radius:12px;background:#fff;border:2px solid #c98a00;font-weight:900;font-size:14px;color:#4a2a00}.fChip.ok{background:#c9f2b4;border-color:#2c9a14}.fChip.bt{font-family:inherit}
.fCard{padding:8px;margin:6px 0;border-radius:14px;background:#fffdf4;border:3px solid #c98a00;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center}.fCard small{font-size:12px}.fCard.vazio{color:#a08040;opacity:.7}.fCard.trava{filter:grayscale(.8)}
.fGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}.fGrid .fCard{margin:0}.fDica{font-size:12px;opacity:.8;margin:6px 0}.miEm{font-size:38px;line-height:1.2}
`;
document.head.appendChild(st);
})();
