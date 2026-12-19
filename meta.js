/* =====================================================================
   REINO DO RESPEITO · PROGRESSÃO, RECOMPENSAS E MISSÕES
   Medalhas (bronze, prata e ouro), pontuação e recordes, conquistas, missões diárias,
   inventário de recompensas, personagens desbloqueáveis e fases especiais (bônus, secretas...).
   Tudo é salvo automaticamente no navegador (chave rr_aventura_v1).
   ===================================================================== */
(function (root) {
  const hoje = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const seed = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; };

  /* ---------- MEDALHAS ---------- */
  const MEDALHAS = ['', 'bronze', 'prata', 'ouro'];
  const medalhaHtml = (est, tam) => est > 0 ? `<span class="medalha ${MEDALHAS[est]}" style="--m:${tam || 56}px" aria-label="Medalha de ${MEDALHAS[est]}"><b>${'★'.repeat(est)}</b></span>` : `<span class="medalha vazia" style="--m:${tam || 56}px" aria-label="Sem medalha"><b>·</b></span>`;
  const nomeMedalha = est => ['Sem medalha', 'Medalha de bronze', 'Medalha de prata', 'Medalha de ouro'][est || 0];

  /* ---------- PERSONAGENS ---------- */
  /* os ids antigos (leo, bia, davi, tito, ana, lucia) são só "vagas" de salvamento; quem aparece é o elenco novo */
  const HEROIS = {
    leo: { nome: 'Dandara', arq: 'dandara-retrato', desc: 'A líder da turma: vende tapioca e não deixa ninguém para trás.', como: 'Personagem inicial.' },
    bia: { nome: 'Nina', arq: 'nina-retrato', desc: 'A estrategista que lê mapas e mostra que acessibilidade é para todos.', como: 'Complete a fase secreta "Passagem Secreta do Pátio".' },
    davi: { nome: 'Henrique', arq: 'henrique-retrato', desc: 'Começou metido e aprendeu a jogar em equipe.', como: 'Complete a fase secreta "Biblioteca Escondida".' },
    tito: { nome: 'Tico', arq: 'tico-retrato', desc: 'Foco rápido: vê o que ninguém vê.', como: 'Complete a fase de sobrevivência "Maré de Fofocas".' },
    ana: { nome: 'Orientador Cantadeli', arq: 'cantadeli-retrato', desc: 'Acolhe, escuta e leva cada família à rede de apoio.', como: 'Derrote o "Troll Relâmpago".' },
    lucia: { nome: 'Vovó Zefa', arq: 'zefa-retrato', desc: 'Contadora de histórias: guarda a lenda do Búzio de Ouro.', como: 'Complete a fase secreta "Jardim dos Segredos".' }
  };
  const retratoUrl = id => IMG('personagens/' + (HEROIS[id] || HEROIS.leo).arq);

  /* ---------- CONQUISTAS ---------- */
  const nIlhas = () => ILHAS.filter((_, i) => S.prog >= INICIO[i] + QTD[i]).length;
  const nEst = k => Object.values(S.est || {}).filter(v => v === k).length + Object.values(S.esp || {}).filter(v => v.est === k).length;
  const nEsp = () => Object.values(S.esp || {}).filter(v => v.est > 0).length;
  const MED_SVG = '<svg viewBox="0 0 48 48" width="30" height="30" style="vertical-align:middle"><circle cx="24" cy="24" r="19" fill="#ffd23f" stroke="#8a5a00" stroke-width="3.5"/><path d="M24 11l4 9 10 1-7.500 6.500 2.500 10L24 32l-9 5.500 2.500-10L10 21l10-1z" fill="#fff6c9" stroke="#8a5a00" stroke-width="2.200" stroke-linejoin="round"/></svg>';
  const LOCK_SVG = '<svg viewBox="0 0 48 48" width="28" height="28" style="vertical-align:middle"><rect x="9" y="21" width="30" height="22" rx="6" fill="#ffd34d" stroke="#8a5a00" stroke-width="3.500"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#8a5a00" stroke-width="4"/></svg>';
  const C = (id, icone, nome, desc, meta, valor, premio) => ({ id, icone: MED_SVG, nome, desc, meta, valor, premio: premio || { moedas: 100, cristais: 10 } });
  const CONQUISTAS = [
    C('primeiro', '🌱', 'Primeiro passo', 'Vença a primeira fase.', 1, () => Math.min(1, S.prog)),
    C('troll_1', '👑', 'Coragem de verdade', 'Derrote o Troll do Esquecimento.', 1, () => S.prog > 5 ? 1 : 0),
    C('ilhas_3', '🏝️', 'Explorador', 'Conclua 3 ilhas.', 3, () => nIlhas()),
    C('ilhas_8', '🧭', 'Navegador de Morro Branco', 'Conclua a ilha de Morro Branco.', 1, () => nIlhas(), { moedas: 500, cristais: 50 }),
    C('guardiao', '🛡️', 'Guardião de Morro Branco', 'Conclua a ilha de Morro Branco (fase 6).', 1, () => S.prog >= 6 ? 1 : 0, { moedas: 600, cristais: 60 }),
    C('mestre', '🏆', 'Guardião de Beberibe', 'Conclua todas as fases.', 1, () => S.prog >= NF ? 1 : 0, { moedas: 2000, cristais: 200 }),
    C('estrelas_5', '⭐', 'Estrela em ascensão', 'Ganhe 3 estrelas em 5 fases. (Revela uma fase secreta!)', 5, () => nEst(3)),
    C('estrelas_20', '🌟', 'Constelação', 'Ganhe 3 estrelas em 20 fases.', 20, () => nEst(3), { moedas: 400, cristais: 40 }),
    C('combo_5', '💥', 'Mestre dos combos', 'Faça uma reação em cadeia de 5 combos. (Revela uma fase secreta!)', 1, () => S.cont.combo5 || 0),
    C('baus_3', '🧰', 'Caçador de baús', 'Abra 3 baús das ilhas. (Revela uma fase secreta!)', 3, () => S.bau.filter(Boolean).length),
    C('pecas_1000', '🔷', 'Juntando peças', 'Junte 1.000 peças.', 1000, () => S.cont.pecas || 0),
    C('moedas_2000', '🪙', 'Cofre cheio', 'Ganhe 2.000 moedas jogando.', 2000, () => S.cont.moedas || 0),
    C('reforcos_10', '🔨', 'Ferramenta certa', 'Use 10 reforços.', 10, () => S.cont.reforcos || 0),
    C('sequencia_5', '🔥', 'Sequência de fogo', 'Vença 5 fases seguidas.', 5, () => S.streak || 0),
    C('bonus_1', '🎁', 'Dia de sorte', 'Complete uma fase bônus.', 1, () => ESPECIAIS.filter(e => e.tipo === 'bonus' && (S.esp[e.id] || {}).est > 0).length),
    C('secreta_1', '🔮', 'Descobridor de segredos', 'Complete uma fase secreta.', 1, () => ESPECIAIS.filter(e => e.tipo === 'secreta' && (S.esp[e.id] || {}).est > 0).length),
    C('especiais', '🏆', 'Mestre dos Guardiões', 'Complete as 10 fases especiais.', 10, () => nEsp(), { moedas: 800, cristais: 80 }),
    C('recorde_4000', '🚀', 'Pontuação nas alturas', 'Marque 4.000 pontos em uma fase.', 4000, () => S.cont.maxPts || 0),
    C('missoes_3', '📅', 'Compromisso diário', 'Cumpra 3 missões do dia.', 3, () => S.cont.missoes || 0),
    C('dias_5', '🗓️', 'Dedicação', 'Jogue em 5 dias diferentes.', 5, () => (S.cont.dias || []).length),
    C('herois', '🎭', 'Turma completa', 'Desbloqueie os 6 personagens.', 6, () => Object.keys(S.herois || {}).length, { moedas: 500, cristais: 50 })
  ];

  /* ---------- MISSÕES DO DIA ---------- */
  const POOL = [
    { k: 'vit', txt: n => `Vença ${n} fases`, n: [2, 3, 4] },
    { k: 'combo3', txt: n => `Faça ${n} combos de 3 ou mais`, n: [3, 5, 8] },
    { k: 'pecas', txt: n => `Junte ${n} peças`, n: [80, 150, 250] },
    { k: 'reforco', txt: n => `Use ${n} reforço${n > 1 ? 's' : ''}`, n: [1, 2, 3] },
    { k: 'tres', txt: n => `Ganhe 3 estrelas em ${n} fase${n > 1 ? 's' : ''}`, n: [1, 2] },
    { k: 'pontos', txt: n => `Marque ${n} pontos em uma fase`, n: [1800, 2500, 3200], max: true },
    { k: 'moeda', txt: n => `Ganhe ${n} moedas`, n: [100, 200, 300] }
  ];
  function missoes() {
    const d = hoje();
    if (S.missao && S.missao.dia === d) return S.missao;
    const r = seed(d + (S.cont.dias || []).length * 0), esc = POOL.slice(), lista = [];
    for (let i = 0; i < 3; i++) { const p = esc.splice(Math.floor(r() * esc.length), 1)[0]; const n = p.n[Math.floor(r() * p.n.length)]; lista.push({ id: p.k + '_' + n, k: p.k, n, txt: p.txt(n), max: !!p.max }); }
    S.missao = { dia: d, lista, prog: {}, ok: {}, bonus: 0 };
    const dias = S.cont.dias = S.cont.dias || []; if (!dias.includes(d)) { dias.push(d); if (dias.length > 60) dias.shift(); }
    guardar(); return S.missao;
  }
  /* avisa o jogo que algo aconteceu: o progresso das missões e dos contadores é atualizado */
  function evento(k, n) {
    n = n === undefined ? 1 : n; const M = missoes(), feitas = [];
    for (const m of M.lista) if (m.k === k && !M.ok[m.id]) {
      M.prog[m.id] = m.max ? Math.max(M.prog[m.id] || 0, n) : (M.prog[m.id] || 0) + n;
      if (M.prog[m.id] >= m.n) { M.ok[m.id] = 1; S.moedas += 100; S.cristais += 10; S.cont.missoes = (S.cont.missoes || 0) + 1; feitas.push(m); }
    }
    if (feitas.length && Object.keys(M.ok).length === M.lista.length && !M.bonus) { M.bonus = 1; S.moedas += 200; S.inv.foguete++; S.inv.dinamite++; feitas.bonus = true; }
    if (feitas.length) { guardar(); feitas.forEach(m => { if (root.RREfx && !RREfx.ocupado()) toast('Missão cumprida: ' + m.txt); }); }
    return feitas;
  }

  /* ---------- CONQUISTAS: verificação ---------- */
  function conquistas() {
    const novas = [];
    for (const c of CONQUISTAS) if (!S.conq[c.id] && c.valor() >= c.meta) {
      S.conq[c.id] = hoje(); S.moedas += c.premio.moedas || 0; S.cristais += c.premio.cristais || 0; novas.push(c);
    }
    if (novas.length) guardar();
    return novas;
  }

  /* ---------- FASES ESPECIAIS: liberação ---------- */
  function liberada(id) {
    const F = FASE(id), r = F.req || {};
    if (r.prog !== undefined && S.prog < r.prog) return false;
    if (r.conq && !S.conq[r.conq]) return false;
    if (r.esp && !((S.esp[r.esp] || {}).est > 0)) return false;
    return true;
  }
  function textoReq(F) {
    const r = F.req || {};
    if (r.prog !== undefined) return r.prog >= NF ? 'Derrote o Troll do Esquecimento' : `Conclua a fase ${r.prog}`;
    if (r.esp) return `Conclua "${FASE(r.esp).nome}"`;
    if (r.conq) { const c = CONQUISTAS.find(x => x.id === r.conq); return c ? `Conquista: ${c.nome}` : 'Conquista especial'; }
    return '';
  }
  /* fases que acabaram de ser liberadas e ainda não foram anunciadas */
  function novasLiberacoes() {
    S.vistas = S.vistas || {}; const out = [];
    for (const F of ESPECIAIS) if (!S.vistas[F.id] && liberada(F.id)) { S.vistas[F.id] = 1; out.push(F); }
    if (out.length) guardar(); return out;
  }

  /* ---------- REGISTRO DE UMA FASE VENCIDA ---------- */
  function registrarFase(L, r) {
    const F = FASE(L), esp = typeof L === 'string', chave = String(L);
    S.cont = S.cont || {}; S.rec = S.rec || {}; S.hist = S.hist || [];
    const ant = S.rec[chave] || { pts: 0 }, novoRecorde = r.pts > ant.pts;
    if (novoRecorde) S.rec[chave] = { pts: r.pts, tempo: r.tempo, est: r.est, data: hoje() };
    S.hist.unshift({ id: chave, nome: F.nome, pts: r.pts, est: r.est, tempo: r.tempo, data: hoje() }); if (S.hist.length > 40) S.hist.length = 40;
    S.cont.vitorias = (S.cont.vitorias || 0) + 1; S.cont.maxPts = Math.max(S.cont.maxPts || 0, r.pts);
    S.cont.pecas = (S.cont.pecas || 0) + (r.pecas || 0); S.cont.tempo = (S.cont.tempo || 0) + r.tempo; S.cont.moedas = (S.cont.moedas || 0) + r.moedas;
    if (esp) { const a = S.esp[L] || { est: 0, vezes: 0 }; S.esp[L] = { est: Math.max(a.est, r.est), vezes: a.vezes + 1, pts: Math.max(a.pts || 0, r.pts) }; }
    const feitas = [].concat(evento('vit', 1), evento('pecas', r.pecas), evento('pontos', r.pts), evento('moeda', r.moedas));
    if (r.est === 3) feitas.push(...evento('tres', 1));
    const novas = conquistas();
    guardar();
    return { novoRecorde, feitas, novas };
  }
  function derrota() { S.cont = S.cont || {}; S.cont.derrotas = (S.cont.derrotas || 0) + 1; guardar(); }

  function iniciar() {
    S.esp = S.esp || {}; S.rec = S.rec || {}; S.hist = S.hist || []; S.conq = S.conq || {}; S.cont = S.cont || {}; S.caps = S.caps || {}; S.vistas = S.vistas || {};
    S.herois = S.herois || { leo: 1 }; S.heroi = S.herois[S.heroi] ? S.heroi : 'leo'; S.chefes = S.chefes || {}; S.inimigos = S.inimigos || { troll: 1 };
    missoes();
    /* quem já tinha conquistas de antes recebe o selo sem repetir a festa */
    S.vistas = S.vistas || {}; guardar();
  }

  /* ---------- TELAS ---------- */
  const ABAS = [['missoes', 'Missões'], ['conquistas', 'Conquistas'], ['medalhas', 'Medalhas'], ['recordes', 'Recordes'], ['inventario', 'Inventário']];
  let aba = 'missoes';
  const fmtT = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const barra = (v, m) => `<i class="barraP"><u style="width:${Math.min(100, Math.round(100 * v / m))}%"></u></i>`;
  const fmtN = n => Number(n).toLocaleString('pt-BR');

  function abaMissoes() {
    const M = missoes(), fei = Object.keys(M.ok).length;
    const item = m => { const v = Math.min(m.n, M.prog[m.id] || 0), ok = !!M.ok[m.id];
      return `<div class="linhaP ${ok ? 'ok' : ''}"><span class="ico">${ok ? '✅' : '🎯'}</span><div class="tx"><b>${m.txt}</b>${barra(v, m.n)}<small>${fmtN(v)} / ${fmtN(m.n)} · prêmio: 100 moedas + 10 joias</small></div></div>`; };
    return `<p class="info">Novas missões todo dia. Hoje: <b>${fei}/3</b> cumpridas. Cumpra as 3 para ganhar um baú extra (200 moedas, foguete e dinamite).</p>${M.lista.map(item).join('')}
      ${M.bonus ? '<div class="linhaP ok"><span class="ico">🎁</span><div class="tx"><b>Baú do dia recebido!</b><small>Volte amanhã para novas missões.</small></div></div>' : ''}`;
  }
  function abaConquistas() {
    const n = Object.keys(S.conq).length;
    return `<p class="info"><b>${n}</b> de ${CONQUISTAS.length} conquistas.</p>` + CONQUISTAS.map(c => { const ok = !!S.conq[c.id], v = Math.min(c.meta, c.valor());
      return `<div class="linhaP ${ok ? 'ok' : 'trav'}"><span class="ico">${ok ? c.icone : LOCK_SVG}</span><div class="tx"><b>${c.nome}</b><span>${c.desc}</span>${ok ? `<small>Conquistada em ${c.data || S.conq[c.id]}</small>` : barra(v, c.meta) + `<small>${fmtN(v)} / ${fmtN(c.meta)}</small>`}</div></div>`; }).join('');
  }
  function abaMedalhas() {
    const cel = (L, nome) => { const e = typeof L === 'string' ? (S.esp[L] || {}).est || 0 : (S.est || {})[L] || 0; return `<div class="cm ${e ? '' : 'vz'}" title="${nome}">${medalhaHtml(e, 38)}<small>${typeof L === 'string' ? L : L + 1}</small></div>`; };
    const o = nEst(3), p = nEst(2), b = nEst(1);
    return `<p class="info">🥇 ouro: <b>${o}</b> · 🥈 prata: <b>${p}</b> · 🥉 bronze: <b>${b}</b><br><small>Ouro = 3 estrelas · prata = 2 estrelas · bronze = 1 estrela. Rejogue fases para melhorar a medalha.</small></p>` +
      ILHAS.map((I, i) => `<h4 class="sub">${i + 1}. ${I.nome}</h4><div class="gradeM">${Array.from({ length: QTD[i] }, (_, k) => cel(INICIO[i] + k, FASES[INICIO[i] + k].nome)).join('')}</div>`).join('') +
      `<h4 class="sub">Fases especiais</h4><div class="gradeM">${ESPECIAIS.map(F => cel(F.id, F.nome)).join('')}</div>`;
  }
  function abaRecordes() {
    const recs = Object.keys(S.rec).map(k => ({ k, ...S.rec[k] })).sort((a, b) => b.pts - a.pts).slice(0, 10);
    const nome = k => isNaN(+k) ? FASE(k).nome : `Fase ${+k + 1} · ${FASES[+k].nome}`;
    return `<h4 class="sub">Melhores pontuações</h4>` + (recs.length ? recs.map((r, i) => `<div class="linhaP"><span class="ico">${i + 1}º</span><div class="tx"><b>${nome(r.k)}</b><span>${fmtN(r.pts)} pontos · ${fmtT(r.tempo)} · ${medalhaHtml(r.est, 20)}</span></div></div>`).join('') : '<p class="info">Vença uma fase para registrar seu primeiro recorde.</p>') +
      `<h4 class="sub">Histórico recente</h4>` + ((S.hist || []).length ? S.hist.slice(0, 15).map(h => `<div class="linhaP peq"><span class="ico">${medalhaHtml(h.est, 24)}</span><div class="tx"><b>${isNaN(+h.id) ? h.nome : 'Fase ' + (+h.id + 1) + ' · ' + h.nome}</b><span>${fmtN(h.pts)} pontos · ${fmtT(h.tempo)} · ${h.data}</span></div></div>`).join('') : '<p class="info">Nenhuma partida ainda.</p>');
  }
  function abaInventario() {
    const itens = Object.keys(NOMES_REF).map(k => { const it = LOJA.find(x => x.k === k); const ic = it && it.sp ? `<img src="${URL_IC[it.sp]}" alt="">` : IC[k](40);
      return `<div class="itemInv"><span class="ic">${ic}</span><b>${NOMES_REF[k]}</b><em>${S.inv[k] || 0}</em></div>`; }).join('');
    const total = [['Moedas', IC.moeda(28), S.moedas], ['Joias', IC.cristal(28), S.cristais], ['Chaves do Passe', CHAVE(28), S.chaves || 0], ['Vidas', IC.coracao(28), S.vidas]].map(([n, ic, v]) => `<div class="itemInv"><span class="ic">${ic}</span><b>${n}</b><em>${fmtN(v)}</em></div>`).join('');
    const baus = S.bau.filter(Boolean).length, pers = Object.keys(S.herois).length, med = nEst(1) + nEst(2) + nEst(3);
    return `<h4 class="sub">Tesouros</h4><div class="gradeInv">${total}</div><h4 class="sub">Reforços</h4><div class="gradeInv">${itens}</div>
      <h4 class="sub">Coleção</h4><p class="info">Medalhas: <b>${med}</b> · Conquistas: <b>${Object.keys(S.conq).length}/${CONQUISTAS.length}</b><br>Tempo de jogo: <b>${fmtT(S.cont.tempo || 0)}</b> · Fases vencidas: <b>${S.cont.vitorias || 0}</b></p>`;
  }
  function abaHerois() {
    return `<p class="info">Escolha quem aparece no seu retrato durante as fases. Outros personagens são liberados nas fases especiais.</p><div class="gradeH">` + Object.keys(HEROIS).map(id => { const h = HEROIS[id], tem = !!S.herois[id], sel = S.heroi === id;
      return `<button class="cardH ${sel ? 'sel' : ''} ${tem ? '' : 'trav'}" data-heroi="${id}" ${tem ? '' : 'disabled'}><span class="foto"><img src="${retratoUrl(id)}" alt="${h.nome}" loading="lazy"></span><b>${h.nome}</b><small>${tem ? h.desc : '🔒 ' + h.como}</small>${sel ? '<span class="selo">Em uso</span>' : ''}</button>`; }).join('') + '</div>';
  }
  function abaInimigos() {
    return `<p class="info">Cada inimigo tem um jeito próprio de agir. Você descobre um novo inimigo na primeira vez que ele aparece.</p>` + RREnemies.CATALOGO.map(e => { const vi = !!S.inimigos[e.id];
      return `<div class="linhaP ${vi ? '' : 'trav'}"><span class="ico foto"><img src="${IMG(e.img)}" alt="" style="${vi ? '' : 'filter:brightness(0) opacity(.5)'}"></span><div class="tx"><b>${vi ? e.nome : '???'}</b>${vi ? e.comp.map(c => `<span>• ${c}</span>`).join('') + `<small>Dica: ${e.dica}</small>` : '<span>Ainda não encontrado.</span>'}</div></div>`; }).join('');
  }
  const CORPOS = { missoes: abaMissoes, conquistas: abaConquistas, medalhas: abaMedalhas, recordes: abaRecordes, inventario: abaInventario, herois: abaHerois, inimigos: abaInimigos };
  function renderPremios() {
    $('premAbas').innerHTML = ABAS.map(([k, n]) => `<button class="${k === aba ? 'on' : ''}" data-aba="${k}">${n}</button>`).join('');
    $('premCorpo').innerHTML = CORPOS[aba]();
  }
  function abrirAba(k) { aba = k; renderPremios(); }

  /* seção "Fases especiais" na tela de fases */
  function htmlEspeciais() {
    const cards = ESPECIAIS.map(F => {
      const T = TIPOS[F.tipo], lib = liberada(F.id), est = (S.esp[F.id] || {}).est || 0, oculto = F.secreta && !lib;
      return `<button class="espCard ${lib ? '' : 'trav'} ${oculto ? 'oculto' : ''}" data-esp="${F.id}" style="--cor:${T.cor}" ${lib ? '' : 'aria-disabled="true"'}>
        <span class="espIc">${oculto ? '❓' : lib ? T.icone : '🔒'}</span><b>${oculto ? 'Fase secreta' : F.nome}</b><small>${oculto ? 'Descubra como liberar' : T.nome}</small>
        <span class="espRodape">${lib ? medalhaHtml(est, 30) : `<em>${oculto ? '???' : textoReq(F)}</em>`}</span></button>`; }).join('');
    const ab = ESPECIAIS.filter(F => liberada(F.id)).length;
    return `<section class="secEsp"><h3 class="t contorno">Fases especiais <small>${ab}/${ESPECIAIS.length}</small></h3><p>Bônus, segredos, desafios e chefes extras. Cada uma libera recompensas e personagens.</p><div class="gradeEsp">${cards}</div></section>`;
  }
  const dicaSecreta = id => { const F = FASE(id), r = F.req || {}; const c = r.conq && CONQUISTAS.find(x => x.id === r.conq); return c ? `Pista: ${c.desc.replace(' (Revela uma fase secreta!)', '')}` : textoReq(F); };

  root.RRMeta = { missoes, MED_SVG, iniciar, evento, conquistas, registrarFase, derrota, liberada, novasLiberacoes, textoReq, dicaSecreta, medalhaHtml, nomeMedalha, renderPremios, abrirAba, htmlEspeciais, missoes, HEROIS, retratoUrl, CONQUISTAS, fmtT, fmtN };
})(window);
