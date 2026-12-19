/* Guardiões de Beberibe · FAZENDA (regras no estilo Hay Day, sobre a Minha Ilha)
   Estado em S.mi.faz = { v, xp, lv, campos:{"c,r":0|{c,ini,fim,tot,reg,adu}}, arm:{item:qtd}, capC, capA, bld:{u:{...}}, banca:[0|{it,preco,fim}], ped:[{req,moedas,xp,j}] }.
   Tempo = Date.now() (a plantação continua crescendo com o jogo fechado). Arte: se existir assets/img/mi/faz-NOME.webp ela substitui o emoji automaticamente
   (silo, celeiro, banca, caminhao, galinheiro, curral, moinho; plantas: trigo-0/1/2, milho-0/1/2 ...; 0=broto 1=crescendo 2=pronto). */
(function () {
  const ROAD = 22;                                   // linha de células da estrada fixa
  const now = () => Date.now();
  const PROD = {
    trigo:   { n: 'Trigo',   e: '🌾', min: 2,  xp: 1, v: 4,  lv: 1, seed: 1, tp: 'c' },
    milho:   { n: 'Milho',   e: '🌽', min: 5,  xp: 2, v: 8,  lv: 2, seed: 2, tp: 'c' },
    cenoura: { n: 'Cenoura', e: '🥕', min: 10, xp: 3, v: 14, lv: 3, seed: 3, tp: 'c' },
    tomate:  { n: 'Tomate',  e: '🍅', min: 20, xp: 5, v: 26, lv: 5, seed: 5, tp: 'c' },
    abobora: { n: 'Abóbora', e: '🎃', min: 40, xp: 8, v: 48, lv: 8, seed: 8, tp: 'c' },
    ovo:     { n: 'Ovo',     e: '🥚', xp: 2, v: 10, tp: 'a' },
    leite:   { n: 'Leite',   e: '🥛', xp: 4, v: 22, tp: 'a' },
    girassol:{ n: 'Girassol', e: '🌻', min: 15, xp: 5, v: 30, lv: 6, seed: 5, tp: 'c' },
    tulipa:  { n: 'Tulipa',   e: '🌷', min: 30, xp: 6, v: 42, lv: 7, seed: 6, tp: 'c' },
    lavanda: { n: 'Lavanda',  e: '🪻', min: 45, xp: 8, v: 58, lv: 9, seed: 8, tp: 'c' },
    laranja: { n: 'Laranja', e: '🍊', xp: 2, v: 12, tp: 'a' }, maca: { n: 'Maçã', e: '🍎', xp: 3, v: 18, tp: 'a' }, manga: { n: 'Manga', e: '🥭', xp: 4, v: 26, tp: 'a' },
    limao:   { n: 'Limão', e: '🍋', xp: 5, v: 36, tp: 'a' }, caju: { n: 'Caju', e: '🍑', xp: 6, v: 50, tp: 'a' },
    ovo_pato: { n: 'Ovo de pato', e: '🥚', xp: 3, v: 16, tp: 'a' }, mel: { n: 'Mel', e: '🍯', xp: 7, v: 75, tp: 'a' }, leite_cabra: { n: 'Leite de cabra', e: '🥛', xp: 5, v: 30, tp: 'a' },
    bacon:   { n: 'Bacon', e: '🥓', xp: 5, v: 40, tp: 'a' }, la: { n: 'Lã', e: '🧶', xp: 6, v: 60, tp: 'a' }, crina: { n: 'Crina', e: '✨', xp: 8, v: 90, tp: 'a' },
    racao:   { n: 'Ração',   e: '🥣', xp: 0, v: 0, tp: 'r' }
  };
  const CULTS = ['trigo', 'milho', 'cenoura', 'tomate', 'abobora', 'girassol', 'tulipa', 'lavanda'];
  const BLD = {
    faz_silo:       { n: 'Silo', e: '🗼', w: 1.6, lv: 1, preco: 0, max: 1 },
    faz_celeiro:    { n: 'Celeiro', e: '🛖', w: 2.7, lv: 1, preco: 0, max: 1 },
    faz_banca:      { n: 'Banca da estrada', e: '🏪', w: 2.4, lv: 1, preco: 0, max: 1 },
    faz_caminhao:   { n: 'Caminhão de pedidos', e: '🚚', w: 2.6, lv: 1, preco: 0, max: 1 },
    faz_galinheiro: { n: 'Galinheiro', e: '🐔', w: 3.4, lv: 2, preco: 150, max: 2, slots: 3, prod: 'ovo', racao: 1, min: 4, bicho: '🐔', desc: 'Galinhas botam ovos' },
    faz_moinho:     { n: 'Moinho de ração', e: '🏭', w: 2.8, lv: 3, preco: 300, max: 1, desc: 'Faz ração para os bichos' },
    faz_curral:     { n: 'Curral', e: '🐄', w: 3.8, lv: 4, preco: 500, max: 2, slots: 2, prod: 'leite', racao: 2, min: 8, bicho: '🐄', desc: 'Vacas dão leite' }
  };
  const ARV = { laranja: ['Laranjeira', '🍊', 3, 120, 6], maca: ['Macieira', '🍎', 5, 220, 10], manga: ['Mangueira', '🥭', 7, 350, 15], limao: ['Limoeiro', '🍋', 9, 500, 22], caju: ['Cajueiro', '🍑', 11, 700, 30] };
  Object.keys(ARV).forEach(k => { const a = ARV[k]; BLD['faz_arv_' + k] = { n: a[0], e: a[1], w: 1.8, lv: a[2], preco: a[3], max: 8, slots: 1, arvore: 1, prod: k, min: a[4], desc: 'Dá ' + PROD[k].n.toLowerCase() + ' sozinha' }; });
  BLD.faz_chiqueiro = { n: 'Chiqueiro', e: '🐖', w: 3.4, lv: 6, preco: 600, max: 2, slots: 3, prod: 'bacon', racao: 1, min: 12, bicho: '🐖', desc: 'Porcos dão bacon' };
  BLD.faz_ovil = { n: 'Ovil', e: '🐑', w: 3.4, lv: 8, preco: 800, max: 2, slots: 3, prod: 'la', racao: 2, min: 16, bicho: '🐑', desc: 'Ovelhas dão lã' };
  BLD.faz_estabulo = { n: 'Estábulo', e: '🐴', w: 3.8, lv: 10, preco: 1200, max: 2, slots: 2, prod: 'crina', racao: 3, min: 25, bicho: '🐴', desc: 'Cavalos dão crina' };
  BLD.faz_patos = { n: 'Patos', e: '🦆', w: 3.6, lv: 12, preco: 900, max: 2, slots: 3, prod: 'ovo_pato', racao: 1, min: 10, bicho: '🦆', desc: 'Patos botam ovos' };
  BLD.faz_colmeia = { n: 'Colmeia', e: '🐝', w: 2.8, lv: 14, preco: 1500, max: 2, slots: 2, prod: 'mel', racao: 1, min: 30, bicho: '🐝', desc: 'Abelhas fazem mel' };
  BLD.faz_cabril = { n: 'Cabril', e: '🐐', w: 3.6, lv: 16, preco: 1800, max: 2, slots: 3, prod: 'leite_cabra', racao: 2, min: 20, bicho: '🐐', desc: 'Cabras dão leite' };
  const ZB = { campo_futebol: ['Campo de futebol', '⚽', 5.2], quadra: ['Quadra esportiva', '🏀', 3.4], escola: ['Escola', '🏫', 4.6], posto_saude: ['Posto de saúde', '🏥', 3.4], bombeiros: ['Corpo de bombeiros', '🚒', 3.6], policia: ['Delegacia', '🚓', 3.4], roda_gigante: ['Roda-gigante', '🎡', 3.6], carrossel: ['Carrossel', '🎠', 3], montanha_russa: ['Montanha-russa', '🎢', 4.8], ponte: ['Ponte', '🌉', 4.4] };
  Object.keys(ZB).forEach(k => { BLD['faz_' + k] = { n: ZB[k][0], e: ZB[k][1], w: ZB[k][2], lv: 1, preco: 0, max: 9, zona: 1 }; });
  /* expansões da ilha: terra nova ao leste/sul, destravada por nível + moedas + joias + missões */
  const EXP = [
    { id: 'esporte', n: 'Zona Esportiva', e: '⚽', lv: 50, moedas: 150000, joias: 30, missoes: 20, lotes: [[5, 1], [5, 2], [5, 3], [6, 1], [6, 2], [6, 3]], itens: [['faz_campo_futebol', 7, 10], ['faz_quadra', 12, 9]], desc: 'Campo de futebol e quadra esportiva, ao leste da estrada.' },
    { id: 'escola', n: 'Escola e Praça', e: '🏫', lv: 100, moedas: 400000, joias: 80, missoes: 40, lotes: [[2, 5], [3, 5], [4, 5], [2, 6], [3, 6], [4, 6]], itens: [['faz_escola', 12, 10]], desc: 'A escola do bairro e uma praça com jardins, ao sul da ilha.' },
    { id: 'servicos', n: 'Serviços Públicos', e: '🏥', lv: 150, moedas: 900000, joias: 150, missoes: 70, lotes: [[7, 1], [7, 2], [7, 3], [8, 1], [8, 2], [8, 3]], itens: [['faz_posto_saude', 4, 10], ['faz_bombeiros', 11, 10], ['faz_policia', 7, 23]], desc: 'Posto de saúde, bombeiros e delegacia, no fim da estrada.' },
    { id: 'diversao', n: 'Parque de Diversões', e: '🎡', lv: 180, moedas: 2000000, joias: 300, missoes: 100, lotes: [[5, 5], [6, 5], [7, 5], [5, 6], [6, 6], [7, 6]], itens: [['faz_roda_gigante', 10, 10], ['faz_carrossel', 4, 14], ['faz_montanha_russa', 17, 15]], desc: 'Roda-gigante, carrossel e montanha-russa.' }
  ];
  const ms = () => (S.cont && S.cont.missoes) || 0, exps = () => F().exps || [];
  const reqExp = e => [['Nível ' + e.lv, F().lv >= e.lv, F().lv + '/' + e.lv], ['🪙 ' + e.moedas.toLocaleString('pt-BR'), S.moedas >= e.moedas, ''], ['💎 ' + e.joias, joias() >= e.joias, ''], ['📅 ' + e.missoes + ' missões', ms() >= e.missoes, ms() + '/' + e.missoes]];
  const LOJA = ['faz_galinheiro', 'faz_moinho', 'faz_curral', 'faz_chiqueiro', 'faz_ovil', 'faz_estabulo', 'faz_patos', 'faz_colmeia', 'faz_cabril'].concat(Object.keys(ARV).map(k => 'faz_arv_' + k));
  const F = () => S.mi && S.mi.faz;
  const need = lv => 12 + 8 * lv;
  const fmt = ms => { ms = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(ms / 3600), m = Math.floor(ms % 3600 / 60), s = ms % 60; return h ? `${h}h${String(m).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`; };
  const tm = fim => `<span class="tm" data-fim="${fim}">${fmt(fim - now())}</span>`;
  const joias = () => S.cristais || 0;
  let hook = null, M = null, ult = '', bol = null;

  /* ---------- arte opcional (png/webp) com emoji de reserva ---------- */
  const ART = {};
  function icone(nome, emoji) {
    const e = `<span class="fE">${emoji}</span>`;
    if (ART[nome] === 0) return e;
    if (ART[nome] === 1) return `<img class="fI" src="assets/img/mi/faz-${nome}.webp?v=2" alt="" draggable="false"><span class="fE" style="display:none">${emoji}</span>`;
    return e + `<img class="fI" src="assets/img/mi/faz-${nome}.webp?v=2" alt="" draggable="false" onload="RRFaz.arte('${nome}',1,this)" onerror="RRFaz.arte('${nome}',0,this)" style="display:none">`;
  }
  function arte(nome, ok, img) { ART[nome] = ok; if (!img) return; if (!ok) { img.remove(); return; } img.style.display = ''; const p = img.previousElementSibling; if (p && p.classList.contains('fE')) p.style.display = 'none'; }

  /* ---------- criação da fazenda ---------- */
  function init(m) {
    if (m.faz) return;
    const antigos = (m.itens || []).filter(o => o.id[0] !== '@');
    antigos.forEach(o => { m.tem[o.id] = 1; });                       // a cidade antiga vira decoração guardada no inventário
    m.itens = (m.itens || []).filter(o => o.id[0] === '@');
    m.chao = {}; m.prox = m.prox || 4; const u = () => (m.prox = m.prox + 1);
    if (!m.itens.some(o => o.id === '@eu')) m.itens.push({ u: u(), id: '@eu', x: 22.9, y: 20.9 });
    if (!m.itens.some(o => o.id === '@sheldon')) m.itens.push({ u: u(), id: '@sheldon', x: 22.0, y: 21.2 });
    m.faz = { v: 1, tut: { p: 0, base: [] }, xp: 0, lv: 1, campos: {}, arm: { trigo: 3 }, capC: 40, capA: 40, bld: {}, banca: [], ped: [] };
    [17, 18, 19].forEach(c => [19, 20].forEach(r => { m.faz.campos[c + ',' + r] = 0; }));
    [[21, 17], [22, 17], [21, 18], [22, 18], [21, 19], [22, 19]].forEach(([c, r]) => { m.chao[c + ',' + r] = 'c'; });   // terreno da casa
    [['casa_familia', 22.3, 19.5], ['faz_silo', 17.0, 17.6], ['faz_celeiro', 20.4, 17.6], ['faz_banca', 22.7, 21.8], ['faz_caminhao', 17.4, 22.7]].forEach(([id, x, y]) => {
      if (id[0] === 'c' && !(window.RR_MI_EXTRA||[]).some(e => e.id === id)) return; m.itens.push({ u: u(), id, x, y }); });
    m.tem.casa_familia = 1;
  }

  /* ---------- estado ---------- */
  const tot = tp => { const a = F().arm; return Object.keys(a).reduce((s, k) => s + (PROD[k] && (tp === 'a' ? PROD[k].tp === 'a' : PROD[k].tp !== 'a') ? a[k] : 0), 0); };
  const cap = tp => tp === 'a' ? F().capA : F().capC;
  const livre = tp => cap(tp) - tot(tp);
  const qtd = k => F().arm[k] || 0;
  function add(k, q) { if (livre(PROD[k].tp === 'a' ? 'a' : 'c') < q) return false; F().arm[k] = qtd(k) + q; return true; }
  function novoNiv(lv) { const n = []; CULTS.forEach(k => { if (PROD[k].lv === lv) n.push(PROD[k].e + ' ' + PROD[k].n); }); LOJA.forEach(k => { if (BLD[k].lv === lv) n.push(BLD[k].e + ' ' + BLD[k].n); }); return n.length ? ' Novo: ' + n.join(', ') : ''; }
  function xpAdd(n) { const f = F(); f.xp += n; while (f.xp >= need(f.lv)) { f.xp -= need(f.lv); f.lv++; const p = 25 * f.lv; S.moedas += p; const lv = f.lv; setTimeout(() => { toast(`⭐ Nível ${lv}! +${p} 🪙.${novoNiv(lv)}`); som('faz-cavalo'); }, 400); } }
  function est(k) { const c = F().campos[k]; if (!c) return { st: 'vazio' }; const t = now(); if (t >= c.fim) return { st: 'pronto', c }; return { st: 'cresce', c, pct: Math.max(0, 1 - (c.fim - t) / c.tot), resta: c.fim - t }; }
  const bicho = id => id === 'faz_galinheiro' ? 'faz-galinha' : id === 'faz_estabulo' ? 'faz-cavalo' : id === 'faz_ovil' || id === 'faz_patos' ? 'faz-galinha' : id === 'faz_colmeia' ? 'faz-planta' : 'faz-vaca';
  const fim = (r, ok, msg) => { if (r === false) return; guardar(); if (hook) hook.refresh(); };
  const erro = m => { som('erro'); toast(m); return false; };

  /* ---------- campos ---------- */
  function plantar(k, cul) {
    const p = PROD[cul], f = F(); if (f.campos[k] !== 0) return false;
    if (p.lv > f.lv) return erro(`${p.n} chega no nível ${p.lv}.`);
    if (S.moedas < p.seed) return erro('Faltam moedas para a semente.');
    S.moedas -= p.seed; const t = now(), d = p.min * 60000; f.campos[k] = { c: cul, ini: t, fim: t + d, tot: d, reg: 0, adu: 0 }; som('faz-cavar'); fim(); return true;
  }
  function colher(k, quieto) {
    const e = est(k); if (e.st !== 'pronto') return false; const p = PROD[e.c.c];
    if (livre('c') < 1) return quieto ? false : erro('Silo cheio! Venda produtos ou melhore o silo.');
    F().arm[e.c.c] = qtd(e.c.c) + 1; F().campos[k] = 0; xpAdd(p.xp); som('faz-planta'); if (hook) hook.voa(k, `+1 ${p.e}`); if (!quieto) fim(); return true;
  }
  function colherTudo() {
    let n = 0, cheio = false; Object.keys(F().campos).forEach(k => { if (est(k).st === 'pronto') { if (colher(k, true)) n++; else cheio = true; } });
    if (!n) return erro(cheio ? 'Silo cheio! Venda produtos ou melhore o silo.' : 'Nada pronto para colher ainda.'); fim(); if (cheio) toast('Silo cheio! Algumas colheitas ficaram no campo.'); return true;
  }
  const PRECO_REP = 800000, PRECO_AUTO = 500000, DIA = 86400000;
  function comprarAuto() { const f = F(); if (f.auto) return false; if (S.moedas < PRECO_AUTO) return erro(`Faltam ${PRECO_AUTO - S.moedas} moedas.`); S.moedas -= PRECO_AUTO; f.auto = { ult: 0 }; som('faz-motor'); toast('🤖 Colheita automática ativada!'); fim(); return true; }
  function comprarRep() { const f = F(); if (f.rep) return false; if (!f.auto) return erro('Compre antes a colheita automática.'); if (S.moedas < PRECO_REP) return erro(`Faltam ${PRECO_REP - S.moedas} moedas.`); S.moedas -= PRECO_REP; f.rep = 1; som('faz-motor'); toast('🔁 Replantio automático ativado!'); fim(); return true; }
  function autoColher() {
    const f = F(); if (!f.auto || now() - f.auto.ult < DIA) return; let n = 0;
    Object.keys(f.campos).forEach(k => { if (est(k).st === 'pronto') { const cu = f.campos[k].c; if (colher(k, true)) { n++; if (f.rep) plantar(k, cu); } } });
    if (!n) return; f.auto.ult = now(); guardar(); toast(`🤖 Colheita automática: ${n} campos colhidos!`); hook.refresh();
  }
  function regar(k) { const c = F().campos[k]; if (!c || c.reg) return false; c.reg = 1; c.fim -= (c.fim - now()) * .2; som('click'); fim(); return true; }
  function adubar(k) { const c = F().campos[k]; if (!c || c.adu) return false; if (S.moedas < 5) return erro('Faltam 5 moedas para o adubo.'); S.moedas -= 5; c.adu = 1; c.fim = now() + (c.fim - now()) * .5; som('construir'); fim(); return true; }
  function fertilizar(k) { const c = F().campos[k]; if (!c) return false; if (joias() < 1) return erro('Falta 1 joia para o fertilizante.'); S.cristais -= 1; c.fim = now(); som('construir'); fim(); return true; }
  const precoCampo = () => 20 + 10 * Math.max(0, Object.keys(F().campos).length - 6);
  function comprarCampo(c, r) {
    const k = c + ',' + r, p = precoCampo(); if (F().campos[k] !== undefined) return false;
    if (!hook.gramaLivre(c, r)) return erro('Escolha um pedaço de grama livre.'); if (S.moedas < p) return erro(`Faltam ${p - S.moedas} moedas para este campo.`);
    S.moedas -= p; F().campos[k] = 0; som('martelada'); hook.redesenha(); fim(); return true;
  }

  /* ---------- bichos e moinho ---------- */
  function bd(u, id) { const f = F(), d = BLD[id]; let b = f.bld[u]; if (!b) b = f.bld[u] = d.arvore ? { s: [{ fim: now() + d.min * 60000 }] } : d.slots ? { s: Array(d.slots).fill(0) } : { fim: 0, q: 0 }; return b; }
  function alimentar(u, id, i) {
    const d = BLD[id], b = bd(u, id); if (b.s[i]) return false; if (qtd('racao') < d.racao) return erro(`Falta ração! Faça no moinho (precisa de ${d.racao} 🥣).`);
    F().arm.racao -= d.racao; b.s[i] = { fim: now() + d.min * 60000 }; som(bicho(id)); fim(); return true;
  }
  function alimentarTodos(u, id) { const b = bd(u, id); let n = 0; b.s.forEach((s, i) => { if (!s && qtd('racao') >= BLD[id].racao) { F().arm.racao -= BLD[id].racao; b.s[i] = { fim: now() + BLD[id].min * 60000 }; n++; } }); if (!n) return erro('Falta ração! Faça no moinho.'); som(bicho(id)); fim(); return true; }
  function coletar(u, id, i) {
    const d = BLD[id], b = bd(u, id), s = b.s[i]; if (!s || now() < s.fim) return false;
    if (!add(d.prod, 1)) return erro('Celeiro cheio! Venda produtos ou melhore o celeiro.'); b.s[i] = d.arvore ? { fim: now() + d.min * 60000 } : 0; xpAdd(PROD[d.prod].xp); som(d.arvore ? 'faz-planta' : bicho(id)); fim(); return true;
  }
  function moer(u) { const b = bd(u, 'faz_moinho'); if (b.fim) return false; if (qtd('trigo') < 2 || qtd('milho') < 1) return erro('Precisa de 2 🌾 trigo e 1 🌽 milho.'); F().arm.trigo -= 2; F().arm.milho -= 1; b.fim = now() + 60000; b.q = 3; som('construir'); fim(); return true; }
  function moerColeta(u) { const b = bd(u, 'faz_moinho'); if (!b.fim || now() < b.fim) return false; if (livre('c') < b.q) return erro('Silo cheio!'); add('racao', b.q); b.fim = 0; b.q = 0; som('coletar'); fim(); return true; }

  /* ---------- pedidos do caminhão ---------- */
  function novoPed() {
    const f = F(), pool = CULTS.filter(k => PROD[k].lv <= f.lv); if (f.lv >= 2 && f.bld && Object.keys(f.bld).some(u => f.bld[u].s && f.bld[u].s.length === 3)) pool.push('ovo'); if (f.lv >= 4 && Object.keys(f.bld).some(u => f.bld[u].s && f.bld[u].s.length === 2)) pool.push('leite');
    const n = 1 + Math.floor(Math.random() * Math.min(3, 1 + Math.floor(f.lv / 2))), req = {}; let m = 0, x = 2;
    for (let i = 0; i < n; i++) { const k = pool[Math.floor(Math.random() * pool.length)], q = 1 + Math.floor(Math.random() * (2 + Math.min(4, f.lv))); req[k] = (req[k] || 0) + q; }
    Object.keys(req).forEach(k => { m += PROD[k].v * req[k] * 1.5; x += PROD[k].xp * req[k]; });
    return { req, moedas: Math.round(m), xp: x, j: Math.random() < .12 ? 1 : 0 };
  }
  function garantePed() { const f = F(); while (f.ped.length < 3) f.ped.push(novoPed()); }
  const pedOk = p => Object.keys(p.req).every(k => qtd(k) >= p.req[k]);
  function entregar(i) { if (fora()) return erro('O caminhão está fora entregando.'); const p = F().ped[i]; if (!p || !pedOk(p)) return erro('Ainda faltam produtos para este pedido.'); Object.keys(p.req).forEach(k => { F().arm[k] -= p.req[k]; }); S.moedas += p.moedas; if (p.j) S.cristais = joias() + 1; F().ped[i] = novoPed(); F().camPend = 1; xpAdd(p.xp); som('faz-motor'); toast(`Pedido entregue! +${p.moedas} 🪙${p.j ? ' +1 💎' : ''}`); fim(); return true; }

  /* ---------- banca da estrada ---------- */
  const nBanca = () => 3 + Math.min(5, Math.floor(F().lv / 2));
  const tVenda = (preco, v) => now() + (10 + Math.random() * 20) * 1000 * (preco / v);
  function bancaLista() { const f = F(); while (f.banca.length < nBanca()) f.banca.push(0); return f.banca; }
  function bancaPor(it) { const b = bancaLista(), i = b.findIndex(s => !s); if (i < 0) return erro('A banca está cheia!'); if (qtd(it) < 1) return false; F().arm[it]--; b[i] = { it, preco: PROD[it].v, fim: tVenda(PROD[it].v, PROD[it].v) }; som('click'); fim(); return true; }
  function bancaPreco(i, d) { const s = bancaLista()[i]; if (!s || now() >= s.fim) return false; const v = PROD[s.it].v; s.preco = Math.max(1, Math.min(v * 2, s.preco + d)); s.fim = tVenda(s.preco, v); fim(); return true; }
  function bancaPega(i) { const s = bancaLista()[i]; if (!s || now() < s.fim) return false; S.moedas += s.preco; F().banca[i] = 0; xpAdd(1); som('coletar'); fim(); return true; }
  function bancaTira(i) { const s = bancaLista()[i]; if (!s || now() >= s.fim) return false; if (!add(s.it, 1)) return erro('Armazém cheio!'); F().banca[i] = 0; fim(); return true; }
  const custoUp = tp => 80 * (((tp === 'a' ? F().capA : F().capC) - 40) / 20 + 1);
  function melhorar(tp) { const c = custoUp(tp); if ((tp === 'a' ? F().capA : F().capC) >= 300) return erro('Já está no máximo!'); if (S.moedas < c) return erro(`Faltam ${c - S.moedas} moedas.`); S.moedas -= c; if (tp === 'a') F().capA += 20; else F().capC += 20; som('construir'); fim(); return true; }

  /* ---------- loja da fazenda ---------- */
  function lojaHtml() {
    const f = F(), jaTem = id => S.mi.itens.filter(o => o.id === id).length;
    return `<div class="miGrade"><div class="miCard"><span class="miEm">🟫</span><b>Novo campo</b><button class="btn peq ${S.moedas >= precoCampo() ? 'azul' : 'cinza'}" data-f="ferr:campo">🪙 ${precoCampo()}</button></div>` + LOJA.map(id => { const d = BLD[id], n = jaTem(id);
      const bt = f.lv < d.lv ? `<small>🔒 Nível ${d.lv}</small>` : n >= d.max ? '<small>✅ Já tem</small>' : `<button class="btn peq ${S.moedas >= d.preco ? 'azul' : 'cinza'}" data-f="comprar:${id}">🪙 ${d.preco}</button>`;
      return `<div class="miCard ${f.lv < d.lv ? 'lock' : ''}"><span class="miEm">${d.e}</span><b>${d.n}</b><small>${d.desc}</small>${bt}</div>`; }).join('') + '</div>';
  }
  function comprarBld(id) {
    const d = BLD[id], f = F(); if (f.lv < d.lv) return erro(`Chega no nível ${d.lv}.`); if (S.mi.itens.filter(o => o.id === id).length >= d.max) return erro('Você já tem o máximo deste prédio.');
    if (S.moedas < d.preco) return erro(`Faltam ${d.preco - S.moedas} moedas.`); S.moedas -= d.preco; const [x, y] = hook.centro(); const nu = (S.mi.prox = (S.mi.prox || 4) + 1); S.mi.itens.push({ u: nu, id, x, y }); if (d.slots) bd(nu, id); som('martelada'); toast(`${d.n} comprado! Arraste para onde quiser.`); hook.fechaLoja(); fim(); return true;
  }

  /* ---------- telas (modais) ---------- */
  const chip = (k, q) => `<span class="fChip">${PROD[k].e} ${q}</span>`;
  const btn = (a, t, on = true, cls = 'azul') => `<button class="btn peq ${on ? cls : 'cinza'}" data-f="${a}">${t}</button>`;
  function corpo() {
    const f = F();
    if (M.t === 'arm') {
      const bloco = (tp, ic, nome) => { const lista = Object.keys(PROD).filter(k => (tp === 'a' ? PROD[k].tp === 'a' : PROD[k].tp !== 'a') && qtd(k) > 0).map(k => chip(k, qtd(k))).join('') || '<i>vazio</i>';
        return `<div class="fRow"><b>${ic} ${nome} ${tot(tp)}/${cap(tp)}</b>${cap(tp) >= 300 ? '' : btn('up:' + tp, '⬆ +20 · 🪙' + custoUp(tp), S.moedas >= custoUp(tp))}</div><div class="fChips">${lista}</div>`; };
      return `<h3>Armazém</h3>${bloco('c', '🗼', 'Silo')}${bloco('a', '🛖', 'Celeiro')}${f.auto ? `<div class="fCard"><b>🤖 Colheita automática ativa</b><br>Colhe todas as plantações prontas 1 vez por dia. ${now() - f.auto.ult >= DIA ? 'Pronta para colher.' : 'Próxima em <span class="tm" data-fim="' + (f.auto.ult + DIA) + '">' + fmt(f.auto.ult + DIA - now()) + '</span>'}</div>` : `<div class="fCard"><b>🤖 Colheita automática</b><br>Colhe todas as plantações prontas 1 vez por dia, sozinha.<div class="fRow"><span>🪙 ${PRECO_AUTO.toLocaleString('pt-BR')}</span>${btn('auto', 'Comprar', S.moedas >= PRECO_AUTO, 'verde')}</div></div>`}${f.auto ? (f.rep ? '<div class="fCard"><b>🔁 Replantio automático ativo</b><br>Replanta sozinho o que a colheita automática colheu (paga a semente).</div>' : `<div class="fCard"><b>🔁 Replantio automático</b><br>Depois da colheita automática, replanta o mesmo cultivo.<div class="fRow"><span>🪙 ${PRECO_REP.toLocaleString('pt-BR')}</span>${btn('rep', 'Comprar', S.moedas >= PRECO_REP, 'verde')}</div></div>`) : ''}<p class="fDica">Venda na banca da estrada ou entregue pedidos no caminhão.</p>`;
    }
    if (M.t === 'exp') {
      return `<h3>🗺 Expansões da ilha</h3>` + EXP.map((e, i) => { const ja = exps().includes(e.id), rq = reqExp(e), ok = rq.every(r => r[1]);
        return `<div class="fCard"><b>${e.e} ${e.n}</b> ${ja ? '✅' : '🔒'}<br><small>${e.desc}</small>` + (ja ? '' : `<div class="fChips">${rq.map(r => `<span class="fChip ${r[1] ? 'ok' : ''}">${r[1] ? '✔' : '✖'} ${r[0]}${r[2] ? ' (' + r[2] + ')' : ''}</span>`).join('')}</div><div class="fRow"><span></span>${btn('exp:' + i, 'Desbloquear', ok, 'verde')}</div>`) + '</div>'; }).join('');
    }
    if (M.t === 'ped') {
      return `<h3>🚚 Pedidos</h3>` + f.ped.map((p, i) => `<div class="fCard"><div class="fChips">${Object.keys(p.req).map(k => `<span class="fChip ${qtd(k) >= p.req[k] ? 'ok' : ''}">${PROD[k].e} ${Math.min(qtd(k), p.req[k])}/${p.req[k]}</span>`).join('')}</div>
        <div class="fRow"><span>🪙 ${p.moedas} · ⭐ ${p.xp}${p.j ? ' · 💎 1' : ''}</span><span>${btn('ped:' + i, 'Entregar', pedOk(p), 'verde')} ${btn('pedx:' + i, '🗑', true, 'cinza')}</span></div></div>`).join('');
    }
    if (M.t === 'bnc') {
      const b = bancaLista(), items = Object.keys(PROD).filter(k => PROD[k].v && qtd(k) > 0);
      return `<h3>🏪 Banca da estrada</h3><div class="fGrid">` + b.map((s, i) => !s ? `<div class="fCard vazio">vazio</div>` : now() >= s.fim
        ? `<div class="fCard"><b>${PROD[s.it].e} Vendido!</b>${btn('bc:' + i, '🪙 +' + s.preco, true, 'verde')}</div>`
        : `<div class="fCard"><b>${PROD[s.it].e} ${s.preco} 🪙</b><div class="fRow">${btn('bp:' + i + ':-1', '−')}${btn('bp:' + i + ':1', '+')}</div><small>⏳ ${tm(s.fim)}</small>${btn('br:' + i, 'Retirar', true, 'cinza')}</div>`).join('') + `</div>
        <p class="fDica">Preço alto demora mais para vender.</p><b>Colocar à venda:</b><div class="fChips">${items.map(k => `<button class="fChip bt" data-f="bnc:${k}">${PROD[k].e} ×${qtd(k)} · ${PROD[k].v}🪙</button>`).join('') || '<i>Nada no armazém</i>'}</div>`;
    }
    if (M.t === 'anim') {
      const { u, id } = M.a, d = BLD[id], b = bd(u, id);
      return `<h3>${d.e} ${d.n}</h3><div class="fRow"><span>🥣 Ração: <b>${qtd('racao')}</b> · cada ${d.bicho} come ${d.racao}</span>${btn('alt:' + u + ':' + id, 'Alimentar todos', qtd('racao') >= d.racao)}</div><div class="fGrid">` + b.s.map((s, i) => !s
        ? `<div class="fCard"><b>${d.bicho} Com fome</b>${btn('ali:' + u + ':' + id + ':' + i, 'Alimentar', qtd('racao') >= d.racao)}</div>`
        : now() >= s.fim ? `<div class="fCard"><b>${PROD[d.prod].e} Pronto!</b>${btn('col:' + u + ':' + id + ':' + i, 'Coletar', true, 'verde')}</div>`
        : `<div class="fCard"><b>${d.bicho} Produzindo</b><small>⏳ ${tm(s.fim)}</small></div>`).join('') + '</div>';
    }
    if (M.t === 'moi') {
      const u = M.a.u, b = bd(u, 'faz_moinho');
      return `<h3>🏭 Moinho de ração</h3><p>Mistura <b>2 🌾 trigo + 1 🌽 milho</b> e faz <b>3 🥣 ração</b> em 1 minuto.</p>` + (!b.fim ? btn('moer:' + u, 'Fazer ração', qtd('trigo') >= 2 && qtd('milho') >= 1, 'verde') : now() >= b.fim ? btn('moic:' + u, 'Coletar 3 🥣', true, 'verde') : `<p>⏳ ${tm(b.fim)}</p>`) + `<p class="fDica">Você tem: ${chip('trigo', qtd('trigo'))} ${chip('milho', qtd('milho'))} ${chip('racao', qtd('racao'))}</p>`;
    }
    if (M.t === 'plantar') {
      return `<h3>🌱 Plantar</h3><p class="fDica">Escolha e toque nos campos vazios.</p><div class="fGrid">` + CULTS.map(k => { const p = PROD[k], ok = p.lv <= f.lv;
        return `<div class="fCard ${ok ? '' : 'trava'}"><b>${p.e} ${p.n}</b><small>${p.min} min · ⭐${p.xp} · vende ${p.v}🪙</small>${ok ? btn('ferr:' + k, 'Semente 🪙' + p.seed, S.moedas >= p.seed) : `<small>🔒 Nível ${p.lv}</small>`}</div>`; }).join('') + '</div>';
    }
    return '';
  }
  const sig = h => h.replace(/<span class="tm"[^>]*>[^<]*<\/span>/g, '');
  function pintaM() {
    const raiz = hook && hook.raiz(); if (!raiz) return; if (!M) { const o = document.getElementById('miModal'); if (o) o.remove(); return; }
    let m = document.getElementById('miModal'); if (!m) { m = document.createElement('div'); m.id = 'miModal'; raiz.appendChild(m); }
    const h = corpo(); ult = sig(h); m.innerHTML = `<div class="miMc"><button class="miMx" data-f="fecha">✕</button>${h}</div>`;
  }
  function abrir(t, a) { fechaBolha(); if (t === 'ped') garantePed(); if (t === 'bnc') bancaLista(); M = { t, a }; pintaM(); }
  function abrirBld(it) {
    const id = it.id; if (id === 'faz_silo' || id === 'faz_celeiro') abrir('arm'); else if (id === 'faz_caminhao') { if (fora()) toast('O caminhão está entregando… volta em ' + fmt(F().cam - now())); else abrir('ped'); } else if (id === 'faz_banca') abrir('bnc');
    else if (BLD[id] && BLD[id].arvore) { const s0 = bd(it.u, id).s[0]; if (now() >= s0.fim) coletar(it.u, id, 0); else toast(`${BLD[id].e} ${BLD[id].n}: pronta em ${fmt(s0.fim - now())}`); }
    else if (BLD[id] && BLD[id].zona) toast(`${BLD[id].e} ${BLD[id].n}`); else if (id === 'faz_moinho') abrir('moi', { u: it.u }); else if (BLD[id] && BLD[id].slots) abrir('anim', { u: it.u, id });
  }
  const TCAM = 90000, fora = () => !!(F().cam && F().cam > now());
  function partida() { const f = F(); if (!f.camPend) return; f.camPend = 0; f.cam = now() + TCAM; guardar(); som('faz-motor'); if (hook.motorista) hook.motorista('Vou entregar seus pedidos! Volto já! 🚚💨'); hook.refresh(); }
  function fecha() { M = null; pintaM(); partida(); }
  function tick() {
    migra();
    autoColher();
    { const f = F(); if (f.cam && f.cam <= now()) { delete f.cam; guardar(); som('faz-motor'); if (hook.motorista) hook.motorista('Voltei! Já posso carregar novos pedidos 📦'); hook.refresh(); } }
    if (M) { const h = corpo(); if (sig(h) !== ult) pintaM(); else document.querySelectorAll('#miModal .tm').forEach(s => { s.textContent = fmt(+s.dataset.fim - now()); }); }
    if (bol) { const e = est(bol.k); const t = document.querySelector('.miBolha .tm'); if (e.st === 'cresce' && t) t.textContent = fmt(e.resta); else if (e.st !== 'cresce') fechaBolha(); }
  }

  /* ---------- balão sobre o campo (regar, adubar, fertilizar) ---------- */
  function fechaBolha() { bol = null; document.querySelectorAll('.miBolha').forEach(b => b.remove()); }
  function bolha(k) {
    fechaBolha(); const e = est(k); if (e.st !== 'cresce') return; const [c, r] = k.split(',').map(Number), p = hook.pos(c + .5, r + .5), cc = e.c, pr = PROD[cc.c]; bol = { k };
    const d = document.createElement('div'); d.className = 'miBolha'; d.style.cssText = `left:${p[0]}px;top:${p[1] - 26}px;transform:translate(-50%,-100%) scale(${.85 / hook.zoom()})`;
    d.innerHTML = `<b>${pr.e} ${pr.n} · ⏳ <span class="tm" data-fim="${cc.fim}">${fmt(e.resta)}</span></b><div>${btn('reg:' + k, '💧 Regar', !cc.reg, 'azul')}${btn('adu:' + k, '🌱 Adubar 🪙5', !cc.adu, 'verde')}${btn('fert:' + k, '💎 Já! 1', true, 'laranja')}</div>`;
    hook.bolhas().appendChild(d);
  }
  function toque(c, r) {          // toque em um campo: vazio → plantar, pronto → colher, crescendo → balão
    const k = c + ',' + r, e = est(k); fechaBolha();
    if (e.st === 'vazio') { const t = hook.ferr(); if (t && t.t === 'plantar') plantar(k, t.cul); else abrir('plantar'); }
    else if (e.st === 'pronto') colher(k); else bolha(k);
  }

  /* ---------- ações vindas dos botões (data-f="acao:arg:arg") ---------- */
  function agir(s) {
    const [a, x, y, z] = s.split(':');
    if (a === 'fecha') fecha();
    else if (a === 'abrir') abrir(x);
    else if (a === 'ferr') { fecha(); hook.setFerr(x === 'campo' ? { t: 'campo' } : { t: 'plantar', cul: x }); }
    else if (a === 'reg') { regar(x); bolha(x); } else if (a === 'adu') { adubar(x); bolha(x); } else if (a === 'fert') { fertilizar(x); fechaBolha(); }
    else if (a === 'colhertudo') colherTudo();
    else if (a === 'ali') alimentar(+x, y, +z); else if (a === 'alt') alimentarTodos(+x, y); else if (a === 'col') coletar(+x, y, +z);
    else if (a === 'moer') moer(+x); else if (a === 'moic') moerColeta(+x);
    else if (a === 'auto') comprarAuto(); else if (a === 'rep') comprarRep(); else if (a === 'exp') comprarExp(+x); else if (a === 'ped') entregar(+x); else if (a === 'pedx') { F().ped[+x] = novoPed(); fim(); }
    else if (a === 'bnc') bancaPor(x); else if (a === 'bp') bancaPreco(+x, +y); else if (a === 'bc') bancaPega(+x); else if (a === 'br') bancaTira(+x);
    else if (a === 'tutpular') { F().tut = 'fim'; guardar(); tutLimpa(); }
    else if (a === 'tutfim') { F().tut = 'fim'; S.cristais = joias() + 2; S.moedas += 50; guardar(); tutLimpa(); toast('Você já sabe o básico! +2 💎 +50 🪙'); som('coletar'); hook.refresh(); }
    else if (a === 'tutreset') { F().tut = { p: 0, base: Object.keys(F().campos).filter(k => F().campos[k]) }; guardar(); }
    else if (a === 'up') melhorar(x); else if (a === 'comprar') comprarBld(x);
    pintaM();
  }

  /* ---------- painel superior e avisos ---------- */
  function hudHtml() {
    const f = F(); if (!f) return '';
    return `<span>🪙 ${S.moedas}</span><span>💎 ${joias()}</span><span class="miNv">Nv ${f.lv}<i><b style="width:${Math.round(f.xp / need(f.lv) * 100)}%"></b></i></span><span>🗼 ${tot('c')}/${cap('c')}</span><span>🛖 ${tot('a')}/${cap('a')}</span>`;
  }
  function alerta(it) {
    const f = F(); if (!f) return false; const id = it.id, b = f.bld[it.u];
    if (id === 'faz_caminhao') return !fora() && f.ped.some(pedOk);
    if (id === 'faz_banca') return f.banca.some(s => s && now() >= s.fim);
    if (id === 'faz_moinho') return !!(b && b.fim && now() >= b.fim);
    if (BLD[id] && BLD[id].arvore) return !!b && now() >= b.s[0].fim;
    if (BLD[id] && BLD[id].slots) return !b || b.s.some(s => !s ? qtd('racao') >= BLD[id].racao : now() >= s.fim);
    return false;
  }
  const prontos = () => Object.keys(F().campos).filter(k => est(k).st === 'pronto').length;
  const entregaveis = () => F().ped.filter(pedOk).length;

  /* ---------- tutorial passo a passo (a mãozinha mostra onde tocar; o passo é deduzido do estado do jogo) ---------- */
  let tutRel = 0;
  const celTela = k => { const [c, r] = k.split(',').map(Number), p = hook.pos(c + .5, r + .5), m = document.getElementById('miMundo').getBoundingClientRect(), z = hook.zoom(); return [m.left + p[0] * z, m.top + p[1] * z]; };
  function tutLimpa() { clearInterval(tutRel); tutRel = 0; ['miMao', 'miTut'].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); }); document.querySelectorAll('.tutAlvo').forEach(e => e.classList.remove('tutAlvo')); }
  function tutPasso() {
    const f = F(), t = f && f.tut, raiz = hook && hook.raiz(); if (!raiz || !t || t === 'fim') { tutLimpa(); return; }
    const novo = Object.keys(f.campos).filter(k => f.campos[k] && !t.base.includes(k)), K = t.K || novo[0]; if (K) t.K = K;
    if (t.p < 1 && K) t.p = 1;
    if (t.p === 1 && K && f.campos[K].reg) t.p = 2;
    if (t.p === 2 && K && est(K).st === 'pronto') { t.p = 3; t.h = tot('c'); }
    if (t.p === 3 && K && f.campos[K] === 0) { t.p = 4; t.b = f.banca.filter(Boolean).length; }
    if (t.p === 4 && f.banca.filter(Boolean).length > (t.b || 0)) t.p = 5;
    let txt = '', alvo = null;
    const vazio = Object.keys(f.campos).find(k => f.campos[k] === 0), fer = hook.ferr();
    if (t.p === 0) {
      if (M && M.t === 'plantar') { txt = '2) Toque em 🌾 Trigo'; alvo = '#miModal [data-f="ferr:trigo"]'; }
      else if (fer && fer.t === 'plantar') { txt = '3) Agora toque no campo vazio para plantar'; alvo = vazio; }
      else { txt = '1) Toque num campo vazio (a terra marrom)'; alvo = vazio; }
    } else if (t.p === 1) {
      if (bol) { txt = '5) Toque em 💧 Regar: a planta cresce mais rápido'; alvo = '.miBolha [data-f^="reg:"]'; } else { txt = '4) Toque na plantinha para ver as opções'; alvo = K; }
    } else if (t.p === 2) {
      if (S.cristais === undefined || joias() < 1) S.cristais = 1;
      if (bol) { txt = '7) Toque em 💎 Já! (ganhou 1 joia de presente) para terminar na hora'; alvo = '.miBolha [data-f^="fert:"]'; } else { txt = '6) Toque na plantinha de novo'; alvo = K; }
    } else if (t.p === 3) { txt = '8) Está pronto! Toque no campo com ✔ para colher'; alvo = K; }
    else if (t.p === 4) {
      if (M && M.t === 'bnc') { txt = '10) Toque no produto para pôr à venda'; alvo = '#miModal [data-f^="bnc:"]'; }
      else { txt = '9) Toque na banca da estrada para vender'; alvo = '.miFaz[data-id="faz_banca"]'; }
    } else { txt = '🎉 Pronto! Quando vender, toque na 🪙 para pegar o dinheiro. Plante, crie bichos e atenda os pedidos do caminhão!'; }
    let tb = document.getElementById('miTut'); if (!tb) { tb = document.createElement('div'); tb.id = 'miTut'; raiz.appendChild(tb); }
    const h = `<b>${txt}</b>` + (t.p >= 5 ? '<button class="btn peq verde" data-f="tutfim">Entendi!</button>' : '<button class="btn peq cinza" data-f="tutpular">Pular</button>');
    if (tb.dataset.h !== h) { tb.dataset.h = h; tb.innerHTML = h; }
    document.querySelectorAll('.tutAlvo').forEach(e => e.classList.remove('tutAlvo'));
    let mao = document.getElementById('miMao'); if (!alvo) { if (mao) mao.remove(); return; }
    let x, y;
    if (!/^\d+,\d+$/.test(alvo)) { const e = document.querySelector(alvo); if (!e) { if (mao) mao.remove(); return; } e.classList.add('tutAlvo'); const r = e.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height * .55; }
    else [x, y] = celTela(alvo);
    if (!mao) { mao = document.createElement('div'); mao.id = 'miMao'; mao.textContent = '👆'; raiz.appendChild(mao); }
    const rr = raiz.getBoundingClientRect(); mao.style.left = (x - rr.left) + 'px'; mao.style.top = (y - rr.top) + 'px';
  }
  function tutIniciar() { const f = F(); clearInterval(tutRel); tutRel = 0; if (!f || !f.tut || f.tut === 'fim') return; tutPasso(); tutRel = setInterval(tutPasso, 350); }

  /* ---------- ilha vitrine (para gravar vídeo/prints): tudo comprado, muitas plantações e bichos ---------- */
  function vitrine() {
    const m = S.mi; try { localStorage.setItem('guardioes_mi_bkp', JSON.stringify(m)); } catch (e) { }
    const cat = hook.cat(), cid = new Set(cat.map(c => c[0])), f = m.faz, t = now(); let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    m.lotes = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) m.lotes.push(x + ',' + y);
    const u = () => (m.prox = (m.prox || 4) + 1); m.itens = m.itens.filter(o => o.id[0] === '@' || o.id === 'casa_familia' || ['faz_silo', 'faz_celeiro', 'faz_banca', 'faz_caminhao'].includes(o.id)); m.chao = {};
    for (let c = 21; c <= 23; c++) for (let r = 17; r <= 19; r++) m.chao[c + ',' + r] = 'c';
    f.lv = 15; f.xp = 60; f.capC = 300; f.capA = 300; f.tut = 'fim'; S.moedas = Math.max(S.moedas, 9000); S.cristais = Math.max(joias(), 30);
    const camp = {}; [17, 18, 19].forEach(c => [19, 20].forEach(r => { camp[c + ',' + r] = 0; }));
    const zonas = [['girassol', 'tulipa'], ['trigo', 'milho'], ['cenoura', 'tomate'], ['abobora', 'milho'], ['lavanda', 'girassol']];
    for (let ly = 0; ly <= 1; ly++) for (let lx = 0; lx <= 4; lx++) for (let c = lx * 8 + 1; c <= lx * 8 + 6; c++) for (let r = ly * 8 + 2; r <= ly * 8 + 4; r++) camp[c + ',' + r] = zonas[lx][(r + ly) % 2];
    f.campos = {}; Object.keys(camp).forEach(k => { const cul = camp[k] || CULTS[Math.floor(rnd() * 5)], d = PROD[cul].min * 60000, fr = rnd() < .2 ? 1.01 : .1 + rnd() * .85; f.campos[k] = { c: cul, ini: t - d * fr, fim: t - d * fr + d, tot: d, reg: rnd() < .4 ? 1 : 0, adu: 0 }; });
    const poe = (id, x, y) => { if (id.indexOf('faz_') === 0 || cid.has(id)) m.itens.push({ u: u(), id, x: +x.toFixed(2), y: +y.toFixed(2) }); };
    const animais = ['faz_galinheiro', 'faz_curral', 'faz_chiqueiro', 'faz_ovil', 'faz_estabulo', 'faz_patos', 'faz_colmeia', 'faz_cabril'];
    for (let i = 0; i < 14; i++) poe(i === 6 ? 'faz_moinho' : animais[i % animais.length], 3 + (i % 7) * 5.2, i < 7 ? 26 : 30.2);
    const frutas = Object.keys(ARV).map(k => 'faz_arv_' + k);
    for (let r = 0; r < 2; r++) for (let x = 2; x < 38.5; x += 2.1) poe(frutas[Math.floor(x / 2.1 + r) % 5], x, 6.8 + r * 1.7);
    for (let x = 2; x < 38.5; x += 2.1) poe(frutas[Math.floor(x / 2.1) % 5], x, 14.6);
    const dec = cat.filter(c => c[0].indexOf('faz_') !== 0 && c[0] !== 'trofeu'), grandes = dec.filter(c => c[2] >= 2.2), peq = dec.filter(c => c[2] < 2.2), esc = a => a[Math.floor(rnd() * a.length)][0];
    const preenche = (y, x0, x1, passo, ev) => { for (let x = x0; x < x1; x += passo + rnd() * .5) { if (ev && x > 15 && x < 24.6) continue; poe(rnd() < .45 ? esc(grandes) : esc(peq), x, y + rnd() * .5); } };
    preenche(18.2, 1.5, 38, 2.2, true); preenche(20.4, 1.5, 38, 1.9, true); preenche(21.7, 1.2, 38.5, 1.5, true); preenche(23.6, 1.5, 38.5, 1.4, false);
    [33, 34.7, 36.4, 38.1].forEach((y, i) => preenche(y, 1.5 + (i % 2), 38.5, 1.9, false));
    for (let x = 2; x < 38.5; x += 3.1) poe(esc(grandes), x, 24.4 + (x % 2));
    for (let x = 1.5; x < 38.5; x += 1.7) { poe(rnd() < .5 ? 'canteiro' : esc(peq), x, 15.9); poe(esc(peq), x + .8, 5.2); poe(esc(peq), x + .4, 1.6); }
    Object.keys(f.bld).forEach(k => delete f.bld[k]);
    m.itens.forEach(o => { const d = BLD[o.id]; if (d && d.arvore) f.bld[o.u] = { s: [{ fim: rnd() < .4 ? t - 1 : t + rnd() * d.min * 60000 }] }; else if (d && d.slots) f.bld[o.u] = { s: Array.from({ length: d.slots }, (_, j) => j === 0 ? 0 : j === 1 ? { fim: t - 1 } : { fim: t + 120000 }) }; });
    f.arm = { trigo: 60, milho: 40, cenoura: 30, tomate: 25, abobora: 15, girassol: 12, tulipa: 10, lavanda: 8, ovo: 30, leite: 20, ovo_pato: 10, mel: 8, leite_cabra: 10, laranja: 14, maca: 12, manga: 10, bacon: 8, la: 6, racao: 20 };
    f.banca = [{ it: 'tomate', preco: 26, fim: t + 90000 }, { it: 'girassol', preco: 30, fim: t - 1 }, { it: 'maca', preco: 18, fim: t + 60000 }, { it: 'la', preco: 60, fim: t + 150000 }, { it: 'leite', preco: 22, fim: t + 80000 }, { it: 'manga', preco: 26, fim: t + 30000 }, { it: 'ovo', preco: 10, fim: t - 1 }, 0]; f.ped = []; garantePed();
    f.exps = []; f.v2 = 1; EXP.forEach(e => abreExp(e)); guardar();
  }
  function encher(reg, cap, zona) {      /* preenche os espaços vazios sem apagar nada */
    const m = S.mi, f = m.faz, t = now(); let sd = 77; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const cat = hook.cat(), W = {}; cat.forEach(c => { W[c[0]] = c[2] || 1; }); Object.keys(BLD).forEach(k => { W[k] = BLD[k].w || 1.5; });
    const rad = id => Math.max(.55, (W[id] || 1) * .3);
    const colocados = m.itens.filter(o => o.id[0] !== '@').map(o => ({ x: o.x, y: o.y, r: rad(o.id) }));
    const u = () => (m.prox = (m.prox || 4) + 1);
    const frutas = Object.keys(ARV).map(k => 'faz_arv_' + k), animais = ['faz_galinheiro', 'faz_curral', 'faz_chiqueiro', 'faz_ovil', 'faz_estabulo', 'faz_patos', 'faz_colmeia', 'faz_cabril'].filter(k => BLD[k]);
    const dec = cat.filter(c => c[0].indexOf('faz_') !== 0 && c[0] !== 'trofeu' && ['cenario', 'moveis'].includes(c[1])), casas = cat.filter(c => c[1] === 'casas' && c[0] !== 'casa_familia'), grandes = dec.filter(c => c[2] >= 2.2), peq = dec.filter(c => c[2] < 2.2), esc = a => a[Math.floor(rnd() * a.length)][0];
    const R = reg || { x0: 1, x1: 71.5, y0: 1, y1: 71.5 }, cand = []; for (let y = R.y0; y < R.y1; y += .8) for (let x = R.x0; x < R.x1; x += .8) cand.push([x + rnd() * .3, y + rnd() * .3]);
    for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
    let n = 0, na = 0, nf = 0, nc = 0;
    cand.forEach(([x, y]) => {
      if (n >= (cap || 300)) return;
      if (hook.tipo(Math.floor(x), Math.floor(y)) !== 'g' || hook.tipo(Math.floor(x), Math.floor(y - .7)) === 'k' || hook.tipo(Math.floor(x), Math.floor(y + .7)) === 'k') return;
      const k = n % 10; let id;
      if (k < 2 && nf < (zona ? 6 : 60)) { id = frutas[Math.floor(rnd() * frutas.length)]; nf++; } else if (!zona && k === 2 && na < 14 && animais.length) { id = animais[na % animais.length]; na++; } else if (!zona && nc < 14 && casas.length && rnd() < .06) { id = esc(casas); nc++; } else id = rnd() < .3 && grandes.length ? esc(grandes) : esc(peq);
      const r = rad(id); if (colocados.some(o => Math.hypot(o.x - x, (o.y - y) * 1.3) < o.r + r)) return;
      colocados.push({ x, y, r }); const it = { u: u(), id, x: +x.toFixed(2), y: +y.toFixed(2) }; m.itens.push(it); n++;
      const d = BLD[id]; if (d && d.arvore) f.bld[it.u] = { s: [{ fim: rnd() < .4 ? t - 1 : t + rnd() * d.min * 60000 }] }; else if (d && d.slots) f.bld[it.u] = { s: Array.from({ length: d.slots }, (_, j) => j === 0 ? 0 : j === 1 ? { fim: t - 1 } : { fim: t + 120000 }) };
    });
    if (!reg) f.enc = 1; guardar(); return n;
  }
  function abreExp(e) {
    const m = S.mi, f = F(); e.lotes.forEach(([a, b]) => { const k = a + ',' + b; if (!m.lotes.includes(k)) m.lotes.push(k); });
    const x0 = Math.min(...e.lotes.map(l => l[0])) * 8, y0 = Math.min(...e.lotes.map(l => l[1])) * 8, x1 = (Math.max(...e.lotes.map(l => l[0])) + 1) * 8, y1 = (Math.max(...e.lotes.map(l => l[1])) + 1) * 8;
    e.itens.forEach(([id, dx, dy]) => { if (!m.itens.some(o => o.id === id && Math.abs(o.x - x0 - dx) < .1)) m.itens.push({ u: (m.prox = (m.prox || 4) + 1), id, x: x0 + dx, y: y0 + dy }); });
    f.exps = f.exps || []; if (!f.exps.includes(e.id)) f.exps.push(e.id);
    encher({ x0: x0 + 1, x1: x1 - 1, y0: y0 + 1, y1: y1 - 1 }, 70, true);
  }
  function comprarExp(i) {
    const e = EXP[i], f = F(); if (!e || exps().includes(e.id)) return false;
    if (!reqExp(e).every(r => r[1])) return erro('Ainda faltam requisitos para esta expansão.');
    S.moedas -= e.moedas; S.cristais = joias() - e.joias; abreExp(e); som('martelada'); toast(`${e.e} ${e.n} desbloqueada!`); guardar(); if (hook.remonta) hook.remonta(); fim(); return true;
  }
  function presente() { const f = F(); S.moedas = Math.max(S.moedas, 1000000); S.cristais = Math.max(S.cristais || 0, 1000000); f.lv = Math.max(f.lv, 200); if (!f.auto) f.auto = { ult: 0 }; f.rep = 1; f.ex4 = 1; guardar(); }
  function liberarTudo() { EXP.forEach(e => { if (!exps().includes(e.id)) abreExp(e); }); F().ex2 = 1; guardar(); }
  function pontes() {                       // ponte no começo e no fim da estrada
    const m = S.mi, f = F(); let a = -1, b = -1; for (let c = 0; c < 72; c++) if (hook.tipo(c, ROAD) !== 'agua') { if (a < 0) a = c; b = c; }
    if (a < 0) return; const ps = m.itens.filter(o => o.id === 'faz_ponte'), y = ROAD + 1, xa = a - 1.5, xb = b + 2.5;
    if (ps.length === 2 && ps.some(o => Math.abs(o.x - xa) < .05) && ps.some(o => Math.abs(o.x - xb) < .05)) return;
    m.itens = m.itens.filter(o => o.id !== 'faz_ponte'); [xa, xb].forEach(x => m.itens.push({ u: (m.prox = (m.prox || 4) + 1), id: 'faz_ponte', x, y })); guardar(); if (hook.remonta) hook.remonta();
  }
  function migra() {
    const m = S.mi, f = F(); if (!f.v2) { f.v2 = 1; m.itens.forEach(o => { if (o.id[0] !== '@' && Math.floor(o.y) === ROAD + 1) o.y += 1; }); guardar(); if (hook.remonta) hook.remonta(); }
    pontes();
  }
  const tutStatus = () => { const f = F(); return f && f.tut && f.tut !== 'fim'; };
  function ligar(h) { hook = h; }
  window.RRFaz = { ROAD, PROD, BLD, CULTS, init, est, need, icone, arte, ligar, agir, toque, abrirBld, fechaBolha, tick, lojaHtml, hudHtml, alerta, prontos, entregaveis, comprarCampo, garantePed, colherTudo, fechaModal: fecha, tutIniciar, tutParar: tutLimpa, vitrine, tutStatus, encher, EXP, liberarTudo, presente, pontes };
})();
