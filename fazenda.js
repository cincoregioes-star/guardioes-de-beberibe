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
    racao:   { n: 'Ração',   e: '🥣', xp: 0, v: 0, tp: 'r' }
  };
  const CULTS = ['trigo', 'milho', 'cenoura', 'tomate', 'abobora'];
  const BLD = {
    faz_silo:       { n: 'Silo', e: '🗼', w: 1.6, lv: 1, preco: 0, max: 1 },
    faz_celeiro:    { n: 'Celeiro', e: '🛖', w: 2.7, lv: 1, preco: 0, max: 1 },
    faz_banca:      { n: 'Banca da estrada', e: '🏪', w: 2.4, lv: 1, preco: 0, max: 1 },
    faz_caminhao:   { n: 'Caminhão de pedidos', e: '🚚', w: 2.6, lv: 1, preco: 0, max: 1 },
    faz_galinheiro: { n: 'Galinheiro', e: '🐔', w: 3.4, lv: 2, preco: 150, max: 2, slots: 3, prod: 'ovo', racao: 1, min: 4, bicho: '🐔', desc: 'Galinhas botam ovos' },
    faz_moinho:     { n: 'Moinho de ração', e: '🏭', w: 2.8, lv: 3, preco: 300, max: 1, desc: 'Faz ração para os bichos' },
    faz_curral:     { n: 'Curral', e: '🐄', w: 3.8, lv: 4, preco: 500, max: 2, slots: 2, prod: 'leite', racao: 2, min: 8, bicho: '🐄', desc: 'Vacas dão leite' }
  };
  const LOJA = ['faz_galinheiro', 'faz_moinho', 'faz_curral'];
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
  const bicho = id => id === 'faz_galinheiro' ? 'faz-galinha' : 'faz-vaca';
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
  function bd(u, id) { const f = F(), d = BLD[id]; let b = f.bld[u]; if (!b) b = f.bld[u] = d.slots ? { s: Array(d.slots).fill(0) } : { fim: 0, q: 0 }; return b; }
  function alimentar(u, id, i) {
    const d = BLD[id], b = bd(u, id); if (b.s[i]) return false; if (qtd('racao') < d.racao) return erro(`Falta ração! Faça no moinho (precisa de ${d.racao} 🥣).`);
    F().arm.racao -= d.racao; b.s[i] = { fim: now() + d.min * 60000 }; som(bicho(id)); fim(); return true;
  }
  function alimentarTodos(u, id) { const b = bd(u, id); let n = 0; b.s.forEach((s, i) => { if (!s && qtd('racao') >= BLD[id].racao) { F().arm.racao -= BLD[id].racao; b.s[i] = { fim: now() + BLD[id].min * 60000 }; n++; } }); if (!n) return erro('Falta ração! Faça no moinho.'); som(bicho(id)); fim(); return true; }
  function coletar(u, id, i) {
    const d = BLD[id], b = bd(u, id), s = b.s[i]; if (!s || now() < s.fim) return false;
    if (!add(d.prod, 1)) return erro('Celeiro cheio! Venda produtos ou melhore o celeiro.'); b.s[i] = 0; xpAdd(PROD[d.prod].xp); som(bicho(id)); fim(); return true;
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
  function entregar(i) { const p = F().ped[i]; if (!p || !pedOk(p)) return erro('Ainda faltam produtos para este pedido.'); Object.keys(p.req).forEach(k => { F().arm[k] -= p.req[k]; }); S.moedas += p.moedas; if (p.j) S.cristais = joias() + 1; F().ped[i] = novoPed(); xpAdd(p.xp); som('faz-motor'); toast(`Pedido entregue! +${p.moedas} 🪙${p.j ? ' +1 💎' : ''}`); fim(); return true; }

  /* ---------- banca da estrada ---------- */
  const nBanca = () => 3 + Math.min(5, Math.floor(F().lv / 2));
  const tVenda = (preco, v) => now() + (10 + Math.random() * 20) * 1000 * (preco / v);
  function bancaLista() { const f = F(); while (f.banca.length < nBanca()) f.banca.push(0); return f.banca; }
  function bancaPor(it) { const b = bancaLista(), i = b.findIndex(s => !s); if (i < 0) return erro('A banca está cheia!'); if (qtd(it) < 1) return false; F().arm[it]--; b[i] = { it, preco: PROD[it].v, fim: tVenda(PROD[it].v, PROD[it].v) }; som('click'); fim(); return true; }
  function bancaPreco(i, d) { const s = bancaLista()[i]; if (!s || now() >= s.fim) return false; const v = PROD[s.it].v; s.preco = Math.max(1, Math.min(v * 2, s.preco + d)); s.fim = tVenda(s.preco, v); fim(); return true; }
  function bancaPega(i) { const s = bancaLista()[i]; if (!s || now() < s.fim) return false; S.moedas += s.preco; F().banca[i] = 0; xpAdd(1); som('coletar'); fim(); return true; }
  function bancaTira(i) { const s = bancaLista()[i]; if (!s || now() >= s.fim) return false; if (!add(s.it, 1)) return erro('Armazém cheio!'); F().banca[i] = 0; fim(); return true; }
  const custoUp = tp => 80 * (((tp === 'a' ? F().capA : F().capC) - 40) / 20 + 1);
  function melhorar(tp) { const c = custoUp(tp); if ((tp === 'a' ? F().capA : F().capC) >= 200) return erro('Já está no máximo!'); if (S.moedas < c) return erro(`Faltam ${c - S.moedas} moedas.`); S.moedas -= c; if (tp === 'a') F().capA += 20; else F().capC += 20; som('construir'); fim(); return true; }

  /* ---------- loja da fazenda ---------- */
  function lojaHtml() {
    const f = F(), jaTem = id => S.mi.itens.filter(o => o.id === id).length;
    return `<div class="miGrade"><div class="miCard"><span class="miEm">🟫</span><b>Novo campo</b><button class="btn peq ${S.moedas >= precoCampo() ? 'azul' : 'cinza'}" data-f="ferr:campo">🪙 ${precoCampo()}</button></div>` + LOJA.map(id => { const d = BLD[id], n = jaTem(id);
      const bt = f.lv < d.lv ? `<small>🔒 Nível ${d.lv}</small>` : n >= d.max ? '<small>✅ Já tem</small>' : `<button class="btn peq ${S.moedas >= d.preco ? 'azul' : 'cinza'}" data-f="comprar:${id}">🪙 ${d.preco}</button>`;
      return `<div class="miCard ${f.lv < d.lv ? 'lock' : ''}"><span class="miEm">${d.e}</span><b>${d.n}</b><small>${d.desc}</small>${bt}</div>`; }).join('') + '</div>';
  }
  function comprarBld(id) {
    const d = BLD[id], f = F(); if (f.lv < d.lv) return erro(`Chega no nível ${d.lv}.`); if (S.mi.itens.filter(o => o.id === id).length >= d.max) return erro('Você já tem o máximo deste prédio.');
    if (S.moedas < d.preco) return erro(`Faltam ${d.preco - S.moedas} moedas.`); S.moedas -= d.preco; const [x, y] = hook.centro(); S.mi.itens.push({ u: (S.mi.prox = (S.mi.prox || 4) + 1), id, x, y }); som('martelada'); toast(`${d.n} comprado! Arraste para onde quiser.`); hook.fechaLoja(); fim(); return true;
  }

  /* ---------- telas (modais) ---------- */
  const chip = (k, q) => `<span class="fChip">${PROD[k].e} ${q}</span>`;
  const btn = (a, t, on = true, cls = 'azul') => `<button class="btn peq ${on ? cls : 'cinza'}" data-f="${a}">${t}</button>`;
  function corpo() {
    const f = F();
    if (M.t === 'arm') {
      const bloco = (tp, ic, nome) => { const lista = Object.keys(PROD).filter(k => (tp === 'a' ? PROD[k].tp === 'a' : PROD[k].tp !== 'a') && qtd(k) > 0).map(k => chip(k, qtd(k))).join('') || '<i>vazio</i>';
        return `<div class="fRow"><b>${ic} ${nome} ${tot(tp)}/${cap(tp)}</b>${cap(tp) >= 200 ? '' : btn('up:' + tp, '⬆ +20 · 🪙' + custoUp(tp), S.moedas >= custoUp(tp))}</div><div class="fChips">${lista}</div>`; };
      return `<h3>Armazém</h3>${bloco('c', '🗼', 'Silo')}${bloco('a', '🛖', 'Celeiro')}<p class="fDica">Venda na banca da estrada ou entregue pedidos no caminhão.</p>`;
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
    const id = it.id; if (id === 'faz_silo' || id === 'faz_celeiro') abrir('arm'); else if (id === 'faz_caminhao') abrir('ped'); else if (id === 'faz_banca') abrir('bnc');
    else if (id === 'faz_moinho') abrir('moi', { u: it.u }); else if (BLD[id] && BLD[id].slots) abrir('anim', { u: it.u, id });
  }
  function fecha() { M = null; pintaM(); }
  function tick() {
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
    else if (a === 'ped') entregar(+x); else if (a === 'pedx') { F().ped[+x] = novoPed(); fim(); }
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
    if (id === 'faz_caminhao') return f.ped.some(pedOk);
    if (id === 'faz_banca') return f.banca.some(s => s && now() >= s.fim);
    if (id === 'faz_moinho') return !!(b && b.fim && now() >= b.fim);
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
    const ex = new Set((window.RR_MI_EXTRA || []).map(e => e.id)), tem = id => ex.has(id) || id === 'casa_praia' || id === 'sobrado';
    m.lotes = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) m.lotes.push(x + ',' + y);
    const u = () => (m.prox = (m.prox || 4) + 1), keep = m.itens.filter(o => o.id[0] === '@' || o.id === 'casa_familia' || ['faz_silo', 'faz_celeiro', 'faz_banca', 'faz_caminhao'].includes(o.id));
    m.itens = keep; m.chao = {}; const f = m.faz;
    for (let c = 21; c <= 23; c++) for (let r = 17; r <= 19; r++) m.chao[c + ',' + r] = 'c';
    f.lv = 12; f.xp = 40; f.capC = 140; f.capA = 140; f.tut = 'fim'; S.moedas = Math.max(S.moedas, 5000); S.cristais = Math.max(joias(), 20);
    const camp = {}; [17, 18, 19].forEach(c => [19, 20].forEach(r => { camp[c + ',' + r] = 0; }));
    [[1, 0], [2, 0], [3, 0], [1, 1], [2, 1], [3, 1]].forEach(([lx, ly]) => { for (let c = lx * 8 + 1; c <= lx * 8 + 6; c++) for (let r = ly * 8 + 2; r <= ly * 8 + 5; r++) camp[c + ',' + r] = 0; });
    f.campos = camp; const cs = CULTS.slice(0, 5), t = now(); let i = 0;
    Object.keys(camp).forEach(k => { const cul = cs[(i * 7 + Math.floor(i / 6)) % cs.length]; i++; const d = PROD[cul].min * 60000, st = i % 5; if (st === 0) return; const frac = st === 1 ? 1.01 : [0, .2, .55, .8][st % 4] || .4; f.campos[k] = { c: cul, ini: t - d * frac, fim: t - d * frac + d, tot: d, reg: st === 3 ? 1 : 0, adu: 0 }; });
    const poe = (id, x, y) => { if (id.indexOf('faz_') === 0 || tem(id)) m.itens.push({ u: u(), id, x, y }); };
    poe('faz_moinho', 19.5, 26.0); poe('faz_galinheiro', 11.5, 27.5); poe('faz_galinheiro', 16.0, 29.5); poe('faz_curral', 27.0, 27.5); poe('faz_curral', 31.5, 29.5);
    [['casa_varanda', 6.0, 19.8], ['casa_praia', 9.5, 19.8], ['sobrado', 33.0, 19.8], ['casa_varanda', 36.0, 19.8], ['palmeira', 4.5, 22.2], ['palmeira', 14.0, 22.4], ['palmeira', 26.0, 22.4], ['palmeira', 38.0, 22.2], ['coqueiro', 3.5, 14.0], ['coqueiro', 36.5, 12.0], ['arvore_rua', 24.0, 9.0], ['arvore_canteiro', 7.0, 8.0], ['cerca_viva', 12.0, 14.2], ['trator', 22.0, 15.6], ['picape', 28.0, 23.6], ['jardim', 24.5, 20.5]].forEach(([id, x, y]) => poe(id, x, y));
    Object.keys(f.bld).forEach(k => delete f.bld[k]);
    m.itens.forEach(o => { const d = BLD[o.id]; if (d && d.slots) f.bld[o.u] = { s: Array.from({ length: d.slots }, (_, j) => j === 0 ? 0 : j === 1 ? { fim: t - 1 } : { fim: t + 120000 }) }; });
    f.arm = { trigo: 38, milho: 26, cenoura: 18, tomate: 14, abobora: 9, ovo: 22, leite: 12, racao: 10 };
    f.banca = [{ it: 'tomate', preco: 26, fim: t + 90000 }, { it: 'milho', preco: 8, fim: t - 1 }, { it: 'ovo', preco: 10, fim: t + 60000 }, { it: 'abobora', preco: 48, fim: t + 150000 }, { it: 'leite', preco: 22, fim: t + 80000 }, 0]; f.ped = []; garantePed();
    guardar();
  }
  const tutStatus = () => { const f = F(); return f && f.tut && f.tut !== 'fim'; };
  function ligar(h) { hook = h; }
  window.RRFaz = { ROAD, PROD, BLD, CULTS, init, est, need, icone, arte, ligar, agir, toque, abrirBld, fechaBolha, tick, lojaHtml, hudHtml, alerta, prontos, entregaveis, comprarCampo, garantePed, colherTudo, fechaModal: fecha, tutIniciar, tutParar: tutLimpa, vitrine, tutStatus };
})();
