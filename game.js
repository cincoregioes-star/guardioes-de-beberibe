/* ================= CONFIGURAÇÃO ================= */
const SAVE_KEY = 'guardioes_beberibe_v1';
const { ILHAS, FASES, ESPECIAIS, TIPOS, INICIO, QTD, ilhaDe, ilhaDeFase, FASE } = RRFases;
RRConst.aplicar(ILHAS, QTD, INICIO);            // uma construção dourada por fase; a última de cada distrito é a ponte
const NI = ILHAS.length, NF = FASES.length;
const FINAL1 = NF - 1, FINAL2 = -1;                 // fim da Parte 1 (Grande Troll) e fim do jogo (Troll Supremo)
const ARTE_IMG = i => (window.RR_ILHAS_PROPRIAS || []).includes(i + 1) ? i : ARTE(i);
const CENARIO_IMG = i => (window.RR_CENARIOS || []).includes(i + 1) ? i : i >= 6 ? i % 6 : ARTE(i);
const ARTE = i => ILHAS[i].art !== undefined ? ILHAS[i].art : i; // ilhas novas reutilizam a arte de uma ilha original
const { PECAS, COR_PARTICULA, makeSprites, TROLL, HEROI, castelo, MURO, NUVENS, ilha: ilhaSVG, predio, IC, IMG } = RRArte;
IC.aviao = s => `<img src="${IMG('ui/aviao')}" width="${s}" height="${s}" alt="" style="object-fit:contain">`;
IC.aviaoSvg = s => `<svg viewBox="0 0 48 48" width="${s}" height="${s}"><path d="M3 22 L45 5 L33 42 L23 29 Z" fill="#ffffff" stroke="#1f5fbf" stroke-width="2.6" stroke-linejoin="round"/><path d="M45 5 L23 29 L21 41 L28 33" fill="#cfe6ff" stroke="#1f5fbf" stroke-width="2.6" stroke-linejoin="round"/><path d="M3 22 L23 29" stroke="#1f5fbf" stroke-width="2"/><circle cx="10" cy="38" r="6" fill="#2b2b38" stroke="#000" stroke-width="1.5"/><path d="M13 33 L16 29" stroke="#ff9a2f" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="28" r="2" fill="#ffd23f"/></svg>`;
const $ = id => document.getElementById(id);
const VIDA_MS = 30 * 60 * 1000;
const ELOGIOS = ['Boa!', 'Muito bem!', 'Incrível!', 'Que equipe!', 'Arretado!', 'Guardião em ação!', 'Excelente!'];
const LOJA = [
  { k: 'foguete', nome: 'Foguete', d: 'Começa a fase com um foguete no tabuleiro.', preco: 150, sp: 'rh' },
  { k: 'dinamite', nome: 'Dinamite', d: 'Começa a fase com uma dinamite no tabuleiro.', preco: 200, sp: 'din' },
  { k: 'bola', nome: 'Bola da Amizade', d: 'Começa a fase com uma Bola da Amizade.', preco: 250, sp: 'ball' },
  { k: 'martelo', nome: 'Martelo', d: 'Quebra uma peça ou obstáculo, sem gastar jogada.', preco: 200 },
  { k: 'ariete', nome: 'Aríete', d: 'Limpa uma linha inteira, sem gastar jogada.', preco: 250 },
  { k: 'broca', nome: 'Broca', d: 'Limpa uma coluna inteira, sem gastar jogada.', preco: 250 },
  { k: 'varinha', nome: 'Varinha Mágica', d: 'Cria 3 peças especiais no tabuleiro.', preco: 300 },
  { k: 'aviao', nome: 'Avião de Papel', d: 'Solta 3 bombas no tabuleiro, de preferência nos obstáculos, sem gastar jogada.', preco: 350 }
];
/* os reforços vão sendo apresentados pelo Mestre Ravi: a partir de qual fase cada um aparece */
const REF_FASE = { foguete: 3, dinamite: 11, bola: 21, martelo: 6, ariete: 16, broca: 31, varinha: 41, aviao: 51 };
const refLiberado = k => S.prog >= (REF_FASE[k] || 1) - 1;
const NOMES_REF = { aviao: 'Avião de Papel', foguete: 'Foguete', dinamite: 'Dinamite', bola: 'Bola da Amizade', martelo: 'Martelo', ariete: 'Aríete', broca: 'Broca', varinha: 'Varinha Mágica' };

/* ================= PROGRESSO ================= */
const novo = () => ({ prog: 0, vidas: 5, vidaTs: 0, moedas: 500, cristais: 0, inv: { foguete: 2, dinamite: 2, bola: 1, martelo: 2, ariete: 1, broca: 1, varinha: 1, aviao: 1 }, cons: ILHAS.map(() => [0, 0, 0]), bau: ILHAS.map(() => 0), streak: 0, som: 1, musica: 1, voz: 1, amb: 1, mudo: 0, volSom: 70, volMus: 50, volVoz: 80, volAmb: 35, esp: {}, rec: {}, hist: [], conq: {}, cont: {}, caps: {}, herois: { leo: 1 }, heroi: 'leo', chefes: {}, inimigos: { troll: 1 }, est: {}, chaves: 0, passe: 0, vista: 0, cert: '', cenas: {} });
let S;
try { S = Object.assign(novo(), JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch (e) { S = novo(); }
while (S.cons.length < ILHAS.length) S.cons.push([]);
S.obraPend = null;
/* as construções aparecem sozinhas: cada fase vencida ergue a construção do seu lugar (a que está sendo erguida agora fica de fora até a obra terminar) */
/* as construções são pagas com joias: vencer a fase LIBERA o lugar, e o jogador toca no balão de preço para erguer (a ponte sobe sozinha na última fase da ilha) */
S.erg = S.erg || {};
const ehPonte = (i, k) => ILHAS[i].cons[k] && ILHAS[i].cons[k][3] === 'ponte';
const venceu = (i, k) => INICIO[i] + k < S.prog;
if (S.ergV !== 1) { S.ergV = 1; ILHAS.forEach((I, i) => I.cons.forEach((c, k) => { if (venceu(i, k)) S.erg[i + '_' + k] = 1; })); }   // jogos salvos antes: o que já estava de pé continua de pé
const sincCons = () => ILHAS.forEach((I, i) => { S.cons[i] = I.cons.map((c, k) => (venceu(i, k) && (ehPonte(i, k) || S.erg[i + '_' + k]) && !(S.obraPend && S.obraPend[0] === i && S.obraPend[1] === k)) ? 1 : 0); });
const precoCons = (i, k) => 2 + Math.floor(k * .6) + Math.floor(i / 5);
window.RR_ESTADO = i => ({ lib: ILHAS[i].cons.map((c, k) => !ehPonte(i, k) && venceu(i, k) && !S.erg[i + '_' + k]), preco: k => precoCons(i, k), prox: ILHAS[i].cons.findIndex((c, k) => !venceu(i, k) && !ehPonte(i, k)) });
sincCons();
if (S.xpV !== 2) { S.xpV = 2; S.xp = S.prog + ILHAS.filter((_, i) => i < ILHAS.length - 1 && S.prog >= INICIO[i] + QTD[i]).length; S.titulo = undefined; }
while (S.bau.length < ILHAS.length) S.bau.push(0);
S.cenas = S.cenas || {};
const guardar = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } };
function regenVidas() {
  if (S.vidas >= 5) { S.vidas = 5; return; }
  const ganho = Math.floor((Date.now() - S.vidaTs) / VIDA_MS);
  if (ganho > 0) { S.vidas = Math.min(5, S.vidas + ganho); S.vidaTs += ganho * VIDA_MS; guardar(); }
}
function perderVida() { regenVidas(); if (S.vidas >= 5) S.vidaTs = Date.now(); S.vidas = Math.max(0, S.vidas - 1); S.streak = 0; guardar(); relDerrota(); }
function tempoVida() { const ms = VIDA_MS - (Date.now() - S.vidaTs) % VIDA_MS; const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; return `${m}:${String(s).padStart(2, '0')}`; }

/* ================= SPRITES ================= */
let SP = {}, SPpx = 0;
const URL_IC = RRArte.URL_IC;
const urlTroll = IMG('personagens/troll-retrato');
const chefeN = F => F && F.chefeIlha !== undefined && (window.RR_CHEFES || []).includes(F.chefeIlha + 1) ? F.chefeIlha + 1 : 0;
const IMG_TGIG = new Image(); IMG_TGIG.src = IMG('ui/troll-gigante');
const IMG_CARTA = new Image(); IMG_CARTA.src = IMG('ui/carta');
const IMG_TPEQ = new Image(); IMG_TPEQ.src = IMG('ui/trollzinho');
/* carta de amizade desenhada uma vez num canvas */
const CARTA_CV = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.translate(64, 66); x.rotate(-.12);
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.roundRect(-46, -28, 96, 66, 10); x.fill();
  const g = x.createLinearGradient(0, -34, 0, 34); g.addColorStop(0, '#fffdf4'); g.addColorStop(1, '#ffe2b8');
  x.fillStyle = g; x.strokeStyle = '#b8742a'; x.lineWidth = 4; x.beginPath(); x.roundRect(-50, -34, 100, 68, 10); x.fill(); x.stroke();
  x.strokeStyle = '#d99a4e'; x.lineWidth = 3; x.beginPath(); x.moveTo(-48, -30); x.lineTo(0, 6); x.lineTo(48, -30); x.stroke();
  x.beginPath(); x.moveTo(-48, 30); x.lineTo(-14, 0); x.moveTo(48, 30); x.lineTo(14, 0); x.stroke();
  x.fillStyle = '#ff3b5c'; x.strokeStyle = '#8a0f24'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 22); x.bezierCurveTo(-26, 4, -16, -16, 0, -6); x.bezierCurveTo(16, -16, 26, 4, 0, 22); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(-7, -4, 4, 2.5, -.6, 0, 6.29); x.fill();
  return c;
})();
const URL_CARTA = IMG('ui/carta');
const ILHA_M = [5, 6, 7]; // Vale, Porto, Castelo: masculino
const artI = (i, f, m) => ILHA_M.includes(i) ? m : f;
function iconeMeta(g) {
  if (g.t === 'gigante') return `<img src="${IMG('ui/troll-gigante')}" alt="Troll Gigante" style="object-fit:contain">`;
  if (g.t === 'carta') return `<img src="${URL_CARTA}" alt="Cartas de amizade">`;
  if (g.t === 'cor') return `<img src="${URL_IC['p' + g.c]}" alt="${PECAS[g.c].nome}">`;
  if (g.t === 'caixa') return `<img src="${URL_IC.caixa1}" alt="Caixas de fofoca">`;
  if (g.t === 'celular') return `<img src="${URL_IC.celular2}" alt="Celulares tóxicos">`;
  if (g.t === 'corrente') return `<img src="${URL_IC.corrente}" alt="Correntes do silêncio">`;
  if (g.t === 'gelo') return `<img src="${URL_IC.gelo3}" alt="Blocos de gelo">`;
  if (g.t === 'fogo') return `<img src="${URL_IC.fogo}" alt="Fogos da raiva">`;
  if (g.t === 'viral') return `<img src="${URL_IC.celular1}" alt="Celulares que se multiplicam" style="filter:drop-shadow(0 0 4px #ff3b5c)">`;
  if (window.RR_OB_INFO && RR_OB_INFO[g.t]) return `<img src="${URL_IC[RR_OB_INFO[g.t].k]}" alt="${RR_OB_INFO[g.t].nome}" style="object-fit:contain">`;
  if (g.t === 'torre') return `<img src="${IMG('predios/troll-torre')}" alt="Torres da Fofoca" style="object-fit:contain">`;
  return `<img src="${urlTroll}" alt="Troll do Esquecimento" style="border-radius:50%">`;
}
const NOME_META = { gigante: 'Troll Gigante e seus filhotes', carta: 'Cartas de amizade', gelo: 'Blocos de gelo', fogo: 'Fogos da raiva', viral: 'Celulares que se multiplicam', torre: 'Torres do Esquecimento (amigos presos)', caixa: 'Caixas do esquecimento', celular: 'Celulares da fofoca', corrente: 'Correntes do silêncio', troll: 'Troll do Esquecimento' };
if (window.RR_OB_INFO) for (const k in RR_OB_INFO) NOME_META[k] = RR_OB_INFO[k].nome;

/* ================= NAVEGAÇÃO ================= */
let telaAtual = 'sAbertura';
function mostrar(t) {
  document.querySelectorAll('.tela').forEach(e => e.classList.toggle('on', e.id === t));
  telaAtual = t;
  const reino = ['sReino', 'sMundo', 'sMapa', 'sPremios', 'sLoja'].includes(t);
  $('topo').classList.toggle('on', reino); $('nav').classList.toggle('on', reino);
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  if (t === 'sReino') renderReino();
  if (t === 'sMapa') renderMapa();
  if (t === 'sMundo') renderMundo();
  if (t === 'sPremios') RRMeta.renderPremios();
  if (t === 'sLoja') renderLoja();
  if (reino) { renderTopo(); tocarMusica('exploracao'); ambiente(null); }
  else if (t === 'sJogo') ambiente(null);
}
$('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.t !== telaAtual) { som('click'); RREfx.cobrir('fade', () => mostrar(b.dataset.t), { som: 'whoosh' }); } });
$('nvReino').innerHTML = `<img src="${IMG('ui/nav-reino')}" alt="">`;
$('nvMapa').innerHTML = `<img src="${IMG('ui/nav-fases')}" alt="">`;
$('nvMundo').innerHTML = `<img src="${IMG('ui/nav-mapa')}" alt="">`;
$('nvPremios').innerHTML = '<span class="trofeu">🏆</span>';
$('nvLoja').innerHTML = `<img src="${IMG('ui/nav-loja')}" alt="">`;
$('btConfig').innerHTML = `<img src="${IMG('ui/bt-config')}" alt="">`;
$('ilAnt').innerHTML = `<img src="${IMG('ui/seta-esq')}" alt="">`; $('ilProx').innerHTML = `<img src="${IMG('ui/seta-dir')}" alt="">`;

function renderTopo() {
  regenVidas();
  $('pVidas').innerHTML = `${IC.coracao(30)}${S.vidas}<small>${S.vidas >= 5 ? 'cheias' : tempoVida()}</small>`;
  $('pMoedas').innerHTML = `${IC.moeda(30)}${S.moedas}`;
  $('pCristais').innerHTML = `${IC.cristal(30)}${S.cristais}`;
}
setInterval(() => { if ($('topo').classList.contains('on')) renderTopo(); }, 1000);

/* ================= JANELAS ================= */
function janela(html, opts) {
  opts = opts || {};
  som('janela'); delete $('mCard').dataset.resp; $('mCard').innerHTML = (opts.rib ? `<div class="rib t ${opts.ribCor || ''}">${opts.rib}</div>` : '') + (opts.fechar !== false ? `<button class="x" data-a="fechar" aria-label="Fechar">✕</button>` : '') + html;
  $('mCard').classList.toggle('preCard', !!opts.pre); $('modal').classList.add('on'); caberJanela();
  $('mCard').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; som('click'); if (b.dataset.a === 'fechar') { fecharJanela(); opts.aoFechar && opts.aoFechar(); } else opts.acao && opts.acao(b.dataset.a, b); };
}
/* a janela inteira cabe na tela: se o conteúdo for mais alto que a tela, ela é reduzida em vez de rolar */
function caberJanela() {
  const c = $('mCard'); c.style.zoom = ''; c.style.maxHeight = 'none'; c.style.overflowY = 'visible';
  requestAnimationFrame(() => {
    const disp = innerHeight * .96, alt = c.offsetHeight;
    const z = Math.max(.55, Math.min(1, disp / alt));
    c.style.zoom = z < 1 ? z : ''; c.style.maxHeight = ''; c.style.overflowY = z <= .55 ? 'auto' : 'visible';
    if (z <= .55) c.style.maxHeight = (disp / z) + 'px';
  });
  [...c.querySelectorAll('img')].forEach(im => { if (!im.complete) im.addEventListener('load', () => { if ($('modal').classList.contains('on')) caberJanelaLeve(); }, { once: true }); });
}
let caberT; function caberJanelaLeve() { clearTimeout(caberT); caberT = setTimeout(caberJanela, 60); }
addEventListener('resize', () => { if ($('modal').classList.contains('on')) caberJanelaLeve(); });

/* ===== Contraste automático: todo texto escuro sem fundo claro dentro das janelas vira claro ===== */
function corrigirContraste() {
  const card = $('mCard'); if (!card) return;
  const lum = c => { const m = c.match(/[\d.]+/g).map(Number); return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; };
  const temFundo = (e) => {
    for (let p = e; p && p !== card.parentElement; p = p.parentElement) {
      if (p === card) return false;
      const s = getComputedStyle(p), a = (s.backgroundColor.match(/[\d.]+/g) || []).map(Number);
      if ((a.length > 3 ? a[3] > 0.45 : s.backgroundColor !== 'rgba(0, 0, 0, 0)') || s.backgroundImage !== 'none') return true;
    }
    return false;
  };
  card.querySelectorAll('*').forEach(e => {
    if (e.tagName === 'BUTTON' || e.closest('button') || e.tagName === 'IMG' || e.tagName === 'svg' || e.closest('svg') || e.closest('.preInner')) return;
    const tx = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!tx) return;
    const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (lum(cs.color) > 0.62 || temFundo(e)) return;
    e.style.setProperty('color', '#ffe9b0', 'important'); e.style.setProperty('text-shadow', '0 2px 0 #3a0d10', 'important');
  });
}
{ let t = 0; const ob = new MutationObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if ($('modal').classList.contains('on')) corrigirContraste(); }); });
  ob.observe($('mCard'), { childList: true, subtree: true }); ob.observe($('modal'), { attributes: true, attributeFilter: ['class'] }); }
function fecharJanela() { $('modal').classList.remove('on'); }
let toastT;
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); }

/* ================= ABERTURA ================= */
function fundoApp() { $('app').style.background = `url("${IMG('ui/' + (innerWidth > innerHeight ? 'fundo-pc' : 'fundo-cel'))}") center/cover no-repeat, linear-gradient(#3aa7f4, #5cc6f2 50%, #1f8fd6)`; }
fundoApp(); addEventListener('resize', fundoApp);
$('heroIlha').innerHTML = ilhaSVG(0, ILHAS[0], [1, 1, 1], null, true) + `<div class="tr" style="width:30%">${TROLL('100%')}</div>`;
$('pecasLinha').innerHTML = [0, 1, 2, 3, 4, 5].map((k, i) => `<img src="${URL_IC['p' + k]}" alt="${PECAS[k].nome}" style="animation-delay:${i * .15}s">`).join('');
const ehPC = () => (matchMedia('(pointer:fine)').matches || innerHeight <= 520) && innerWidth > innerHeight;
function telaCheia(ligar) {
  const d = document, el = d.documentElement;
  try {
    if (ligar === false || (ligar === undefined && d.fullscreenElement)) { if (d.fullscreenElement) d.exitFullscreen(); }
    else if (!d.fullscreenElement && el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).catch(() => { });
  } catch (e) { }
}
$('btJogar').onclick = () => {
  if (ehPC()) telaCheia(true); carregarSons(); S.vista = ilhaAtual();
  RREfx.intro(() => RREfx.cobrir('cortina', () => { mostrar('sReino'); }, { som: 'whoosh' }).then(() => { if (!S.cenas.inicio) historia('inicio'); }));
};
document.addEventListener('pointerdown', function primeira() { document.removeEventListener('pointerdown', primeira); if (telaAtual === 'sAbertura') tocarMusica('menu'); });

/* ================= REINO ================= */
const ponteFeita = i => { const k = ILHAS[i].cons.findIndex(c => c[3] === 'ponte'); return k < 0 || !!S.cons[i][k]; };   // a ponte é erguida sozinha ao vencer a última fase do distrito
const ilhaLiberada = i => S.prog >= INICIO[i] && (i === 0 || ponteFeita(i - 1));
/* estrelas do reino: cada tarefa construída dá estrelas e o título sobe */
const XP_TIPO = { predio: 1, ponte: 2 };
const TITULOS = [[0, 'Aprendiz'], [6, 'Ajudante'], [16, 'Colega Gentil'], [30, 'Amigo de Beberibe'], [48, 'Defensor'], [70, 'Protetor'], [95, 'Guardião do Lugar'], [122, 'Mediador da Paz'], [150, 'Embaixador de Beberibe'], [180, 'Mestre da Convivência'], [210, 'Lenda de Beberibe']];
const tituloDe = xp => { let t = 0; TITULOS.forEach((x, k) => { if (xp >= x[0]) t = k; }); return t; };
if (S.titulo === undefined) S.titulo = tituloDe(S.xp);
function ganharXp(n, depois) {
  S.xp += n; const t = tituloDe(S.xp); depois = depois || (() => { });
  if (t <= S.titulo) { guardar(); renderTopo(); if (telaAtual === 'sReino' && !obraRodando) renderReino(); depois(); return; }
  if (t > S.titulo) {
    S.titulo = t; S.moedas += 100; const r = ['foguete', 'dinamite', 'martelo', 'bola'][t % 4]; S.inv[r] = (S.inv[r] || 0) + 1; guardar();
    setTimeout(() => { som('festa-final'); janela(`<div class="estGrandes"><span class="on">★</span></div><h3>Novo título: ${TITULOS[t][1]}!</h3><p>Você já tem <b>${S.xp} estrelas</b>.</p><div class="premio"><span>${IC.moeda(30)}+100</span></div><p>+1 ${NOMES_REF[r]} de presente</p><div class="botoes"><button class="btn" data-a="fechar">Continuar</button></div>`, { rib: 'Subiu de nível!', ribCor: 'verde', aoFechar: () => { renderTopo(); renderReino(); depois(); } }); }, 700);
  }
}
/* ilha para mostrar no reino: a da próxima fase, ou a anterior se a ponte ainda não foi construída */
/* quantos personagens do álbum aparecem na ilha: crescem conforme as fases da ilha são vencidas */
function genteIlha(i) {
  return 0; // os personagens não andam mais pela ilha: ficam fixos na faixa "guiaFase"
  const max = RRArte.maxGente ? RRArte.maxGente(ARTE(i)) : 0, feitas = Math.max(0, Math.min(QTD[i], S.prog - INICIO[i]));
  return Math.ceil(max * feitas / QTD[i]);
}

/* personagem fixo na tela (fora da ilha) com uma frase curta sobre o que ele faz na próxima fase */
const GUIAS = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim'];
const NOME_GUIA = { dandara: 'Dandara', nina: 'Nina', tico: 'Tico', henrique: 'Henrique', duda: 'Duda', joaquim: 'Joaquim', sheldon: 'Sheldon' };
const FRASE_GUIA = {
  dandara: n => `Vou conversar com os moradores sobre ${n}.`,
  nina: n => `Vou anotar as histórias que escutarmos sobre ${n}.`,
  tico: n => `Eu cuido da água e da natureza ao redor de ${n}.`,
  henrique: n => `Vou fotografar ${n} para o nosso Álbum.`,
  duda: n => `Eu conheço o caminho! Levo a turma até ${n}.`,
  joaquim: n => `Eu carrego as ferramentas para erguer ${n}.`,
  sheldon: n => `Au! Vou farejar o caminho até ${n}.`
};
function guiaFase(i, prox, cp) {
  if (S.prog >= NF) return '';
  const L = S.prog, f = FASES[L]; if (!f) return '';
  const ehChefe = L === INICIO[ilhaDe(L)] + QTD[ilhaDe(L)] - 1, q = L % 8 === 5 ? 'sheldon' : GUIAS[L % 6];
  const nome = (cp && cp[3] !== 'ponte' ? cp[0] : f.nome) || f.nome;
  const msg = ehChefe ? `Hoje é o chefe: ${f.nome}! Vamos todos juntos e com boosters.` : FRASE_GUIA[q](nome);
  return `<div class="guiaFase"><img src="${persSrc(q)}" alt="${NOME_GUIA[q]}"><div><b>${NOME_GUIA[q]}</b><span>${msg}</span></div></div>`;
}
function ilhaAtual() { const i = ilhaDe(Math.min(S.prog, NF - 1)); return ilhaLiberada(i) ? i : i - 1; }
function barraTitulo() {
  const t = S.titulo, prox = TITULOS[t + 1];
  const pct = prox ? 100 * (S.xp - TITULOS[t][0]) / (prox[0] - TITULOS[t][0]) : 100;
  return `<div class="titReino"><span class="estR">★</span><div class="tx"><b>${TITULOS[t][1]}</b><small>${prox ? `${S.xp} estrelas · faltam ${prox[0] - S.xp} para ${prox[1]}` : `${S.xp} estrelas · título máximo!`}</small><i><em style="width:${pct}%"></em></i></div></div>`;
}
const ilhaCompleta = i => S.prog >= INICIO[i] + QTD[i];
/* arrastar a ilha para os lados no celular, como no Royal Kingdom */
let cenaPan = 0, avisoObra = false;
(() => {
  const c = $('cena'); let x0 = null, p0 = 0;
  c.addEventListener('pointerdown', e => { x0 = e.clientX; p0 = cenaPan; });
  addEventListener('pointermove', e => {
    if (x0 == null) return; const im = c.querySelector('.ilhaImg'); if (!im) return;
    const lim = Math.max(0, (im.offsetWidth - c.clientWidth) / 2);
    cenaPan = Math.max(-lim, Math.min(lim, p0 + e.clientX - x0)); c.style.setProperty('--pan', cenaPan + 'px');
  });
  addEventListener('pointerup', () => { x0 = null; });
  // tocar numa construção pronta mostra o que ela é; as da rede de proteção dizem onde pedir ajuda
  let xd = 0;
  c.addEventListener('pointerdown', e => { xd = e.clientX; }, true);
  c.addEventListener('click', e => {
    if (Math.abs(e.clientX - xd) > 8 || obraRodando) return;
    const el = e.target.closest('.lote.pronto'); if (!el) return;
    const I = ILHAS[S.vista], k = +el.dataset.k; if (!I || isNaN(k) || !I.cons[k]) return;
    cartaoLugar(I.cons[k]);
  });
})();
/* o que cada lugar do reino ensina; os marcados com rede: true são lugares onde se pode pedir ajuda */
const LUGARES = {
  'Pátio Acolhedor': ['No pátio, ninguém fica sozinho. Chame quem está de lado para brincar junto.'],
  'Biblioteca': ['Ler histórias de outras pessoas ajuda a entender o que elas sentem.'],
  'Mural do Respeito': ['No mural, a turma escreve os combinados de convivência e as mensagens de respeito.'],
  'Praça das Culturas': ['Cada pessoa tem seu jeito, sua cor, sua fé e seu sotaque. A diferença é o que deixa a praça bonita.'],
  'Ponto de Ônibus': ['No caminho da escola também vale o respeito. Se vir alguém sendo humilhado, avise um adulto.'],
  'Centro Comunitário': ['No bairro também há quem ajude: o CRAS, o Conselho Tutelar e os serviços de saúde atendem crianças, adolescentes e famílias.', true],
  'Quadra': ['Na quadra, todo mundo joga. Ninguém é escolhido por último sob risadas.'],
  'Vestiário': ['Mexer nas coisas dos colegas de propósito também é bullying.'],
  'Arquibancada': ['Torcer é apoiar o seu time, não xingar o outro.'],
  'Torre de Sinal Seguro': ['Antes de postar, pense: é verdade? É gentil? É necessário?'],
  'Praça Wi-Fi': ['Senha não se empresta, nem para o melhor amigo.'],
  'Central de Ajuda': ['Sofreu ataque na internet? Não responda, guarde prints, bloqueie, denuncie na plataforma e mostre a um adulto. O Disque 100 recebe denúncias de violência contra crianças e adolescentes.', true],
  'Arena Gamer': ['Errar uma jogada faz parte. Xingar quem erra, não.'],
  'Laboratório de Informática': ['Cidadania digital: respeitar, proteger dados e defender quem é atacado.'],
  'Torre da Privacidade': ['Fotos e vídeos de alguém só podem ser compartilhados com a permissão da pessoa.'],
  'Jardim do Cuidado': ['Isolamento, tristeza e medo de ir à escola podem ser sinais de bullying. Pergunte: está tudo bem?'],
  'Sala de Escuta': ['Falar sobre o que sente ajuda. Procure um professor, a coordenação ou outro adulto de confiança da escola.', true],
  'Ponte da Amizade': ['Empatia é atravessar a ponte e tentar sentir o que o outro sente.'],
  'Farol da Proteção': ['O farol lembra: ninguém precisa enfrentar o bullying sozinho. Pedir ajuda é coragem.', true],
  'Sala da Coordenação': ['Aqui você pode pedir ajuda. A coordenação escuta, registra e chama a família quando é preciso.', true],
  'Casa da Família': ['Conte em casa o que está acontecendo. A família pode procurar a escola junto com você.', true],
  'Secretaria de Educação': ['A Secretaria de Educação acompanha todas as escolas do projeto e apoia professores, alunos e famílias.', true],
  'Árvore da Paz': ['Cultura de paz é escolher o diálogo e o respeito todos os dias.'],
  'Anfiteatro do Diálogo': ['Nas rodas de conversa, a turma fala dos conflitos e combina como reparar o que machucou.'],
  'Castelo do Respeito': ['Uma escola sem bullying é construída por todos: estudantes, professores, funcionários e famílias.'],
  'Horta Pedagógica': ['Na horta, a turma planta, cuida e colhe junto. Cuidar da terra também ensina a cuidar uns dos outros.'],
  'Pomar de Frutas': ['Cada árvore dá um fruto diferente, e todas fazem o pomar ficar completo.'],
  'Pés de Tomate-Cereja': ['Tomate-cereja cresce melhor amarrado na estaca: apoio faz a diferença, nas plantas e nas pessoas.']
};
function cartaoLugar(c) {
  const L = LUGARES[c[0]] || [c[3] === 'ponte' ? 'A ponte dourada liga este distrito ao próximo. Ela se ergue quando você vence a última fase.' : `Construída por você ao vencer a Fase ${c[4] + 1}. Mais uma parte de Morro Branco de pé!`];
  janela(`<h3>${c[0]}</h3>${L[1] ? '<p style="display:inline-block;background:#1f8a4c;color:#fff;font-weight:900;border-radius:12px;padding:3px 12px;margin:0 0 6px">🛟 Rede de proteção: aqui você pode pedir ajuda</p>' : ''}<p>${L[0]}</p><div class="botoes"><button class="btn" data-a="fechar">Ok</button></div>`, { rib: L[1] ? 'Pedir ajuda' : 'Guardiões de Beberibe', ribCor: L[1] ? 'verde' : '' });
}
function ajustarCena() {
  const c = $('cena'), im = c.querySelector('.ilhaImg'); if (!im) return;
  if (!matchMedia('(min-aspect-ratio:5/4)').matches) { im.style.width = im.style.height = im.style.top = ''; return; }
  const placa = document.querySelector('#sReino .navIlha'), nav = $('nav');
  const topo = placa ? placa.getBoundingClientRect().bottom - c.getBoundingClientRect().top + 4 : 150;
  const baixo = c.clientHeight - (nav ? nav.offsetHeight : 80);
  // a terra da ilha ocupa mais ou menos de 9% a 86% da altura da imagem
  let h = (baixo - topo) / .77, w = h * 1280 / 714;
  if (w > c.clientWidth) { w = c.clientWidth; h = w * 714 / 1280; }
  im.style.width = w + 'px'; im.style.height = h + 'px';
  im.style.top = (topo - h * .09 + h / 2) + 'px';
}
addEventListener('resize', () => { if (telaAtual === 'sReino') ajustarCena(); });
function renderReino() {
  sincCons();
  renderBtPasse(); renderBtRel(); renderColEv(); iconeVolume();
  const i = S.vista, I = ILHAS[i];
  $('rNome').textContent = I.nome; $('rTema').textContent = `Ilha ${i + 1} de ${NI} · ${I.tema}`;
  $('ilAnt').disabled = i === 0; $('ilProx').disabled = i === NI - 1 || !ilhaLiberada(i + 1);
  $('cena').innerHTML = `<div class="fundoBlur" style="background-image:url('${IMG('ilhas/ilha-' + (ARTE_IMG(i) + 1))}')${ILHAS[i].matiz && !(window.RR_ILHAS_PROPRIAS || []).includes(i + 1) ? `;filter:hue-rotate(${ILHAS[i].matiz}deg)` : ''}"></div>` + ilhaSVG(i, I, S.cons[i], null, false, genteIlha(i));
  cenaPan = 0; $('cena').style.setProperty('--pan', '0px'); ajustarCena();
  const feitasC = S.cons[i].filter(Boolean).length, nC = I.cons.length;
  const est = RR_ESTADO(i), libK = est.lib.indexOf(true), prox = libK >= 0 ? libK : S.cons[i].indexOf(0), cp = prox >= 0 ? I.cons[prox] : null;
  const pontos = I.cons.map((c, k) => `<i class="${S.cons[i][k] ? 'on' : ''} ${c[3] === 'ponte' ? 'pt' : ''}"></i>`).join('');
  let h = barraTitulo();
  h += `<div class="proxCons"><img class="miniCons" src="${cp ? RRConst.url(cp, IMG) : IMG('decor/ponte')}" alt=""><div class="nm"><small>${cp ? (libK >= 0 ? 'Liberada! Toque no balão' : cp[3] === 'ponte' ? 'Última fase: a ponte do distrito' : 'Próxima construção') : 'Distrito completo!'}</small><b>${cp ? cp[0] : 'Todas as construções erguidas'}</b><span class="venca">${cp ? (libK >= 0 ? `Custa <u>${precoCons(i, libK)} joias</u> para erguer` : `Vença a <u>Fase ${INICIO[i] + prox + 1}</u> para erguer`) : `${feitasC} de ${nC} construções douradas`}</span></div></div><div class="pontosCons" aria-label="${feitasC} de ${nC} construções">${pontos}</div>${guiaFase(i, prox, cp)}`;
  $('tarefas').innerHTML = h;
  $('btFase').textContent = S.prog >= NF ? 'Jogo concluído!' : `Fase ${S.prog + 1}`;
}
$('ilAnt').onclick = () => { som('click'); S.vista = Math.max(0, S.vista - 1); renderReino(); };
$('ilProx').onclick = () => { som('click'); S.vista = Math.min(NI - 1, S.vista + 1); renderReino(); };
/* ===== obra animada na ilha: andaimes, poeira, sons de ferramentas, e o prédio surgindo ===== */
let obraRodando = false;
const OBRA_ETAPAS = ['base/obra/obra-1', 'base/obra/obra-2', 'base/obra/obra-3', 'base/obra/obra-4', 'base/obra/obra-5', 'base/obra/obra-6', 'base/obra/obra-7', 'base/obra/obra-8']; // etapas assentadas no chão (sem o bloco de terra) // imagens opcionais do Flow (se não existirem, usa o andaime)
const SONS_OBRA = ['martelada', 'serrote', 'martelada', 'furadeira', 'martelada', 'serrote', 'furadeira', 'martelada'];
OBRA_ETAPAS.forEach(n => { const im = new Image(); im.src = IMG(n); });
function animarObra(i, k, fim) {
  obraRodando = true;
  const c = ILHAS[i].cons[k], cena = $('cena'), im = cena.querySelector('.ilhaImg'), R = RRArte, art = ARTE(i), ponte = c[3] === 'ponte';
  $('sReino').classList.add('obrando');
  const sp = ponte ? null : R.spotCons(art, k), pPonte = ponte && R.PONTES ? R.PONTES[art] : null;
  const p = sp ? [sp[0], sp[1]] : pPonte || [50, 45];
  const q = sp ? R.posBase(p, sp[2] * .9) : R.posBase([pPonte[0] - 4, pPonte[1] + 1], 9);
  // aproxima a câmera desse terreno
  im.style.transition = 'transform .7s ease'; im.style.transformOrigin = `${p[0]}% ${p[1]}%`;
  im.style.transform = `translate(calc(-50% + var(--pan,0px)),-50%) scale(1.45)`;
  const alvo = im.querySelector(`.lote.obra[data-k="${k}"]`); if (alvo) alvo.style.visibility = 'hidden';
  const fx = document.createElement('div'); fx.className = 'obraFx';
  fx.style.cssText = `left:${q.l}%;top:${q.t}%;width:${q.w}%;aspect-ratio:${1 / R.OBRA_RAZAO};z-index:${Math.round(p[1]) + 1}`;
  fx.innerHTML = `<img class="oEt" src="${IMG('base/predios/construcao')}" alt="">`;
  im.appendChild(fx);
  const info = document.createElement('div'); info.className = 'obraInfo';
  info.innerHTML = `<b class="oNome">${c[0]}</b>`; setTimeout(() => { info.classList.add('sai'); }, 3000);  // só o nome, por 3 segundos
  cena.appendChild(info);
  const et = fx.querySelector('.oEt');
  let n = 0; const total = 8; et.src = IMG(OBRA_ETAPAS[0]);
  const passo = () => {
    n++;
    som(SONS_OBRA[n % SONS_OBRA.length]);
    const src = IMG(OBRA_ETAPAS[Math.min(OBRA_ETAPAS.length - 1, n - 1)]);
    const teste = new Image(); teste.onload = () => { et.src = src; }; teste.src = src;
    et.classList.remove('bate'); void et.offsetWidth; et.classList.add('bate');
    for (let p = 0; p < 4; p++) { const d = document.createElement('span'); d.className = 'poeira'; d.style.left = (20 + Math.random() * 60) + '%'; d.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px'); fx.appendChild(d); setTimeout(() => d.remove(), 900); }
    if (n < total) setTimeout(passo, 520); else setTimeout(pronto, 450);
  };
  const pronto = () => {
    som('construir'); setTimeout(() => som('estrela'), 250);
    fx.classList.add('flash', 'dourado');
    // a construção dourada surge no lugar da obra
    const q2 = ponte ? R.posPonte(pPonte) : R.posCons(sp, c);
    et.src = RRConst.url(c, IMG);
    fx.style.left = q2.l + '%'; fx.style.top = q2.t + '%'; fx.style.width = q2.w + '%'; fx.style.aspectRatio = ponte ? (768 / 283) : '120/130';
    et.classList.remove('bate'); et.classList.add('surge');
    for (let p = 0; p < 18; p++) { const d = document.createElement('span'); d.className = 'brilho'; const a = p / 18 * 6.28, r0 = fx.offsetWidth * .75; d.style.setProperty('--dx', Math.cos(a) * r0 + 'px'); d.style.setProperty('--dy', Math.sin(a) * r0 + 'px'); fx.appendChild(d); }
    setTimeout(() => {
      fx.classList.add('sai'); info.classList.add('sai'); im.style.transform = '';
      setTimeout(() => {
        fx.remove(); info.remove(); im.style.transition = ''; im.style.transformOrigin = ''; $('sReino').classList.remove('obrando');
        obraRodando = false; fim && fim();
      }, 650);
    }, 1700);
  };
  setTimeout(passo, 650);
}
/* depois de vencer uma fase pela primeira vez: a construção do lugar dela é erguida sozinha */

/* tocar no balão de preço: paga em joias e a obra começa */
function comprarCons(i, k) {
  if (obraRodando || S.erg[i + '_' + k]) return;
  const c = ILHAS[i].cons[k], p = precoCons(i, k);
  if (S.cristais < p) { som('erro'); toast(`Faltam ${p - S.cristais} joias para erguer ${c[0]}. Vença fases para ganhar mais!`); return; }
  S.cristais -= p; S.erg[i + '_' + k] = 1; S.obraPend = [i, k]; S.compraManual = 1; som('moeda'); guardar(); renderTopo(); sincCons(); renderReino();
  rodarObraPendente(null);
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.balao'); if (b) { e.stopPropagation(); comprarCons(+b.dataset.i, +b.dataset.k); } }, true);
function todasErguidas(i) { return ILHAS[i].cons.every((c, k) => ehPonte(i, k) || S.erg[i + '_' + k]); }
function rodarObraPendente(seguir) {
  const o = S.obraPend; if (!o) { seguir && seguir(); return; }
  const [i, k] = o, I = ILHAS[i], c = I.cons[k];
  S.vista = i; renderReino();
  setTimeout(() => animarObra(i, k, () => {
    S.obraPend = null; sincCons(); guardar();
    toast(c[3] === 'ponte' ? `Ponte Dourada pronta! ${ILHAS[i + 1] ? ILHAS[i + 1].nome + ' liberada.' : ''}` : `${c[0]} pronto!`);
    if (i === NI - 1 && S.cons[i].every(Boolean)) { festaFogos(40); }
    S.vista = S.compraManual ? i : ilhaAtual(); S.compraManual = 0; renderTopo(); renderReino();
    S.fest = S.fest || {}; const festa = !S.fest[i] && c[3] !== 'ponte' && todasErguidas(i); if (festa) S.fest[i] = 1;
    const fimIlha = c[3] === 'ponte' || (i === NI - 1 && S.cons[i].every(Boolean));
    ganharXp(XP_TIPO[c[3]] || 1, () => { const f2 = () => fimIlha ? abrirBau(i, seguir) : seguir && seguir(); if (festa) { guardar(); setTimeout(() => historia('fest' + i, f2), 600); } else f2(); });
  }), 500);
}
function abrirBau(i, depois) {
  if (S.bau[i]) { depois && depois(); return; }
  S.bau[i] = 1; S.moedas += 200; S.inv.foguete++; S.inv.dinamite++; S.inv.martelo++; guardar(); som('bau');
  const novas = RRMeta.conquistas();
  janela(`<h3>Baú ${artI(i, 'da', 'do')} ${ILHAS[i].nome}</h3><div class="premio"><span>${IC.moeda(30)}+200</span></div><p>+1 Foguete · +1 Dinamite · +1 Martelo</p>
    <p><b>${i === NI - 1 ? 'Você reconstruiu Beberibe! Abra o Álbum para cumprir as missões.' : 'Distrito reconstruído! Todas as construções douradas estão de pé.'}</b></p>${novas.length ? htmlNovasConquistas(novas) : ''}
    <div class="botoes"><button class="btn" data-a="fechar">Continuar</button></div>`, { rib: 'Baú aberto!', ribCor: 'verde', aoFechar: () => { renderTopo(); renderReino(); depois ? depois() : anunciarLiberacoes(); } });
  if (novas.length) setTimeout(() => som('levelup'), 500);
}
$('btFase').onclick = () => {
  som('click'); if (S.prog >= NF) { certificado(); return; }
  const i = ilhaDe(S.prog);
  if (!ilhaLiberada(i)) { S.vista = i - 1; renderReino(); toast('Conclua o distrito anterior para seguir!'); return; }
  preFase(S.prog);
};

/* ================= MAPA ================= */
let mapaIlha = null;
function renderMapa() {
  sincCons();
  let h = RRMeta.htmlEspeciais();
  ILHAS.forEach((I, i) => {
    const lib = ilhaLiberada(i);
    const nos = Array.from({ length: QTD[i] }, (_, k) => {
      const L = INICIO[i] + k, troll = !!FASES[L].troll;
      const cls = L < S.prog ? 'feito' : L === S.prog && lib ? 'atual' : '';
      const ne = (S.est || {})[L] || 0, estr = L < S.prog ? `<span class="estNo">${'★'.repeat(ne)}<i>${'★'.repeat(3 - ne)}</i></span>` : '';
      return `<button class="no ${cls} ${troll ? 'troll' : ''} ${FASES[L].dif === 2 ? 'sdif' : FASES[L].dif ? 'dif' : ''}" data-l="${L}" ${L > S.prog || !lib ? 'disabled' : ''} aria-label="Fase ${L + 1}${troll ? ' contra o Troll' : ''}${ne ? `, ${ne} estrela${ne > 1 ? 's' : ''}` : ''}">${L + 1}${FASES[L].bcd ? `<img class="bmb" src="${IMG('obstaculos/ob_bomba')}" alt="Bomba com contagem regressiva">` : ''}${estr}</button>`;
    }).join('');
    const lado = i % 2 ? 'dir' : 'esq';
    const aviso = lib ? '' : `Conclua ${artI(i - 1, 'a', 'o')} ${ILHAS[i - 1].nome}`;
    h += `<section class="secIlha ${lado} ${lib ? '' : 'fechada'}" id="secIlha${i}" style="--c1:${I.ceu[0]}">
      <div class="rotIlha t">${i + 1}. ${I.nome}</div>
      <div class="ilhaMapa" data-ilha="${i}">${ilhaSVG(i, I, S.cons[i], null, false, genteIlha(i))}${lib ? '' : `<div class="cadeadoMapa">${IC.cadeado(40)}<span>${aviso}</span></div>`}</div>
      <div class="nos">${nos}</div></section>`;
    if (i < NI - 1) {
      const pf = ponteFeita(i), k = I.cons.findIndex(c => c[3] === 'ponte');
      h += `<div class="ponteMapa ${lado} ${pf ? 'feita' : ''}" data-ponte="${i}"><img src="${IMG(pf ? 'decor/ponte' : 'decor/ponte-quebrada')}" alt="${I.cons[k][0]}${pf ? '' : ' (quebrada)'}"></div>`;
    }
  });
  $('listaIlhas').innerHTML = h;
  const ia = mapaIlha != null ? mapaIlha : ilhaAtual(); mapaIlha = null;
  $('ilhaChips').innerHTML = `<p>Escolha a ilha · toque numa fase já concluída para jogar de novo</p>` + ILHAS.map((I, i) => {
    const feitas = Array.from({ length: QTD[i] }, (_, k) => INICIO[i] + k < S.prog).filter(Boolean).length;
    return `<button data-ch="${i}" class="${ilhaLiberada(i) ? '' : 'fech'} ${i === ia ? 'on' : ''}" title="${I.nome}">${ilhaLiberada(i) ? '' : IC.cadeado(14)}Ilha ${i + 1} <small>${feitas}/${QTD[i]}</small></button>`;
  }).join('');
  irParaIlha(ia, false);
}
function irParaIlha(i, suave) {
  const alvo = $('secIlha' + i); if (!alvo) return;
  document.querySelectorAll('#ilhaChips button').forEach(b => b.classList.toggle('on', +b.dataset.ch === i));
  requestAnimationFrame(() => { const m = $('sMapa'), ch = $('ilhaChips'); m.scrollTo({ top: Math.max(0, alvo.offsetTop - ch.offsetHeight - 125), behavior: suave ? 'smooth' : 'auto' }); });
}
$('ilhaChips').onclick = e => { const b = e.target.closest('[data-ch]'); if (b) { som('click'); irParaIlha(+b.dataset.ch, true); } };
$('listaIlhas').onclick = e => {
  const esp = e.target.closest('[data-esp]'); if (esp) { som('click'); const id = esp.dataset.esp; if (RRMeta.liberada(id)) preFase(id); else { som('erro'); const F = FASE(id); toast(F.secreta ? RRMeta.dicaSecreta(id) : 'Para liberar: ' + RRMeta.textoReq(F)); } return; }
  const n = e.target.closest('.no'); if (n && !n.disabled) { som('click'); preFase(+n.dataset.l); return; }
  const pt = e.target.closest('[data-ponte]'); if (pt) { som('click'); S.vista = +pt.dataset.ponte; mostrar('sReino'); return; }
  const il = e.target.closest('[data-ilha]'); if (il) { som('click'); S.vista = +il.dataset.ilha; mostrar('sReino'); }
};


/* ================= MAPA DO REINO (mundo arrastável) ================= */
const MW = 1200, ESPACO = 212, MH = (NI - 1) * ESPACO + 480;
const POS_ILHA = Array.from({ length: NI }, (_, i) => [i % 2 ? 770 : 430, MH - 230 - i * ESPACO]);
const MAR_DECOR_BASE = [ // [imagem, x, y, largura, animação, espelhar] (um bloco se repete a cada 1950px)
  ['galeao', 1095, 1650, 210, 'navega', 0], ['jangada', 130, 1560, 150, 'navega', 1], ['tartaruga', 900, 1830, 120, 'nada', 0],
  ['corais', 115, 1860, 150, '', 0], ['polvo', 1090, 1330, 120, 'boia', 0], ['baleia', 125, 1150, 160, 'baleia', 0],
  ['golfinhos', 1080, 1010, 180, 'salta', 1], ['veleiro', 130, 720, 140, 'navega', 0], ['pesqueiro', 1080, 620, 165, 'navega', 1],
  ['ilhota', 120, 330, 160, '', 0], ['farol', 1095, 210, 150, '', 0], ['tartaruga', 320, 900, 95, 'nada', 1], ['golfinhos', 960, 1720, 130, 'salta', 0]];
const MAR_DECOR = []; for (let b = 0; b * 1950 < MH; b++) MAR_DECOR_BASE.forEach(([n, x, y, w, an, fl], k) => { const yy = MH - 1950 * (b + 1) + y; if (yy > 40 && yy < MH - 60) MAR_DECOR.push([n, x, yy, w, an, fl]); });
const BARCO_SVG = v => `<svg viewBox="0 0 60 60"><path d="M8 40 H52 L44 52 H16 Z" fill="#a0522d" stroke="#5a2d0c" stroke-width="2.5"/><path d="M30 8 V40" stroke="#5a2d0c" stroke-width="2.5"/><path d="M31 10 L48 36 H31 Z" fill="${v ? '#fff' : '#ffe9a8'}" stroke="#7a8aa0" stroke-width="2"/><path d="M29 14 L16 36 H29 Z" fill="${v ? '#ff6b81' : '#7cc4ff'}" stroke="#7a8aa0" stroke-width="2"/></svg>`;
const mv = { x: 0, y: 0, z: .7, ok: false };
// geometria da arte da ilha (imagem 1280x714): o topo da ilha é uma elipse
const ART_W = 400, ART_H = ART_W * 714 / 1280, ART_CY = .52, ILHA_RX = ART_W * .37, ILHA_RY = ART_H * .33;
function bordaIlha(cx, cy, ux, uy) { const r = 1 / Math.hypot(ux / ILHA_RX, uy / ILHA_RY); return [cx + ux * r, cy + uy * r]; }
function ponteEntre(i) {
  const [x1, y1] = POS_ILHA[i], [x2, y2] = POS_ILHA[i + 1];
  const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  const [ax, ay] = bordaIlha(x1, y1, ux, uy), [bx, by] = bordaIlha(x2, y2, -ux, -uy);
  const vao = Math.hypot(bx - ax, by - ay), entra = 34;            // o tabuleiro entra um pouco em cada ilha
  const w = (vao + entra * 2) / .72, hgt = Math.min(w, 420) * 283 / 768; // 72% da imagem é o tabuleiro; as pontas são os apoios de grama
  let ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
  const pf = ponteFeita(i);
  return `<div class="mPonte" style="left:${(ax + bx) / 2}px;top:${(ay + by) / 2}px;width:${w}px;height:${hgt}px;transform:translate(-50%,-58%) rotate(${ang}deg)"><img src="${IMG(pf ? 'decor/ponte' : 'decor/ponte-quebrada')}" alt="" style="width:100%;height:100%"></div>`;
}
function mundoAplicar() {
  const V = $('mundoVista'), w = V.clientWidth, h = V.clientHeight;
  const zmin = Math.min(w / MW, h / MH) * .96; mv.z = Math.min(1.4, Math.max(zmin, mv.z));
  const ww = MW * mv.z, hh = MH * mv.z;
  mv.x = ww <= w ? (w - ww) / 2 : Math.min(0, Math.max(w - ww, mv.x));
  mv.y = hh <= h ? (h - hh) / 2 : Math.min(0, Math.max(h - hh, mv.y));
  $('mundo').style.transform = `translate(${mv.x}px,${mv.y}px) scale(${mv.z})`;
}
function mundoCentrar(i, suave) {
  const V = $('mundoVista'), [cx, cy] = POS_ILHA[i];
  mv.x = V.clientWidth / 2 - cx * mv.z; mv.y = V.clientHeight / 2 - cy * mv.z;
  const m = $('mundo'); m.style.transition = suave ? 'transform .5s ease' : ''; mundoAplicar(); if (suave) setTimeout(() => m.style.transition = '', 520);
}
function mundoZoom(f, px, py) {
  const V = $('mundoVista'); if (px == null) { px = V.clientWidth / 2; py = V.clientHeight / 2; }
  const z0 = mv.z, z1 = Math.min(1.4, Math.max(.1, z0 * f));
  mv.x = px - (px - mv.x) * z1 / z0; mv.y = py - (py - mv.y) * z1 / z0; mv.z = z1; mundoAplicar();
}
function renderMundo() {
  sincCons();
  const atual = ilhaAtual();
  let h = `<div class="mar" style="width:${MW}px;height:${MH}px"></div>`;
  MAR_DECOR.forEach(([n, x, y, w, an, fl], k) => { h += `<div class="mDec ${an}" style="left:${x}px;top:${y}px;width:${w}px;animation-delay:-${k * 1.3}s"><img src="${IMG('mar/' + n)}" alt="" draggable="false" style="${fl ? 'transform:scaleX(-1)' : ''}"></div>`; });
  for (let i = 0; i < NI - 1; i++) h += ponteEntre(i);
  let totEst = 0, totFases = 0;
  ILHAS.forEach((I, i) => {
    const lib = ilhaLiberada(i), [x, y] = POS_ILHA[i];
    let feitas = 0, est = 0;
    for (let k = 0; k < QTD[i]; k++) { const L = INICIO[i] + k; if (L < S.prog) feitas++; est += (S.est || {})[L] || 0; }
    totEst += est; totFases += feitas;
    const completa = feitas === QTD[i];
    const aviso = lib ? '' : S.prog >= INICIO[i] ? 'Construa a ponte' : 'Bloqueada';
    h += `<div class="mIlha ${lib ? '' : 'fechada'} ${i === atual ? 'atual' : ''} ${completa ? 'completa' : ''}" data-mi="${i}" style="left:${x}px;top:${y - ART_H * ART_CY}px;--px:${i % 2 ? 95 : -95}px">
      <div class="arte">${ilhaSVG(i, I, S.cons[i], null, false, genteIlha(i))}${lib ? '' : `<div class="nevoa"></div><div class="cad">${IC.cadeado(54)}</div>`}</div>
      ${i === atual ? `<div class="voce"><img src="${IMG('personagens/dandara-retrato')}" alt=""><i>Você</i></div>` : ''}
      <div class="placa"><b>${i + 1}. ${I.nome}</b><span>${lib ? `<em style="font-style:normal">★ ${est}/${QTD[i] * 3}</em><em style="font-style:normal">Fases ${feitas}/${QTD[i]}</em>` : `${IC.cadeado(18)} ${aviso}`}</span></div>
    </div>`;
  });
  h += `${[0, 1, 2, 3, 4, 5].map(k => `<div class="mGaivotas ${k % 2 ? 'g2' : ''}" style="top:${560 + k * 900}px"><img src="${IMG('mar/gaivotas')}" alt="" draggable="false"></div>`).join('')}`;
  $('mundo').style.width = MW + 'px'; $('mundo').style.height = MH + 'px';
  $('mundo').innerHTML = h;
  const libs = ILHAS.filter((_, i) => ilhaLiberada(i)).length;
  $('mundoResumo').innerHTML = `Ilhas liberadas: ${libs}/${NI}<br>Fases: ${totFases}/${NF} · ★ ${totEst}/${NF * 3}`;
  const d = $('mundoDica'); d.style.opacity = 1; clearTimeout(d._t); d._t = setTimeout(() => d.style.opacity = 0, 4000);
  requestAnimationFrame(() => { const V = $('mundoVista'); if (!mv.ok) { mv.z = Math.min(1, Math.max(.55, V.clientWidth / 720)); mv.ok = true; } mundoCentrar(atual); });
}
(() => {
  const V = $('mundoVista'), pts = new Map(); let mov = 0, ini = null, pinch = null;
  V.addEventListener('pointerdown', e => { V.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); mov = 0; ini = [e.clientX, e.clientY, mv.x, mv.y];
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: mv.z }; } });
  V.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()], r = V.getBoundingClientRect(); const d = Math.hypot(a[0] - b[0], a[1] - b[1]); mundoZoom(pinch.z * d / pinch.d / mv.z, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); mov = 99; return; }
    const dx = e.clientX - ini[0], dy = e.clientY - ini[1]; mov = Math.max(mov, Math.hypot(dx, dy));
    if (mov > 6) { V.classList.add('arrastando'); mv.x = ini[2] + dx; mv.y = ini[3] + dy; mundoAplicar(); }
  });
  const fim = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (pts.size === 1) { const [p] = [...pts.values()]; ini = [p[0], p[1], mv.x, mv.y]; } V.classList.remove('arrastando');
    if (e.type === 'pointerup' && mov <= 6 && !pts.size) { const el = document.elementFromPoint(e.clientX, e.clientY), il = el && el.closest('[data-mi]'); if (il) { som('click'); S.vista = +il.dataset.mi; mapaIlha = +il.dataset.mi; mostrar('sMapa'); } } };
  V.addEventListener('pointerup', fim); V.addEventListener('pointercancel', fim);
  V.addEventListener('wheel', e => { e.preventDefault(); const r = V.getBoundingClientRect(); mundoZoom(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  $('mzMais').onclick = () => { som('click'); mundoZoom(1.25); };
  $('mzMenos').onclick = () => { som('click'); mundoZoom(1 / 1.25); };
  $('mzCentro').onclick = () => { som('click'); mundoCentrar(ilhaAtual(), true); };
  addEventListener('resize', () => { if (telaAtual === 'sMundo') mundoAplicar(); });
})();

/* ================= PRÊMIOS ================= */
$('premAbas').onclick = e => { const b = e.target.closest('[data-aba]'); if (b) { som('click'); RRMeta.abrirAba(b.dataset.aba); } };
$('premCorpo').onclick = e => {
  const b = e.target.closest('[data-heroi]'); if (!b || b.disabled) return;
  S.heroi = b.dataset.heroi; guardar(); som('coletar'); RRMeta.renderPremios(); toast(RRMeta.HEROIS[S.heroi].nome + ' vai com você nas fases!');
};

/* ================= LOJA ================= */
function renderLoja() {
  const ic = it => it.sp ? `<img src="${URL_IC[it.sp]}" alt="">` : IC[it.k](56).replace('<svg', '<svg class="ic"');
  $('loja').innerHTML = `<div class="item" style="grid-column:1/-1;flex-direction:row;text-align:left">${IC.coracao(56)}<div style="flex:1"><h4>Recarregar vidas</h4><p>Volte a ter 5 vidas agora.</p></div><button class="btn peq laranja" data-v="1" ${S.vidas >= 5 ? 'disabled' : ''}>${IC.moeda(18)} 500</button></div>` +
    `<h3 class="secLoja">${IC.cristal(26)} Loja de Joias</h3>` + JOIAS.map(it => `<div class="item joia"><span class="ic">${IC.cristal(52)}</span><h4>${it.nome}</h4><p>${it.d}</p><button class="btn peq ${S.cristais >= it.preco ? 'azul' : 'cinza'}" data-j="${it.k}">${IC.cristal(18)} ${it.preco}</button></div>`).join('') +
    `<h3 class="secLoja">${IC.moeda(26)} Loja de Moedas</h3>` + LOJA.map(it => `<div class="item">${ic(it)}<h4>${it.nome}</h4><p>${it.d}</p><span class="tem">Você tem: ${S.inv[it.k] || 0}</span><button class="btn peq ${S.moedas >= it.preco ? '' : 'cinza'}" data-k="${it.k}">${IC.moeda(18)} ${it.preco}</button></div>`).join('');
}
/* as joias azuis compram vidas, jogadas extras e pacotes de reforços (as construções agora se erguem sozinhas) */
const JOIAS = [
  { k: 'vida', nome: 'Vidas cheias', d: 'Volte a ter 5 vidas na hora.', preco: 20 },
  { k: 'pacote', nome: 'Pacote de partida', d: '+1 Foguete, +1 Dinamite e +1 Bola da Amizade.', preco: 35 },
  { k: 'ferr', nome: 'Caixa de ferramentas', d: '+1 Martelo, +1 Aríete e +1 Broca.', preco: 45 },
  { k: 'moedas', nome: 'Saco de moedas', d: 'Troque joias por 600 moedas.', preco: 25 }
];
$('loja').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.j) {
    const it = JOIAS.find(x => x.k === b.dataset.j);
    if (S.cristais < it.preco) { som('erro'); toast(`Faltam ${it.preco - S.cristais} joias. Vença fases para ganhar mais!`); return; }
    S.cristais -= it.preco;
    if (it.k === 'vida') S.vidas = 5; else if (it.k === 'moedas') S.moedas += 600;
    else (it.k === 'pacote' ? ['foguete', 'dinamite', 'bola'] : ['martelo', 'ariete', 'broca']).forEach(k => S.inv[k] = (S.inv[k] || 0) + 1);
    guardar(); som('moeda'); toast(`${it.nome} comprado!`); renderTopo(); renderLoja(); return;
  }
  if (b.dataset.v) { if (S.moedas < 500) { som('erro'); toast('Moedas insuficientes.'); return; } S.moedas -= 500; S.vidas = 5; guardar(); som('moeda'); renderTopo(); renderLoja(); return; }
  const it = LOJA.find(x => x.k === b.dataset.k);
  if (S.moedas < it.preco) { som('erro'); toast('Moedas insuficientes. Vença fases e abra baús para ganhar mais!'); return; }
  S.moedas -= it.preco; S.inv[it.k] = (S.inv[it.k] || 0) + 1; guardar(); som('moeda'); toast(`${it.nome} comprado!`); renderTopo(); renderLoja();
};

/* ================= CONFIGURAÇÕES ================= */
$('btConfig').onclick = () => { som('click'); config(); };
$('btVolume').onclick = () => { som('click'); janelaVolume(); };
function iconeVolume() { $('btVolume').innerHTML = `<img src="${IMG('ui/bt-volume')}" alt="" style="${(S.musica || S.som) && !S.mudo ? '' : 'filter:grayscale(1) brightness(.8)'}">`; }
function config() {
  janela(`${htmlVolume()}
    <p style="font-size:13.5px;margin-top:12px">Idealização e projeto pedagógico: <b>Prof. Carlos André Tavares de Lima</b><br>Guardiões de Beberibe</p>
    <div class="botoes"><button class="btn" data-a="fechar">Continuar</button><button class="btn azul peq" data-a="cheia">${document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia'}</button><button class="btn azul peq" data-a="historia">Rever a história</button><button class="btn azul peq" data-a="creditos">Créditos</button><button class="btn azul peq" data-a="backup">Backup do progresso</button><button class="btn azul peq" data-a="relatorio">Relatório do professor</button><button class="btn cinza peq" data-a="zerar">Apagar progresso</button></div>`,
    { rib: 'Configurações', acao: a => {
      if (trocarSomMusica(a)) config();
      else if (a === 'historia') { fecharJanela(); historia('tudo'); }
      else if (a === 'creditos') { fecharJanela(); RREfx.creditos(CREDITOS, () => { tocarMusica('exploracao'); }); }
      else if (a === 'cheia') { telaCheia(); fecharJanela(); }
      else if (a === 'zerar') confirmarZerar();
      else if (a === 'backup') janelaBackup();
      else if (a === 'relatorio') janelaRelatorio();
    } });
}

/* ================= BACKUP DO PROGRESSO E RELATÓRIO DO PROFESSOR ================= */
const codigoBackup = () => 'RR1.' + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function lerBackup(txt) {
  try {
    txt = String(txt || '').trim(); if (!txt.startsWith('RR1.')) return null;
    const o = JSON.parse(decodeURIComponent(escape(atob(txt.slice(4)))));
    return o && typeof o === 'object' && typeof o.prog === 'number' && o.inv ? o : null;
  } catch (e) { return null; }
}
function janelaBackup(msg) {
  janela(`<p style="font-size:14px;margin:0 0 8px;font-weight:800;color:#ffe9b0">Guarde este código para não perder seu progresso (se limpar o navegador ou trocar de aparelho). Para recuperar, cole o código abaixo e toque em Restaurar.</p>
    <textarea id="bkTxt" rows="5" style="width:100%;font:12px monospace;border:2px solid #c98a00;border-radius:10px;padding:8px;box-sizing:border-box" spellcheck="false">${codigoBackup()}</textarea>
    <p id="bkMsg" style="font-weight:900;font-size:13.5px;margin:6px 0 0;min-height:18px;color:#ffe9b0">${msg || ''}</p>
    <div class="botoes"><button class="btn azul peq" data-a="copiar">Copiar código</button><button class="btn laranja peq" data-a="restaurar">Restaurar do código colado</button><button class="btn peq" data-a="voltar">Voltar</button></div>`,
    { rib: 'Backup', acao: a => {
      const t = $('bkTxt'), m = $('bkMsg');
      if (a === 'copiar') { t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => { m.textContent = 'Código copiado!'; }, () => { }); m.textContent = ok ? 'Código copiado!' : 'Selecione o código e copie (Ctrl+C).'; }
      else if (a === 'restaurar') {
        const o = lerBackup(t.value);
        if (!o) { m.textContent = 'Código inválido. Cole o código completo, começando por RR1.'; return; }
        if (o.prog < (S.prog || 0) && !confirm('Esse backup tem MENOS progresso que o atual. Substituir mesmo assim?')) return;
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(o)); } catch (e) { m.textContent = 'Não foi possível salvar neste aparelho.'; return; }
        location.reload();
      } else if (a === 'voltar') config();
    } });
}
function textoRelatorio() {
  const est = Object.values(S.est || {}).reduce((a, b) => a + b, 0), tres = Object.values(S.est || {}).filter(v => v === 3).length;
  const c = S.cont || {}, ilhas = ILHAS.filter((_, i) => S.prog >= INICIO[i] + QTD[i]).length;
  const min = Math.round((c.tempo || 0) / 60);
  const nome = (S.certNome || S.cert || '').trim();
  return [`RELATÓRIO · GUARDIÕES DE BEBERIBE · MISSÃO MORRO BRANCO`, nome ? `Jogador(a): ${nome}` : 'Jogador(a): (nome não informado)', `Data: ${new Date().toLocaleDateString('pt-BR')}`, '',
    `Fases vencidas: ${Math.min(S.prog, NF)} de ${NF}`, `Ilhas concluídas: ${ilhas} de ${NI}`, `Estrelas: ${est} (${tres} fases com 3 estrelas)`,
    `Vitórias registradas: ${c.vitorias || 0} · Derrotas: ${c.derrotas || 0}`, `Maior pontuação em uma fase: ${RRMeta.fmtN(c.maxPts || 0)}`,
    `Tempo de jogo nas vitórias: ${min} min`, `Conquistas: ${Object.keys(S.conq || {}).length} de ${RRMeta.CONQUISTAS.length}`, `Personagens desbloqueados: ${Object.keys(S.herois || {}).length}`].join('\n');
}
function janelaRelatorio() {
  const t = textoRelatorio();
  janela(`<pre id="relTxt" style="white-space:pre-wrap;text-align:left;font:800 13px Nunito,sans-serif;margin:0;background:#fffaf0;border:2px solid #c98a00;border-radius:12px;padding:10px;color:#3a2200">${t.replace(/</g, '&lt;')}</pre>
    <p id="relMsg" style="font-weight:900;font-size:13px;margin:6px 0 0;min-height:16px;color:#ffe9b0"></p>
    <div class="botoes"><button class="btn azul peq" data-a="copiar">Copiar relatório</button><button class="btn azul peq" data-a="imprimir">Imprimir</button><button class="btn peq" data-a="voltar">Voltar</button></div>`,
    { rib: 'Relatório', acao: a => {
      if (a === 'copiar') { const ok = navigator.clipboard ? navigator.clipboard.writeText(t).then(() => { $('relMsg').textContent = 'Relatório copiado!'; }, () => { }) : null; if (!ok) $('relMsg').textContent = 'Selecione o texto e copie (Ctrl+C).'; }
      else if (a === 'imprimir') { const w = window.open('', '_blank'); if (w) { w.document.write('<pre style="font:16px Arial;white-space:pre-wrap">' + t.replace(/</g, '&lt;') + '</pre>'); w.document.close(); w.print(); } else $('relMsg').textContent = 'Permita pop-ups para imprimir.'; }
      else if (a === 'voltar') config();
    } });
}

function confirmarZerar() {
  janela(`<p style="font-weight:900;margin-top:0">Apagar todo o progresso deste aparelho?</p><p style="font-size:14px">Fases, medalhas, moedas, conquistas e personagens voltam ao começo. Não dá para desfazer.</p>
    <div class="botoes"><button class="btn" data-a="fechar">Manter meu progresso</button><button class="btn vermelho peq" data-a="sim">Sim, apagar tudo</button></div>`,
    { rib: 'Atenção', ribCor: 'vermelho', acao: a => { if (a === 'sim') { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } location.reload(); } } });
}

/* ================= PASSE DO REINO (como o Kingdom Pass) ================= */
const CHAVE = s => `<img src="${IMG('ui/chave')}" width="${s}" height="${s}" alt="" style="object-fit:contain">`;
const CHAVE_SVG = s => `<svg viewBox="0 0 48 48" width="${s}" height="${s}"><defs><linearGradient id="chv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ffc21a"/><stop offset="1" stop-color="#c77a00"/></linearGradient></defs><circle cx="15" cy="16" r="10" fill="url(#chv)" stroke="#6a4200" stroke-width="2.6"/><circle cx="15" cy="16" r="4" fill="#7a4a00"/><path d="M22 22 L40 40 M33 33 L29 37 M38 38 L34 42" stroke="#6a4200" stroke-width="7" stroke-linecap="round"/><path d="M22 22 L40 40 M33 33 L29 37 M38 38 L34 42" stroke="url(#chv)" stroke-width="3.6" stroke-linecap="round"/></svg>`;
const CHAVES_POR_PASSO = 2;
/* o Passe cresce junto com o jogo: um passo a cada 2 chaves, até cobrir todas as chaves das fases (200 fases = 128 passos) */
const PASSE_PASSOS = Math.max(30, Math.ceil(FASES.reduce((t, F) => t + (F.dif === 2 ? 3 : F.dif || F.troll ? 2 : 1), 0) / CHAVES_POR_PASSO));
const PREMIOS_PASSE = Array.from({ length: PASSE_PASSOS }, (_, k) => {
  if (k === PASSE_PASSOS - 1) return { t: 'bauReal' };
  if ((k + 1) % 30 === 0) return { t: 'bauReal' };
  if ((k + 1) % 10 === 0) return { t: 'bau' };
  const ciclo = [{ t: 'moedas', n: 100 }, { t: 'ref', k: 'foguete', n: 1 }, { t: 'cristais', n: 25 }, { t: 'ref', k: 'martelo', n: 1 }, { t: 'moedas', n: 150 },
    { t: 'ref', k: 'dinamite', n: 1 }, { t: 'vidas' }, { t: 'ref', k: 'bola', n: 1 }, { t: 'ref', k: 'varinha', n: 1 }];
  const p = Object.assign({}, ciclo[k % 10 % 9]); if (p.n && p.t !== 'ref') p.n += Math.min(30, Math.floor(k / 10)) * 50; if (p.n && p.t === 'ref' && k >= 30) p.n = 1 + Math.floor(k / 60); return p;
});
if (S.inv && S.inv.aviao == null) S.inv.aviao = 1;
if (!S.passeMig) { S.chaves = 0; for (let L = 0; L < Math.min(S.prog || 0, NF); L++) S.chaves += chavesDaFase(L); S.passeMig = 1; }
$('btPasse').onclick = () => { som('click'); abrirPasse(); };
$('btRel').onclick = () => { som('click'); abrirRel(); };
function chavesDaFase(L) { const F = FASES[L]; return F.dif === 2 ? 3 : F.dif || F.troll ? 2 : 1; }
function iconePremio(p, s) {
  if (p.t === 'moedas') return IC.moeda(s); if (p.t === 'cristais') return IC.cristal(s); if (p.t === 'vidas') return IC.coracao(s);
  if (p.t === 'ref') return ['martelo', 'ariete', 'broca', 'varinha', 'aviao'].includes(p.k) ? IC[p.k](s) : `<img src="${URL_IC[{ foguete: 'rh', dinamite: 'din', bola: 'ball' }[p.k]]}" width="${s}" height="${s}" alt="">`;
  return IC.bau(s);
}
function textoPremio(p) {
  return p.t === 'moedas' ? `${p.n} moedas` : p.t === 'cristais' ? `${p.n} joias` : p.t === 'vidas' ? 'Vidas cheias' : p.t === 'ref' ? `+${p.n} ${NOMES_REF[p.k]}` : p.t === 'bau' ? 'Baú do Passe' : 'Baú do Guardião';
}
function darPremio(p) {
  if (p.t === 'moedas') S.moedas += p.n; else if (p.t === 'cristais') S.cristais += p.n; else if (p.t === 'vidas') S.vidas = Math.max(S.vidas, 5);
  else if (p.t === 'ref') S.inv[p.k] = (S.inv[p.k] || 0) + p.n;
  else if (p.t === 'bau') { S.moedas += 300; ['foguete', 'dinamite', 'bola'].forEach(k => S.inv[k] = (S.inv[k] || 0) + 1); }
  else { S.moedas += 1000; S.cristais += 100; Object.keys(S.inv).forEach(k => S.inv[k] = (S.inv[k] || 0) + 2); }
}
function passeProntos() { let n = 0; for (let k = S.passe || 0; k < PASSE_PASSOS && (S.chaves || 0) >= (k + 1) * CHAVES_POR_PASSO; k++) n++; return n; }
function renderBtPasse() {
  const b = $('btPasse'); if (!b) return;
  const falta = Math.min(PASSE_PASSOS, (S.passe || 0) + 1) * CHAVES_POR_PASSO, pr = passeProntos();
  b.innerHTML = `${CHAVE(40)}<span>Passe</span><small>${pr ? 'Pegar!' : S.passe >= PASSE_PASSOS ? 'Completo' : `${S.chaves || 0}/${falta}`}</small>${pr ? `<i>${pr}</i>` : ''}`;
  b.classList.toggle('brilha', pr > 0);
}
function abrirPasse(rolar) {
  const ch = S.chaves || 0;
  const linhas = PREMIOS_PASSE.map((p, k) => {
    const precisa = (k + 1) * CHAVES_POR_PASSO, pego = k < (S.passe || 0), pode = !pego && k === (S.passe || 0) && ch >= precisa;
    const grande = p.t === 'bau' || p.t === 'bauReal';
    return `<div class="pPasso ${pego ? 'pego' : pode ? 'pode' : ch >= precisa ? '' : 'falta'} ${grande ? 'grande' : ''}" ${k === (S.passe || 0) ? 'id="passoAtual"' : ''}>
      <div class="pNum">${k + 1}</div><div class="pIc">${iconePremio(p, grande ? 46 : 34)}</div>
      <div class="pTx"><b>${textoPremio(p)}</b><span>${CHAVE(16)} ${precisa} chaves</span></div>
      <div class="pAc">${pego ? IC.check(30) : pode ? `<button class="btn peq" data-a="pegar">Pegar</button>` : IC.cadeado(26)}</div></div>`;
  }).join('');
  janela(`<div class="pTopo">${CHAVE(46)}<div><b>${ch} chaves</b><span>Ganhe chaves vencendo fases novas: 1 chave por fase, 2 nas fases Difíceis e contra o Troll, 3 nas Super Difíceis.</span></div></div>
    <div class="pLista">${linhas}</div>`,
    { rib: 'Passe do Guardião', acao: a => {
      if (a === 'pegar') {
        const k = S.passe || 0, p = PREMIOS_PASSE[k]; darPremio(p); S.passe = k + 1; guardar(); renderTopo(); renderBtPasse();
        som(p.t === 'bau' || p.t === 'bauReal' ? 'conquista' : 'moeda'); if (p.t === 'bauReal') festaFogos(20);
        toast(`Você ganhou: ${textoPremio(p)}!`); abrirPasse(true);
      }
    } });
  requestAnimationFrame(() => { const a = $('passoAtual'), l = document.querySelector('.pLista'); if (a && l) l.scrollTop = a.offsetTop - l.offsetTop - 60; });
}


/* ================= DESAFIO RELÂMPAGO (evento, como os eventos do Royal Kingdom) ================= */
const RAIO = s => `<img src="${IMG('ui/raio')}" width="${s}" height="${s}" alt="" style="object-fit:contain">`;
const RAIO_SVG = s => `<svg viewBox="0 0 48 48" width="${s}" height="${s}"><path d="M28 2 L8 27 H22 L17 46 L40 18 H26 Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="3" stroke-linejoin="round"/><path d="M27 8 L14 24" stroke="#fff6b0" stroke-width="3" stroke-linecap="round"/></svg>`;
const REL_MIN = 30;
const relMeta = () => 3 + Math.min(2, (S.rel && S.rel.nivel) || 0);
const relAtivo = () => !!(S.rel && S.rel.ate && Date.now() < S.rel.ate);
function relPremio(n) { const k = Math.min(n, 4); return { moedas: 200 + 100 * k, ref: ['aviao', 'bola', 'varinha', 'aviao', 'varinha'][k] }; }
function relTempo() { const ms = Math.max(0, S.rel.ate - Date.now()), m = Math.floor(ms / 60000), sg = Math.floor(ms % 60000 / 1000); return `${m}:${String(sg).padStart(2, '0')}`; }
function renderBtRel() {
  const b = $('btRel'); if (!b) return;
  if (S.rel && S.rel.ate && !relAtivo()) { S.rel.ate = 0; S.rel.vit = 0; guardar(); }
  const h = `${RAIO(38)}<span>Relâmpago</span><small>${relAtivo() ? `${S.rel.vit}/${relMeta()} · ${relTempo()}` : 'Começar'}</small>`;
  if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; }
  b.classList.toggle('ativo', relAtivo());
}
setInterval(() => { if (telaAtual === 'sReino') renderBtRel(); }, 1000);

/* coluna de botões redondos brilhantes na tela inicial: missões do dia, Passe do Guardião e Desafio Relâmpago (com timers e bolinhas de aviso) */
function tempoAteMeiaNoite() { const a = new Date(), f = new Date(a); f.setHours(24, 0, 0, 0); const m = Math.floor((f - a) / 60000); return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`; }
function renderColEv() {
  const el = $('colEv'); if (!el) return;
  const M = RRMeta.missoes(), feitas = Object.keys(M.ok || {}).length, falta = M.lista.length - feitas, pr = passeProntos();
  const bt = (id, cor, ic, rot, aviso, brilha) => `<button class="evBt ${cor}${brilha ? ' brilha' : ''}" data-ev="${id}"><span class="evAn"><span class="evIc">${ic}</span>${aviso ? `<i class="evAv">${aviso}</i>` : ''}</span>${brilha ? '<b class="evEx">!</b>' : ''}<span class="evRot">${rot}</span></button>`;
  const h = bt('missoes', 'verde', '📜', falta ? tempoAteMeiaNoite() : 'Prontas!', falta || '', falta > 0)
    + bt('passe', 'roxo', CHAVE(34), pr ? 'Pegar!' : S.passe >= PASSE_PASSOS ? 'Completo' : `${S.chaves || 0}/${Math.min(PASSE_PASSOS, (S.passe || 0) + 1) * CHAVES_POR_PASSO}`, pr || '', pr > 0)
    + (RRMinhaIlha.liberada() ? bt('minha', 'verde', '🏝️', 'Minha Ilha', '', false) : bt('minha', 'cinza', '🔒', `${RRMinhaIlha.ms()}/${RRMinhaIlha.MIN} missões`, '', false))
    + bt('amigos', 'azul', '👥', 'Amigos', (window.RRAmigos && RRAmigos.aviso()) || '', (window.RRAmigos && RRAmigos.aviso()) > 0)
    + bt('rel', 'laranja', RAIO(34), relAtivo() ? `${S.rel.vit}/${relMeta()} · ${relTempo()}` : 'Relâmpago', '', relAtivo());
  if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.evBt'); if (!b) return; som('click'); const k = b.dataset.ev;
  if (k === 'missoes') { RRMeta.abrirAba('missoes'); mostrar('sPremios'); } else if (k === 'passe') abrirPasse(); else if (k === 'amigos') RRAmigos.abrir(); else if (k === 'minha') RRMinhaIlha.abrir(); else abrirRel(); });
setInterval(() => { if (telaAtual === 'sReino') renderColEv(); }, 1000);
function abrirRel() {
  S.rel = S.rel || { ate: 0, vit: 0, nivel: 0 };
  const pr = relPremio(S.rel.nivel || 0), meta = relMeta();
  const premioH = `<div class="premio"><span>${IC.moeda(30)}+${pr.moedas}</span><span>${IC[pr.ref] ? IC[pr.ref](34) : ''} +1</span></div>`;
  if (relAtivo()) {
    const bol = Array.from({ length: meta }, (_, k) => `<i class="${k < S.rel.vit ? 'on' : ''}">${k < S.rel.vit ? '✔' : k + 1}</i>`).join('');
    janela(`<div class="relTopo">${RAIO(54)}<div><b>Faltam ${relTempo()}</b><span>Vença ${meta} fases seguidas sem perder nenhuma.</span></div></div>
      <div class="relBolas">${bol}</div><p style="font-weight:900;margin:6px 0 0;color:#24365f">Prêmio:</p>${premioH}
      <p style="font-size:13.5px;font-weight:800;color:#24365f">Vale qualquer fase, inclusive as que você já venceu. Se perder uma fase, a contagem volta para zero.</p>
      <div class="botoes"><button class="btn" data-a="jogar">Jogar agora</button></div>`,
      { rib: 'Desafio Relâmpago', ribCor: 'roxo', acao: a => { if (a === 'jogar') { fecharJanela(); preFase(Math.min(S.prog, NF - 1)); } } });
  } else {
    janela(`<div class="relTopo">${RAIO(54)}<div><b>${REL_MIN} minutos!</b><span>Vença ${meta} fases seguidas, sem perder nenhuma, antes de o tempo acabar.</span></div></div>
      <p style="font-weight:900;margin:8px 0 0;color:#24365f">Prêmio:</p>${premioH}
      <div class="botoes"><button class="btn" data-a="comecar">Começar o desafio</button></div>`,
      { rib: 'Desafio Relâmpago', ribCor: 'roxo', acao: a => { if (a === 'comecar') { S.rel.ate = Date.now() + REL_MIN * 60000; S.rel.vit = 0; guardar(); som('conquista'); renderBtRel(); abrirRel(); } } });
  }
}
/* chamado na vitória; devolve um texto para a janela de vitória */
function relVitoria() {
  if (!relAtivo()) return '';
  S.rel.vit++; const meta = relMeta();
  if (S.rel.vit >= meta) {
    const pr = relPremio(S.rel.nivel || 0); S.moedas += pr.moedas; S.inv[pr.ref] = (S.inv[pr.ref] || 0) + 1;
    S.rel.nivel = (S.rel.nivel || 0) + 1; S.rel.ate = 0; S.rel.vit = 0; guardar();
    setTimeout(() => { som('conquista'); festaFogos(6); }, 900);
    return `<div class="relGanhou">${RAIO(30)} Desafio Relâmpago completo! +${pr.moedas} moedas e +1 ${NOMES_REF[pr.ref]}</div>`;
  }
  guardar();
  return `<div class="relGanhou">${RAIO(26)} Desafio Relâmpago: ${S.rel.vit}/${meta}</div>`;
}
function relDerrota() { if (relAtivo() && S.rel.vit) { S.rel.vit = 0; guardar(); setTimeout(() => toast('Desafio Relâmpago: a contagem voltou para zero.'), 1200); } }

/* ================= VOLUME ================= */
const ALTO = (s, on) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M3 9 H7 L12 4.5 V19.5 L7 15 H3 Z" fill="#fff" stroke="#0c2a66" stroke-width="1.4" stroke-linejoin="round"/>${on ? '<path d="M15.5 8.5 Q18 12 15.5 15.5 M18 6 Q22.5 12 18 18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' : '<path d="M15.5 9 L21 15 M21 9 L15.5 15" stroke="#ff6b6b" stroke-width="2.6" stroke-linecap="round"/>'}</svg>`;
function htmlVolume() {
  const linha = (k, nome, on, v) => `<div class="volLinha"><button class="volIc ${on ? '' : 'off'}" data-a="${k}" aria-label="Ligar ou desligar ${nome}">${ALTO(26, on)}</button>
    <label><span>${nome}</span><input type="range" min="0" max="100" step="5" value="${v}" data-vol="${k}" aria-label="Volume: ${nome}"></label><b data-vv="${k}">${on ? v : 0}%</b></div>`;
  return `<div class="volBox">${linha('musica', 'Música', S.musica && !S.mudo, S.volMus ?? 50)}${linha('som', 'Efeitos sonoros', S.som && !S.mudo, S.volSom ?? 70)}${linha('amb', 'Ambiente', S.amb && !S.mudo, S.volAmb ?? 35)}
    <button class="btn ${S.mudo ? 'laranja' : 'cinza'} peq" data-a="mudo" style="margin-top:6px">${S.mudo ? 'Som desligado' : 'Silenciar tudo'}</button></div>`;
}
/* os controles deslizantes funcionam em qualquer janela que tenha htmlVolume() */
document.addEventListener('input', e => {
  const r = e.target.closest && e.target.closest('[data-vol]'); if (!r) return;
  const v = +r.value, k = r.dataset.vol;
  if (S.mudo && v > 0) S.mudo = 0;
  if (k === 'musica') { S.volMus = v; if (!S.musica && v > 0) { S.musica = 1; tocarMusica(musicaAtual || 'exploracao'); } ajustarVolMusica(); }
  else if (k === 'som') { S.som = v > 0 ? 1 : 0; S.volSom = v; }
  else if (k === 'voz') { S.voz = v > 0 ? 1 : 0; S.volVoz = v; }
  else if (k === 'amb') { S.amb = v > 0 ? 1 : 0; S.volAmb = v; ajustarAmbiente(); }
  const b = document.querySelector(`[data-vv="${k}"]`); if (b) b.textContent = v + '%';
  const ic = r.closest('.volLinha').querySelector('.volIc'); ic.classList.toggle('off', v === 0); ic.innerHTML = ALTO(26, v > 0);
  guardar();
});
document.addEventListener('change', e => { const r = e.target.closest && e.target.closest('[data-vol]'); if (!r) return; if (r.dataset.vol === 'som') som('click'); if (r.dataset.vol === 'voz') voz('muito-bem', true); });
function trocarSomMusica(a) {
  if (a === 'mudo') { silenciar(!S.mudo); guardar(); return true; }
  if (a === 'som') { S.som = S.som ? 0 : 1; if (S.som && !S.volSom) S.volSom = 70; guardar(); return true; }
  if (a === 'voz') { S.voz = S.voz ? 0 : 1; if (S.voz && !S.volVoz) S.volVoz = 80; guardar(); if (S.voz) voz('muito-bem', true); return true; }
  if (a === 'amb') { S.amb = S.amb ? 0 : 1; if (S.amb && !S.volAmb) S.volAmb = 35; guardar(); ajustarAmbiente(); return true; }
  if (a === 'musica') { S.musica = S.musica ? 0 : 1; if (S.musica && !S.volMus) S.volMus = 50; guardar(); if (S.musica) { ajustarVolMusica(); tocarMusica(musicaAtual || 'exploracao'); } else pararMusica(); return true; }
  return false;
}
function janelaVolume() {
  janela(`${htmlVolume()}<div class="botoes"><button class="btn" data-a="fechar">Pronto</button></div>`,
    { rib: 'Volume', acao: a => { if (trocarSomMusica(a)) janelaVolume(); } });
}

/* ================= ANTES DA FASE ================= */

/* blocos de gelo em cores variadas: a mesma imagem 3D com o matiz girado, uma cor por casa */
const GELO_MATIZ = [0, 42, -38, 105, -70, 150];
const geloCache = {};
function geloCor(img, k, c) {
  const m = GELO_MATIZ[(c.c * 2 + c.r * 3 + c.c * c.r) % GELO_MATIZ.length];
  if (!m) return img;
  const key = k + '|' + m;
  if (!geloCache[key]) {
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    const cx = cv.getContext('2d'); cx.filter = `hue-rotate(${m}deg) saturate(1.1)`; cx.drawImage(img, 0, 0);
    geloCache[key] = cv;
  }
  return geloCache[key];
}
let preSel = {};

/* janela "Novo item desbloqueado!": reforços que chegam em fases fixas e obstáculos que aparecem pela primeira vez */
const COMO_USAR = { foguete: 'Combine 4 peças iguais em linha e nasce um Foguete. Toque nele para limpar uma linha ou coluna inteira!', dinamite: 'Combine 5 peças em forma de L ou T e nasce uma Dinamite. Ela explode e limpa as peças ao redor!', bola: 'Combine 5 peças iguais em linha e nasce a Bola da Amizade. Troque-a com uma peça: raios eletrificam todas daquela cor!', martelo: 'Toque no Martelo e depois em qualquer peça ou obstáculo para quebrá-lo, sem gastar jogada.', ariete: 'O Aríete limpa uma linha inteira, sem gastar jogada.', broca: 'A Broca limpa uma coluna inteira, sem gastar jogada.', varinha: 'A Varinha Mágica cria 3 peças especiais no tabuleiro.', aviao: 'O Avião de Papel solta 3 bombas nos obstáculos, sem gastar jogada.' };
function iconeRef(k, s) { return ({ foguete: 'rh', dinamite: 'din', bola: 'ball' })[k] ? `<img src="${URL_IC[{ foguete: 'rh', dinamite: 'din', bola: 'ball' }[k]]}" width="${s}" height="${s}" alt="">` : IC[k](s); }
function novidadesDaFase(L, obsNovos) {
  S.novid = S.novid || {}; const fila = [];
  Object.keys(REF_FASE).forEach(k => { if (REF_FASE[k] - 1 === L && !S.novid[k] && L <= S.prog) fila.push({ id: k, ic: iconeRef(k, 120), nome: NOMES_REF[k], txt: COMO_USAR[k] }); });
  (obsNovos || []).forEach(t => { const ic = (() => { try { return iconeMeta({ t: t === 'ob_caixa' ? 'caixa' : t }) } catch (e) { return ''; } })(); fila.push({ id: 'ob_' + t, ic, nome: RR_OB_INFO[t].nome, txt: RR_OB_INFO[t].dica }); });
  const mostrar1 = () => {
    const n = fila.shift(); if (!n) return; S.novid[n.id] = 1; guardar(); som('estrela');
    janela(`<div class="novoItem"><div class="novoLuz"></div><div class="novoIc">${n.ic || '✨'}</div><h3>${n.nome}</h3><p>${n.txt}</p></div><div class="botoes"><button class="btn" data-a="ok">Entendi!</button></div>`, { rib: 'Novo item!', ribCor: 'verde', acao: () => { fecharJanela(); setTimeout(mostrar1, 250); } });
  };
  if (fila.length) setTimeout(mostrar1, 900);
}
let PRE_INFO = { html: '', dica: '' };
function preFase(L) {
  const esp = typeof L === 'string', F = FASE(L), i = ilhaDeFase(L), T = esp ? TIPOS[F.tipo] : null;
  if (!esp && !ilhaLiberada(i)) { S.vista = i - 1; mostrar('sReino'); toast(`Conclua ${artI(i - 1, 'a', 'o')} ${ILHAS[i - 1].nome} para seguir!`); return; }
  if (esp && !RRMeta.liberada(L)) { toast(F.secreta ? RRMeta.dicaSecreta(L) : 'Para liberar: ' + RRMeta.textoReq(F)); return; }
  regenVidas();
  if (S.vidas <= 0) {
    janela(`<div style="display:flex;justify-content:center">${IC.coracao(70)}</div><h3>Sem vidas</h3><p>Uma nova vida chega em <b>${tempoVida()}</b>.</p>
      <div class="botoes"><button class="btn laranja" data-a="rec" ${S.moedas < 500 ? 'disabled' : ''}>Recarregar · ${IC.moeda(20)} 500</button><button class="btn azul" data-a="recJ" ${S.cristais < 20 ? 'disabled' : ''}>Recarregar · ${IC.cristal(20)} 20</button></div>`,
      { rib: 'Vidas', acao: a => { if (a === 'rec' && S.moedas >= 500) { S.moedas -= 500; S.vidas = 5; guardar(); renderTopo(); preFase(L); } else if (a === 'recJ' && S.cristais >= 20) { S.cristais -= 20; S.vidas = 5; guardar(); renderTopo(); preFase(L); } } });
    return;
  }
  /* entrada de cada mundo: apresentação do capítulo (só na primeira vez) */
  if (!esp && L === INICIO[i] && !S.caps[i]) { S.caps[i] = 1; guardar(); RREfx.entradaMundo(i, () => preFase(L)); return; }
  if (!esp && L === FINAL1 && !S.cenas.batalha) { historia('batalha', () => preFase(L)); return; }
  if (!esp && L === FINAL2 && !S.cenas.batalha2) { historia('batalha2', () => preFase(L)); return; }
  if (!esp && CENAS['alerta' + L] && L === S.prog && !S.cenas['alerta' + L]) { historia('alerta' + L, () => preFase(L)); return; }   // Alerta do Troll na rede, a cada 5 fases
  if (!esp && CENA_ANTES[L] && L === S.prog && !S.cenas[CENA_ANTES[L]]) { historia(CENA_ANTES[L], () => preFase(L)); return; }
  const rosto = retratoHtml(F, i, L);
  const metas = F.goals.map(g => `<div class="meta">${iconeMeta(g)}<b>${g.t === 'cor' ? g.n : g.t === 'troll' ? 'Troll' : g.t === 'torre' ? F.torres.length : g.t === 'fogo' ? F.agua.fogos.length : g.t === 'viral' ? F.viral.cols.length : g.t === 'gelo' ? F.obs.join('').split('g').length - 1 : g.t === 'gigante' ? 7 * (F.obs.join('').split('G').length - 1) : g.t === 'carta' ? F.cartas : ''}</b></div>`).join('');
  const nomes = F.goals.map(g => g.t === 'cor' ? `${g.n} ${PECAS[g.c].nome}` : NOME_META[g.t]).join(' · ');
  const seq = S.streak >= 3 ? 'Foguete + Dinamite + Bola da Amizade' : S.streak === 2 ? 'Foguete + Dinamite' : S.streak === 1 ? 'Foguete' : '';
  const ref = ['foguete', 'dinamite', 'bola'].filter(refLiberado).map(k => `<button data-a="pre" data-k="${k}" class="${preSel[k] ? 'sel' : ''}" aria-label="${NOMES_REF[k]}"><img src="${URL_IC[{ foguete: 'rh', dinamite: 'din', bola: 'ball' }[k]]}" alt="">${preSel[k] ? `<span class="ck">${IC.check(24)}</span>` : ''}<span class="q">${S.inv[k] || 0}</span></button>`).join('');
  const estAtual = esp ? (S.esp[L] || {}).est || 0 : (S.est || {})[L] || 0, rec = (S.rec || {})[String(L)];
  const premioTxt = esp && !estAtual ? `<p class="premioEsp">Prêmio: ${IC.moeda(20)} ${F.premio.moedas} · ${IC.cristal(20)} ${F.premio.cristais}${F.premio.heroi ? ' · personagem: ' + RRMeta.HEROIS[F.premio.heroi].nome : ''}</p>` : '';
  const infoHtml = `<div class="preInner"><div class="caso"><div class="retratoCaso">${rosto}</div><b style="display:block;color:#123c80">${F.nome}</b>${F.txt}${esp ? `<br><i style="font-size:13.5px;color:#4a3a7a">${F.hist}</i>` : ''}<div style="clear:both"></div></div>
    <p style="font-size:13.5px;margin:0;font-weight:800;color:#24365f">${nomes}</p>
        ${seq ? `<div class="sequencia">Sequência de ${S.streak} ${S.streak > 1 ? 'vitórias' : 'vitória'}: você ganha ${seq} de presente!</div>` : `<div class="sequencia">Vença fases seguidas para ganhar reforços de presente.</div>`}
    ${estAtual || rec ? `<div class="melhor">${RRMeta.medalhaHtml(estAtual, 34)}<span>${rec ? 'Seu recorde: <b>' + RRMeta.fmtN(rec.pts) + '</b> pontos' : ''}</span></div>` : ''}${premioTxt}${!esp && L === S.prog ? `<p style="font-size:14px;font-weight:900;color:#5a3400;display:flex;align-items:center;justify-content:center;gap:4px;margin:4px 0 0">${CHAVE(20)} +${chavesDaFase(L)} chave${chavesDaFase(L) > 1 ? 's' : ''} para o Passe do Guardião</p>` : ''}
</div>`;
  PRE_INFO = { html: infoHtml, dica: F.dica || 'Combine 4 ou 5 peças iguais para criar peças especiais.' };
  janela(`<div class="preInner pre2">${esp ? `<div class="espSelo" style="--cor:${T.cor}">${T.icone} ${T.nome}</div>` : ''}${F.dif ? `<div class="difSelo ${F.dif === 2 ? 's' : ''}">${F.dif === 2 ? 'Fase Super Difícil!' : 'Fase Difícil!'}</div>` : ''}
    <div class="preCard"><div class="preNome">${F.nome}</div><div class="preMetas"><div class="linhaMetas">${metas}</div><div class="preJog"><small>Jogadas</small><b>${F.moves}</b></div></div></div>
    <p class="preTit">Selecionar Reforços:</p><div class="preRef">${ref}</div>
    <div class="botoes"><button class="btn" data-a="jogar" style="font-size:32px">Jogar</button></div>
    <div class="preBts"><button class="btn peq azul" data-a="info">ℹ️ Sobre a fase</button><button class="btn peq laranja" data-a="dica">💡 Dica</button></div>
    </div>`,
    { pre: 1, rib: esp ? F.nome : `Fase ${L + 1}`, ribCor: F.troll || F.dif === 2 ? 'roxo' : F.dif ? 'vermelho' : '', acao: (a, b) => {
      if (a === 'pre') { const k = b.dataset.k; if (!preSel[k] && !(S.inv[k] > 0)) { toast(`Você não tem ${NOMES_REF[k]}. Compre na loja!`); return; } preSel[k] = !preSel[k]; preFase(L); }
      else if (a === 'jogar') { fecharJanela(); comecarFase(L); }
      else if (a === 'info') { janela(PRE_INFO.html + '<div class="botoes"><button class="btn" data-a="voltar">Voltar</button></div>', { rib: 'Sobre a fase', acao: () => preFase(L) }); }
      else if (a === 'dica') { janela(`<div style="font-size:46px;text-align:center">💡</div><p style="font-size:18px;font-weight:800">${PRE_INFO.dica}</p><div class="botoes"><button class="btn" data-a="voltar">Voltar</button></div>`, { rib: 'Dica', acao: () => preFase(L) }); }
    } });
}
/* a fase começa com transição: zoom e, nos chefes, a apresentação cinematográfica */
function comecarFase(L) {
  const F = FASE(L), i = ilhaDeFase(L), ir = () => RREfx.cobrir('zoom', () => iniciarFase(L), { som: 'whoosh' });
  if (F.troll && !S.chefes[L]) { S.chefes[L] = 1; guardar(); RREfx.chefe(F.nome, ILHAS[i].nome, ir, { final: L === FINAL1 || L === FINAL2, filtro: chefeN(F) ? '' : F.chefeFiltro, img: chefeN(F) ? 'assets/img/personagens/chefe-' + chefeN(F) + '.webp' : '' }); } else ir();
}
function retratoHtml(F, i, L) {
  if (F.troll) return chefeN(F) ? `<img src="${IMG('personagens/chefe-' + chefeN(F) + '-retrato')}" alt="${F.nome}" style="width:100%;height:auto">` : TROLL('100%', 'retrato');
  { const hid = S.heroi || 'leo'; return `<img class="retHeroi" src="${RRMeta.retratoUrl(hid)}" alt="${RRMeta.HEROIS[hid].nome}">`; }
  return HEROI('100%', typeof L === 'number' && i === 5 && L < INICIO[5] + 3 ? 'triste' : 'retrato');
}
/* contadores da partida (tela de resultados) */
let RUN = { pecas: 0, combo: 0, reforcos: 0, t0: 0, pausa: 0, pausaIni: 0 }, chefeFase = 1;
function trollFase() {
  if (!G || !G.troll) return;
  const f = RREnemies.faseDoChefe(G.troll.hp / G.troll.max); if (f === chefeFase) return;
  chefeFase = f; evoluirChefe(f); som('troll-risada');
  const fi = RREnemies.FASES_CHEFE[f - 1]; if (fi.fala) aviso(fi.fala);
  const v = document.querySelector('#castelo .vilaoGrande'); if (v) v.style.filter = fi.cor;
  if (f === 3 && RREnemies.enfurece(faseL) && !G.troll.furia) { G.troll.furia = 1; G.troll.qtd += 1; }
}
function htmlNovasConquistas(l) { return `<div class="novasConq">${l.map(c => `<div class="nc"><span>${c.icone}</span><div><b>Conquista: ${c.nome}</b><small>${c.desc.replace(' (Revela uma fase secreta!)', '')} +${c.premio.moedas} moedas, +${c.premio.cristais} joias</small></div></div>`).join('')}</div>`; }
/* portal que abre quando uma fase bônus ou secreta é liberada */
function anunciarLiberacoes(depois) {
  const lista = RRMeta.novasLiberacoes();
  const passo = () => {
    const F = lista.shift(); if (!F) { depois && depois(); return; }
    RREfx.portalSecreto(F.secreta ? 'Fase secreta descoberta!' : TIPOS[F.tipo].nome + ' liberada!', F.nome, () => { toast('Veja em Fases: ' + F.nome); passo(); });
  };
  passo();
}

/* ================= O JOGO ================= */
const cv = $('tab'), cx = cv.getContext('2d'), fxc = $('fxTop'), fx2 = fxc.getContext('2d');
let G = null, faseL = 0, cel = 48, PAD = 10, dpr = 1, W = 0, Hh = 0, fundoTab = null;
let fx = null;

/* som de raio: estalos elétricos + zumbido que sobe, gerado na hora (não precisa de arquivo) */
let ctxRaio = null;
function somRaio(n) {
  try {
    if (S.mudo || S.som === 0 || S.efeitos === 0) return;
    ctxRaio = ctxRaio || new (window.AudioContext || window.webkitAudioContext)(); const c = ctxRaio, t0 = c.currentTime;
    const gan = c.createGain(); gan.gain.setValueAtTime(.0001, t0); gan.gain.exponentialRampToValueAtTime(.35, t0 + .03); gan.gain.exponentialRampToValueAtTime(.0001, t0 + .75); gan.connect(c.destination);
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(180, t0); o.frequency.exponentialRampToValueAtTime(1400, t0 + .5); const og = c.createGain(); og.gain.value = .25; o.connect(og).connect(gan); o.start(t0); o.stop(t0 + .75);
    const len = c.sampleRate * .75, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) { const env = Math.pow(1 - i / len, 1.5); d[i] = (Math.random() * 2 - 1) * env * (Math.random() < .12 + n * .01 ? 1 : .15); }
    const ns = c.createBufferSource(); ns.buffer = buf; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800; ns.connect(hp).connect(gan); ns.start(t0);
  } catch (e) {}
}
const novoFx = () => ({ dying: [], part: [], beams: [], booms: [], zaps: [], flies: [], textos: [], voos: [], flashes: [], tiros: [] });
fx = novoFx();
let settleRes = [], ultimaAcao = 0, refSel = null, selCel = null, arrasto = null, hintPar = null, hintLista = [], tremor = 0, tremorF = 0;
let mostrado = [];
const agora = () => performance.now();
window.__RR = { get G() { return G; }, get S() { return S; } };
$('muro').style.backgroundImage = `url("${MURO}")`;
$('btPausa').innerHTML = `<img src="${IMG('ui/bt-config')}" alt="" style="width:100%;height:100%;object-fit:contain">`;

function medir() {
  const sj = $('sJogo');
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const pc = ehPC() && matchMedia('(min-aspect-ratio:5/4)').matches;
  const comT = !!(G && G.torres && G.torres.length);
  const ocup = pc ? 0 : $('hud').offsetHeight + $('barra').offsetHeight;
  let livreV = sj.clientHeight - ocup - (pc ? (innerHeight <= 560 ? 14 : 30) : 96);
  if (comT) livreV = (sj.clientHeight - ocup - 24) / (1 + 3.9 / 8.5);
  const lado = Math.max(220, Math.min(pc ? sj.clientWidth - (innerHeight <= 560 ? 340 : 600) : sj.clientWidth - 2, livreV, pc ? 900 : 600));
  cel = Math.floor(lado / 8.5); PAD = Math.round(cel * .25); W = cel * 8; Hh = cel * 8;
  sj.style.setProperty('--hudH', (pc ? 0 : $('hud').offsetHeight) + 'px'); sj.style.setProperty('--meia', Math.round(W / 2 + PAD) + 'px');
  const tw = W + PAD * 2, th = Hh + PAD * 2;
  cv.style.width = tw + 'px'; cv.style.height = th + 'px';
  cv.width = Math.round(tw * dpr); cv.height = Math.round(th * dpr);
  $('tabWrap').style.height = th + 'px';
  const fw = Math.round(sj.clientWidth * dpr), fh = Math.round(sj.clientHeight * dpr); if (fxc.width !== fw || fxc.height !== fh) { fxc.width = fw; fxc.height = fh; }
  fxc.style.width = sj.clientWidth + 'px'; fxc.style.height = sj.clientHeight + 'px';
  const tw0 = $('tabWrap').offsetTop; $('muro').style.top = (tw0 + th * .45) + 'px';
  const px = Math.round(cel * dpr * 1.05);
  if (px !== SPpx) { SPpx = px; makeSprites(px).then(m => { if (SPpx === px) SP = m; }); }
  montarFundo();
  requestAnimationFrame(posTorres);
}
const roTab = new ResizeObserver(() => { if (telaAtual === 'sJogo') medir(); });
roTab.observe($('sJogo'));

/* moldura dourada + casas do tabuleiro, desenhadas uma vez por fase */
function montarFundo() {
  if (!G) return;
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
  const x = c.getContext('2d'); x.scale(dpr, dpr); x.translate(PAD, PAD);
  const on = []; for (const row of G.cells) for (const k of row) if (k.on) on.push(k);
  const camada = (exp, fill, rad, dy) => { x.fillStyle = fill; for (const k of on) { x.beginPath(); x.roundRect(k.c * cel - exp, k.r * cel - exp + (dy || 0), cel + exp * 2, cel + exp * 2, rad); x.fill(); } };
  camada(PAD * .98, 'rgba(0,0,0,.35)', 14, 4);
  camada(PAD * .98, '#6a3d00', 14);
  const g = x.createLinearGradient(0, -PAD, 0, Hh + PAD); g.addColorStop(0, '#fff6b8'); g.addColorStop(.12, '#ffd23f'); g.addColorStop(.5, '#e8a210'); g.addColorStop(.88, '#ffcf3f'); g.addColorStop(1, '#a86b00');
  camada(PAD * .8, g, 12);
  camada(PAD * .42, '#7a4a00', 9);
  // fundo do tabuleiro como no Royal Kingdom: casas lilás-azuladas, separadas por linhas bem finas
  camada(PAD * .3, '#a9b9e8', 8);
  x.strokeStyle = 'rgba(96,114,184,.75)'; x.lineWidth = 1;
  for (const k of on) { x.strokeRect(Math.round(k.c * cel) + .5, Math.round(k.r * cel) + .5, Math.round(cel), Math.round(cel)); }
  fundoTab = c;
}

/* ----- Torres da Fofoca ----- */
const NOMES_AMIGO = { bia: 'Nina', davi: 'Henrique', tito: 'Tico', ana: 'Cantadeli', lucia: 'Vovó Zefa' };
const ARQ_AMIGO = { bia: 'nina-retrato', davi: 'henrique-retrato', tito: 'tico-retrato', ana: 'cantadeli-retrato', lucia: 'zefa-retrato' };
function montarTorres() {
  const box = $('torres'); const tem = !!(G && G.torres.length);
  box.classList.toggle('on', tem); $('sJogo').classList.toggle('comTorres', tem);
  if (!tem) { box.innerHTML = ''; return; }
  box.innerHTML = G.torres.map(t => `<div class="torre f${t.fila}" id="tr${t.id}"><img class="tImg" src="${IMG('predios/' + (t.tipo === 'castelo' ? 'troll-castelo' : 'troll-torre'))}" alt="Torre da Fofoca"><div class="tHp">${t.quem ? `<span class="tQuem"><img src="${IMG('personagens/' + ARQ_AMIGO[t.quem])}" alt="${NOMES_AMIGO[t.quem]}"></span>` : ''}<b>${t.hp}</b></div></div>`).join('');
  G.torres.forEach(t => { t.mostra = t.hp; t.hp0 = t.hp; });
  posTorres();
}
function posTorres() {
  if (!G || !G.torres.length) return;
  const sr = $('sJogo').getBoundingClientRect(), r = cv.getBoundingClientRect(), box = $('torres');
  const alt = cel * 3.9;
  box.style.left = (r.left - sr.left + PAD) + 'px'; box.style.width = W + 'px';
  box.style.top = (r.top - sr.top + PAD * .3 - alt) + 'px'; box.style.height = alt + 'px';
  for (const t of G.torres) {
    const el = $('tr' + t.id); if (!el) continue;
    const span = t.c1 - t.c0 + 1, h = cel * (t.fila ? 2.45 : 2.75);
    el.style.left = (t.c0 * cel) + 'px'; el.style.width = (span * cel) + 'px'; el.style.height = h + 'px';
    el.style.bottom = (t.fila ? cel * 1.4 : cel * .05) + 'px';
  }
}
function centroTorre(t) {
  const el = $('tr' + t.id); if (!el) return null;
  const sr = $('sJogo').getBoundingClientRect(), r = el.querySelector('.tImg').getBoundingClientRect();
  return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height * .55 };
}
function torreAtingida(t) {
  const el = $('tr' + t.id); if (!el || t.mostra <= 0) return;
  t.mostra = Math.max(t.hp, t.mostra - 1);
  el.querySelector('.tHp b').textContent = Math.max(0, t.mostra);
  el.querySelector('.tHp').classList.toggle('pisca', t.mostra > 0 && t.mostra <= (t.hp0 || 1) / 2);
  el.classList.remove('batida'); void el.offsetWidth; el.classList.add('batida');
  som('caixa');
  if (t.mostra <= 0 && !el.classList.contains('caiu')) {
    el.classList.add('caiu'); som('torre-caindo'); setTimeout(() => som('monstro-derrotado'), 350); tremor = agora(); tremorF = 4;
    if (t.quem) {
      const d = document.createElement('div'); d.className = 'livre';
      d.innerHTML = `<span class="med"><img src="${IMG('personagens/' + ARQ_AMIGO[t.quem])}" alt=""></span><b>${NOMES_AMIGO[t.quem]} livre!</b><i>💛</i>`;
      el.appendChild(d); setTimeout(() => som('coletar'), 250);
    }
    const m = document.createElement('img'); m.className = 'mural'; m.src = IMG('predios/1-mural'); m.alt = 'Mural da Amizade'; el.appendChild(m);
    hudSujo = true;
  }
}
window.addEventListener('resize', () => requestAnimationFrame(posTorres));

/* posição (em px da tela do jogo) do centro de uma casa */
function posCasa(c) {
  const sr = $('sJogo').getBoundingClientRect(), r = cv.getBoundingClientRect();
  return { x: r.left - sr.left + PAD + (c.c + .5) * cel, y: r.top - sr.top + PAD + (c.r + .5) * cel };
}
function posMeta(k) {
  const el = $('mt' + k); if (!el) return null;
  const sr = $('sJogo').getBoundingClientRect(), r = el.querySelector('img').getBoundingClientRect();
  return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 2 };
}
function chegou(k) {
  const g = G && G.goals[k]; if (!g) return;
  mostrado[k] = Math.max(g.left, mostrado[k] - 1); hudSujo = true;
  som('coletar'); const el = $('mt' + k); if (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}

/* ritmo das jogadas: 1 = original; menor = mais lento */
const VEL_JOGO = 0.55;
const Hk = {
  sound: n => som(n),
  wait: ms => new Promise(r => setTimeout(r, ms / VEL_JOGO)),
  aviao: alvos => new Promise(res => {
    const cv = $('tab'), R = cv.getBoundingClientRect(), d = document.createElement('div');
    d.innerHTML = IC.aviao(Math.round(R.width * .24)); d.style.cssText = `position:fixed;z-index:30;pointer-events:none;left:${R.left - R.width * .25}px;top:${R.top + R.height * .3}px;transition:transform .9s ease-in-out;filter:drop-shadow(0 10px 6px rgba(0,0,0,.35))`;
    document.body.appendChild(d); som('helice');
    requestAnimationFrame(() => requestAnimationFrame(() => { d.style.transform = `translate(${R.width * 1.4}px,${-R.height * .25}px) rotate(-8deg)`; }));
    setTimeout(res, 450); setTimeout(() => d.remove(), 1000);
  }),
  settle: () => new Promise(r => { settleRes.push(r); setTimeout(r, 1600 / VEL_JOGO); }),
  pop: (p, c, especial) => {
    RUN.pecas++;
    fx.dying.push({ p, t: agora(), x: p.x, y: p.y });
    const col = p.sp ? '#ffe14d' : COR_PARTICULA[p.col];
    const n = especial ? 16 : 8;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2.5 + Math.random() * 4.5; fx.part.push({ x: c.c + .5, y: c.r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, t: agora(), col, r: .05 + Math.random() * .08, estrela: Math.random() < .35 }); }
    fx.flashes.push({ x: c.c + .5, y: c.r + .5, t: agora(), col });
  },
  spawn: p => { p.s = .2; p.brilha = agora(); },
  unlock: c => { for (let i = 0; i < 10; i++) fx.part.push({ x: c.c + .5, y: c.r + .5, vx: (Math.random() - .5) * 7, vy: (Math.random() - .9) * 7, t: agora(), col: '#dfe6ee', r: .07 }); },
  blockHit: c => { tremor = agora(); tremorF = 2.5; const gelo = c.block && c.block.t === 'gelo' || (!c.block && fx.ultimoGelo === c); for (let i = 0; i < 12; i++) fx.part.push({ x: c.c + .5, y: c.r + .5, vx: (Math.random() - .5) * 8, vy: (Math.random() - .9) * 8, t: agora(), col: gelo ? ['#e8f8ff', '#9fd8ff', '#ffffff'][i % 3] : c.block && (c.block.t === 'celular' || c.block.t === 'viral') ? '#5b3a8c' : ['#c4702a', '#8e4e1c', '#f6b36a'][i % 3], r: .06 + Math.random() * .06, lasca: true }); },
  goal: (o, cell) => {
    hudSujo = true;
    const k = G.goals.indexOf(o);
    if (o.t === 'troll' || !cell || fx.voos.length > 36) { if (o.t !== 'troll') mostrado[k] = o.left; return; }
    const de = posCasa(cell), ate = posMeta(k); if (!ate) { mostrado[k] = o.left; return; }
    const spr = o.t === 'cor' ? 'p' + o.c : o.t === 'caixa' ? 'caixa1' : o.t === 'celular' ? 'celular2' : o.t === 'viral' ? 'celular1' : (window.RR_OB_INFO && RR_OB_INFO[o.t]) ? RR_OB_INFO[o.t].k : 'corrente';
    fx.voos.push({ k, de, ate, spr, t: agora() + Math.random() * 60, dur: 520 + Math.random() * 120 });
  },
  torre: (t, cell) => {
    const de = posCasa(cell), ate = centroTorre(t);
    if (!ate || fx.tiros.length > 40) { torreAtingida(t); return; }
    fx.tiros.push({ t0: agora() + Math.random() * 90, de, ate, torre: t, dur: 340 + Math.random() * 80 });
  },
  viral: y => { fx.textos.push({ t: 'Espalhou!', x: y.c + .5, y: y.r + .2, t0: agora() }); hudSujo = true; },
  agua: (p, cell, fogo) => {
    fx.dying.push({ p, t: agora(), x: cell.c, y: cell.r });
    const r = fogo.r;
    for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 4; fx.part.push({ x: fogo.c + .5, y: r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, t: agora(), col: i % 2 ? '#9fd8ff' : '#e8f4ff', r: .06 + Math.random() * .08 }); }
    fx.textos.push({ t: 'Apagou!', x: fogo.c + .5, y: r + .2, t0: agora() }); hudSujo = true;
  },
  troll: () => { hudSujo = true; som('troll-dano'); const t = document.querySelector('#castelo .vilaoGrande'); if (t) { t.classList.remove('dano'); void t.offsetWidth; t.classList.add('dano'); } trollFase(); },
  beam: (d, r, c) => { fx.beams.push({ d, r, c, t: agora() }); tremor = agora(); tremorF = 3; },
  boom: (r, c, R) => { fx.booms.push({ r, c, R, t: agora() }); tremor = agora(); tremorF = 4 + R; for (let i = 0; i < 18 + R * 6; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * (5 + R * 2); fx.part.push({ x: c + .5, y: r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, t: agora(), col: ['#ffe14d', '#ff9a2f', '#ff4d2e', '#fff'][i % 4], r: .06 + Math.random() * .1, estrela: i % 3 === 0 }); } },
  zap: (from, ts) => { fx.zaps.push({ f: from, ts: ts.slice(), t: agora() }); somRaio(Math.min(ts.length, 12)); },
  fly: (a, b, kind) => new Promise(res => fx.flies.push({ a, b, kind, t: agora(), res })),
  float: (t, c) => fx.textos.push({ t, x: c.c + .5, y: c.r + .5, t0: agora() }),
  cascade: n => {
    if (n >= 2) aviso(ELOGIOS[Math.min(ELOGIOS.length - 1, n - 2 + Math.floor(Math.random() * 2))]);
    RUN.combo = Math.max(RUN.combo, n);
    if (n === 2) voz('muito-bem'); else if (n === 3) { RRMeta.evento('combo3', 1); voz('combo', true); } else if (n === 4) voz('excelente', true);
    else if (n === 5) { S.cont.combo5 = (S.cont.combo5 || 0) + 1; guardar(); voz('incrivel', true); }
    if (n >= 4) RREfx.pop(n + 'x combo!', n >= 5 ? 'gde' : '');
  },
  toast: t => toast(t),
  moves: () => { hudSujo = true; if (G && G.moves === 5 && G.state === 'play') som('poucas-jogadas'); },
  idle: () => { ultimaAcao = agora(); hintPar = null; limpaDica(); },
  trollAttack: () => { const t = document.querySelector('#castelo .vilaoGrande'); if (t) { t.classList.remove('ataque'); void t.offsetWidth; t.classList.add('ataque'); const im = t.querySelector('img'); if (im) { im.src = IMG('personagens/troll-ataque'); setTimeout(() => { if (G && G.state === 'play') im.src = IMG('personagens/troll-corpo'); }, 1400); } } aviso('Fofoca do Troll!'); },
  end: r => setTimeout(() => r === 'won' ? vitoria() : (G && G.bombaExplodiu ? bombaExplodiu() : semJogadas()), 450)
};
let avisoT;

/* bomba de contagem regressiva: número no centro do círculo branco e pavio que encurta a cada jogada */
let bombaVista = 0;
const pavioAudio = new Audio('assets/audio/effects/pavio.mp3'); pavioAudio.loop = true; pavioAudio.preload = 'auto';
/* barulho de pavio aceso enquanto houver bomba na tela */
function pavioSom() {
  const quer = telaAtual === 'sJogo' && G && agora() - bombaVista < 300 && S.som && !S.mudo;
  if (quer) { pavioAudio.volume = Math.min(1, .4 * (S.volSom == null ? 70 : S.volSom) / 70); if (pavioAudio.paused) pavioAudio.play().catch(() => { }); }
  else if (!pavioAudio.paused) pavioAudio.pause();
}
function desenharBomba(x, b, cx0, cy0, cel) {
  const k = cel * 1.12 / 512, ox = cx0 - cel * .06, oy = cy0 - cel * .06, t0 = agora();
  const cd0 = b.cd0 || Math.max(b.cd, 1), f = Math.max(.05, Math.min(1, b.cd / cd0)), perigo = b.cd <= 2;
  const P = [[294, 118], [292, 68], [332, 60], [374, 94]];
  const bez = t => { const u = 1 - t; return [0, 1].map(i => u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]); };
  const tr = perigo ? Math.sin(t0 / 40) * cel * .012 : 0;
  x.save(); x.translate(tr, 0); x.lineCap = 'round'; x.lineJoin = 'round';
  bombaVista = t0;   // pisca o tempo todo
  { const pis = (Math.sin(t0 / 140) + 1) / 2; x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = .08 + .38 * pis; x.fillStyle = '#ff4a2e'; x.beginPath(); x.arc(ox + 232 * k, oy + 322 * k, cel * .5, 0, 6.29); x.fill(); x.restore(); }
  const N = 20, pts = []; for (let i = 0; i <= N; i++) { const [px, py] = bez(f * i / N); pts.push([ox + px * k, oy + py * k]); }
  const traco = (larg, cor) => { x.beginPath(); pts.forEach(([a, c], i) => i ? x.lineTo(a, c) : x.moveTo(a, c)); x.lineWidth = larg; x.strokeStyle = cor; x.stroke(); };
  traco(34 * k, '#5a2e0e'); traco(26 * k, '#d9a766'); traco(8 * k, '#f1cf9a');
  // faísca na ponta do pavio
  const [sx, sy] = pts[pts.length - 1], pul = 1 + Math.sin(t0 / 60) * .22, R = 30 * k * pul;
  const gr = x.createRadialGradient(sx, sy, 0, sx, sy, R); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, '#ffe14d'); gr.addColorStop(.7, 'rgba(255,120,20,.9)'); gr.addColorStop(1, 'rgba(255,80,0,0)');
  x.fillStyle = gr; x.beginPath(); x.arc(sx, sy, R, 0, 6.29); x.fill();
  x.fillStyle = '#fff6b0'; for (let i = 0; i < 6; i++) { const a = i * 1.047 + t0 / 140, rr = R * (i % 2 ? .95 : 1.35); x.beginPath(); x.arc(sx + Math.cos(a) * rr * .8, sy + Math.sin(a) * rr * .8, 2.2 * k * 4, 0, 6.29); x.globalAlpha = .75; x.fill(); x.globalAlpha = 1; }
  // número exatamente no centro do círculo branco
  const txt = String(Math.max(0, b.cd)), cxn = ox + 232 * k, cyn = oy + 322 * k;
  x.font = `900 ${cel * .42}px "Lilita One",Arial Black,Arial`; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const m = x.measureText(txt), asc = m.actualBoundingBoxAscent || cel * .3, desc = m.actualBoundingBoxDescent || 0;
  x.lineWidth = cel * .04; x.strokeStyle = '#fff'; x.fillStyle = perigo ? '#d0102e' : '#1f2f6a';
  const ty = cyn + (asc - desc) / 2; x.strokeText(txt, cxn, ty); x.fillText(txt, cxn, ty);
  x.restore();
}

function bannerDica(n) {
  let b = $('dicaBanner'); if (!b) { b = document.createElement('div'); b.id = 'dicaBanner'; $('sJogo').appendChild(b); }
  b.innerHTML = `💡 <b>${n > 1 ? 'Dica: há ' + n + ' jogadas possíveis' : 'Dica: há uma jogada possível'}</b><span>Troque as peças que estão pulsando</span>`; b.classList.add('on');
}
function limpaDica() { hintLista = []; const b = $('dicaBanner'); if (b) b.classList.remove('on'); }
function aviso(t) { const a = $('aviso'); a.textContent = t; a.classList.remove('on'); void a.offsetWidth; a.classList.add('on'); clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('on'), 1150); }

function iniciarFase(L) {
  faseL = L; const F = FASE(L), i = ilhaDeFase(L), I = ILHAS[i], esp = typeof L === 'string';
  const ceu = F.troll ? ['#3a1d7a', '#b48cff'] : I.ceu;
  const urlFundo = IMG('cenarios/' + (F.troll ? 'troll' : 'ilha-' + (CENARIO_IMG(i) + 1)));
  $('sJogo').style.background = `url("${urlFundo}") center top/cover no-repeat, linear-gradient(${ceu[0]}, ${ceu[1]} 70%)`;
  $('sJogo').style.setProperty('--fundo', `url("${urlFundo}")`);
  fx = novoFx();
  G = RRCore.makeGame(F, Hk);
  mostrado = G.goals.map(g => g.left);
  const usados = [];
  for (const k of ['foguete', 'dinamite', 'bola']) if (preSel[k] && S.inv[k] > 0) { S.inv[k]--; usados.push(k); S.cont.reforcos = (S.cont.reforcos || 0) + 1; RRMeta.evento('reforco', 1); }
  preSel = {};
  const presente = S.streak >= 3 ? ['foguete', 'dinamite', 'bola'] : S.streak === 2 ? ['foguete', 'dinamite'] : S.streak === 1 ? ['foguete'] : [];
  for (const k of usados.concat(presente)) G.addSpecial({ foguete: 'rocket', dinamite: 'din', bola: 'ball' }[k]);
  guardar();
  for (const row of G.cells) for (const c of row) if (c.p) { c.p.y = c.r - 9 - (7 - c.r) * .35 - Math.random() * .3; }
  $('retrato').innerHTML = retratoHtml(F, i, L);
  $('retrato').classList.toggle('vilao', !!F.troll);
  $('castelo').innerHTML = F.troll ? `<div class="vilaoGrande"${F.chefeFiltro && !chefeN(F) ? ` style="filter:${F.chefeFiltro}"` : ''}>${chefeN(F) ? `<img src="${IMG('personagens/chefe-' + chefeN(F))}" alt="${F.nome}" style="width:100%;height:auto;display:block">` : TROLL('100%')}</div>` : '';
  $('faseTag').textContent = esp ? `${TIPOS[F.tipo].nome} · ${F.nome}` : `Fase ${L + 1} · ${I.nome}`;
  $('tabFase').textContent = esp ? TIPOS[F.tipo].icone + ' Especial' : `Fase ${L + 1}`;
  montarEstrelas(F);
  $('faseTag').style.display = F.troll || F.torres ? 'none' : '';
  $('trollBar').classList.toggle('on', !!F.troll);
  if (F.troll) document.querySelector('#trollBar .nm span').textContent = F.nome;
  if (F.troll) $('trollFraco').innerHTML = `Ponto fraco: <img src="${URL_IC['p' + F.troll.fraco]}" alt="">${PECAS[F.troll.fraco].nome} (dano em dobro)`;
  metasHTML(); renderRef();
  mostrar('sJogo'); montarTorres(); medir();
  tocarMusica(...musicaDaFase(L)); evoluirChefe(1); chefeFase = 1; som('inicio-fase');
  RUN = { pecas: 0, combo: 0, reforcos: usados.length, t0: performance.now(), pausa: 0, pausaIni: 0 };
  { const v = S.inimigos; if (F.troll) v.troll = 1; for (const g of F.goals) { if (g.t === 'celular' || g.t === 'viral') v.celular = 1; if (g.t === 'torre') v.torre = 1; if (g.t === 'gelo') v.gelo = 1; if (g.t === 'corrente') v.corrente = 1; if (g.t === 'gigante') { v.gigante = 1; v.trolinho = 1; } } guardar(); }
  voz('prepare-se', true); setTimeout(() => voz('vamos-comecar', true), 1700);
  ultimaAcao = agora(); refSel = null; selCel = null;
  setTimeout(() => aviso('Prepare-se!'), 250); setTimeout(() => aviso(F.troll ? 'Derrote o Troll!' : 'Vamos começar!'), 1700);
  { const vistos = (S.obvistos = S.obvistos || []), novos = []; const vi = new Set(); for (const row of G.cells) for (const cc of row) { if (cc.block && RR_OB_INFO[cc.block.t]) vi.add(cc.block.t); if (cc.sub) vi.add(cc.sub); }
    vi.forEach(t => { if (!vistos.includes(t)) { vistos.push(t); novos.push(t); } });
    guardar(); novidadesDaFase(L, novos); }
  if (F.agua) setTimeout(() => toast('Faça a gota descer até o fogo da coluna dela!'), 1500);
  if (F.viral) setTimeout(() => toast('Quebre os celulares! Se passarem 3 jogadas sem quebrar nenhum, eles se multiplicam.'), 1500);
  if (F.torres) setTimeout(() => toast('Derrube as Torres da Fofoca para libertar os amigos presos!'), 1500);
}
let estMax = 1, estLim = [0, 0, 0];
function montarEstrelas(F) {
  const e = F.estrelas || [1500, 2200];
  estMax = e[1] * 1.12; estLim = [Math.round(e[0] * .45), e[0], e[1]];
  [1, 2, 3].forEach(k => { const el = $('e' + k); el.style.left = Math.min(97, 100 * estLim[k - 1] / estMax) + '%'; el.classList.remove('on'); });
  $('estFill').style.width = '0';
}
function atualizarEstrelas() {
  if (!G) return;
  { const e = $('nPts'), v = G.pontos | 0, ant = +e.dataset.v || 0; e.textContent = RRMeta.fmtN(v); if (v > ant) { e.classList.remove('sobe'); void e.offsetWidth; e.classList.add('sobe'); } e.dataset.v = v; }
  $('estFill').style.width = Math.min(100, 100 * G.pontos / estMax) + '%';
  [1, 2, 3].forEach(k => { const el = $('e' + k), on = G.pontos >= estLim[k - 1]; if (on && !el.classList.contains('on')) { el.classList.add('on'); som('estrela'); } });
}
function estrelasFinais(sobra) {
  const pts = G.pontos + sobra * 60, e = FASE(faseL).estrelas || [1500, 2200];
  return 1 + (pts >= e[0] ? 1 : 0) + (pts >= e[1] ? 1 : 0);
}
function metasHTML() {
  $('metas').innerHTML = G.goals.map((g, k) => `<div class="meta" id="mt${k}">${iconeMeta(g)}<b>${g.t === 'troll' ? g.left : g.left}</b></div>`).join('');
}
let hudSujo = true;
function atualizarHud() {
  if (!G) return;
  $('nJog').textContent = Math.max(0, G.moves); $('jog').classList.toggle('pouco', G.moves <= 5 && G.state === 'play');
  G.goals.forEach((g, k) => {
    const el = $('mt' + k); if (!el) return;
    const v = g.t === 'troll' ? g.left : mostrado[k];
    el.querySelector('b').innerHTML = v > 0 ? v : '&nbsp;';
    if (v <= 0 && !el.querySelector('.ok')) el.insertAdjacentHTML('beforeend', `<span class="ok">${IC.check(22)}</span>`);
  });
  atualizarEstrelas();
  if (G.troll) { $('trollHp').classList.toggle('pisca', G.troll.hp > 0 && G.troll.hp <= G.troll.max / 2); $('trollHp').style.width = (100 * G.troll.hp / G.troll.max) + '%'; $('trollNum').textContent = `${G.troll.hp}/${G.troll.max}`; }
}
function renderRef() {
  $('reforcos').innerHTML = ['martelo', 'ariete', 'broca', 'varinha', 'aviao'].filter(refLiberado).map(k => `<button class="ref ${refSel === k ? 'sel' : ''}" data-k="${k}" aria-label="${NOMES_REF[k]}">${IC[k](44)}<span class="q ${S.inv[k] ? '' : 'mais'}">${S.inv[k] || '+'}</span></button>`).join('');
  $('dicaRef').textContent = refSel ? (refSel === 'varinha' || refSel === 'aviao' ? `Toque no tabuleiro para usar: ${NOMES_REF[refSel]}` : `Toque numa peça para usar: ${NOMES_REF[refSel]}`) : '';
}
$('reforcos').onclick = e => {
  const b = e.target.closest('button'); if (!b || !G || !G.canAct()) return; som('click');
  const k = b.dataset.k;
  if (!(S.inv[k] > 0)) { const it = LOJA.find(x => x.k === k);
    if (S.moedas >= it.preco) { S.moedas -= it.preco; S.inv[k] = 1; guardar(); som('moeda'); toast(`${it.nome} comprado por ${it.preco} moedas`); }
    else { toast(`Sem ${it.nome}. Você precisa de ${it.preco} moedas.`); return; } }
  refSel = refSel === k ? null : k; renderRef();
};
$('btPausa').onclick = () => {
  som('click'); RUN.pausaIni = performance.now();
  const volta = () => { if (RUN.pausaIni) { RUN.pausa += performance.now() - RUN.pausaIni; RUN.pausaIni = 0; } };
  janela(`${htmlVolume()}
    <div class="botoes menuPausa"><button class="btn" data-a="fechar">Continuar</button>
    <button class="btn laranja peq" data-a="reiniciar">Jogar de novo</button>
    <button class="btn azul peq" data-a="reino">Voltar ao mapa</button>
    <button class="btn azul peq" data-a="cheia">${document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia'}</button>
    <p class="peqAviso">Jogar de novo ou sair da fase custa 1 vida.</p></div>`,
    { rib: 'Configurações', aoFechar: volta, acao: a => {
      if (trocarSomMusica(a)) { volta(); $('btPausa').click(); }
      else if (a === 'cheia') { telaCheia(); fecharJanela(); volta(); }
      else if (a === 'reiniciar') { const L = faseL; volta(); perderVida(); fecharJanela(); if (S.vidas <= 0) sairDaFase(); else RREfx.cobrir('fade', () => { G = null; iniciarFase(L); }); }
      else if (a === 'mapa' || a === 'reino') { volta(); perderVida(); fecharJanela(); RREfx.cobrir('fade', () => { G = null; mostrar(a === 'mapa' ? 'sMapa' : 'sReino'); }).then(() => anunciarLiberacoes()); }
    } });
};
function sairDaFase() { RREfx.cobrir('fade', () => { G = null; mostrar(typeof faseL === 'string' ? 'sMapa' : 'sReino'); }).then(() => anunciarLiberacoes()); }
$('btSair').onclick = () => {
  som('click');
  janela(`<p style="font-weight:900;margin-top:0">Quer sair desta fase?</p><p style="font-size:14px">Se sair agora, você perde 1 vida. Seu progresso continua salvo.</p>
    <div class="botoes"><button class="btn" data-a="fechar">Continuar jogando</button><button class="btn azul peq" data-a="reino">Voltar ao mapa</button></div>`,
    { rib: 'Sair', acao: a => { if (a === 'reino') { perderVida(); fecharJanela(); sairDaFase(); } } });
};

/* ----- entrada ----- */
function celulaEm(ev) {
  const r = cv.getBoundingClientRect();
  const c = Math.floor((ev.clientX - r.left - PAD) / cel), rr = Math.floor((ev.clientY - r.top - PAD) / cel);
  return G && G.at(rr, c);
}
cv.addEventListener('pointerdown', ev => {
  if (!G || !G.canAct()) return;
  const c = celulaEm(ev); if (!c || !c.on) return;
  cv.setPointerCapture(ev.pointerId);
  arrasto = { c, x: ev.clientX, y: ev.clientY, feito: false };
  ultimaAcao = agora(); hintPar = null; limpaDica();
});
cv.addEventListener('pointermove', ev => {
  if (!arrasto || arrasto.feito || refSel) return;
  const dx = ev.clientX - arrasto.x, dy = ev.clientY - arrasto.y;
  if (Math.hypot(dx, dy) < cel * .35) return;
  arrasto.feito = true;
  const a = arrasto.c, b = Math.abs(dx) > Math.abs(dy) ? G.at(a.r, a.c + Math.sign(dx)) : G.at(a.r + Math.sign(dy), a.c);
  selCel = null;
  if (b && b.on) G.swap(a, b);
});
cv.addEventListener('pointerup', async ev => {
  if (!arrasto) return;
  const a = arrasto; arrasto = null;
  if (a.feito || !G.canAct()) return;
  const c = a.c;
  if (refSel) {
    const k = refSel; if (!(S.inv[k] > 0)) return;
    S.inv[k]--; S.cont.reforcos = (S.cont.reforcos || 0) + 1; RUN.reforcos++; RRMeta.evento('reforco', 1); guardar(); refSel = null; renderRef();
    await G.booster(k, c); return;
  }
  if (G.swappable(c) && c.p.sp) { selCel = null; G.tap(c); return; }
  if (selCel && selCel !== c && Math.abs(selCel.r - c.r) + Math.abs(selCel.c - c.c) === 1) { const s = selCel; selCel = null; G.swap(s, c); return; }
  selCel = G.swappable(c) ? (selCel === c ? null : c) : null;
});

/* ----- desenho ----- */
let tAnt = agora();
function quadro() {
  requestAnimationFrame(quadro);
  const t = agora(), dt = Math.min(.05, (t - tAnt) / 1000) * VEL_JOGO; tAnt = t;
  pavioSom();
  if (telaAtual !== 'sJogo' || !G) return;
  if (hudSujo) { atualizarHud(); hudSujo = false; }
  let parado = true;
  for (const row of G.cells) for (const c of row) {
    const p = c.p; if (!p) continue;
    const dx = c.c - p.x, dy = c.r - p.y, d = Math.hypot(dx, dy);
    if (d > .001) {
      parado = false;
      p.v = Math.min(24, (p.v || 6) + 60 * dt);
      const st = Math.min(d, p.v * dt);
      p.x += dx / d * st; p.y += dy / d * st;
      if (st >= d) { p.x = c.c; p.y = c.r; if (p.v > 9) p.pulo = t; p.v = 0; }
    }
    if (p.s < 1) { p.s = Math.min(1, p.s + dt * 4.5); parado = false; }
  }
  if (parado && settleRes.length) { const rs = settleRes; settleRes = []; rs.forEach(r => r()); }
  if ($('modal').classList.contains('on') || $('historia').classList.contains('on')) ultimaAcao = t;
  if (G.canAct() && !hintPar && t - ultimaAcao > 3000) { hintPar = G.hint(); hintLista = G.hints ? G.hints(4) : (hintPar ? [hintPar] : []); if (hintPar) bannerDica(hintLista.length); }
  desenhar(t);
  desenharTopo(t);
}
requestAnimationFrame(quadro);

function estrelinha(x, px, py, r) {
  x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .35 : r; x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } x.closePath(); x.fill();
}
function desenhar(t) {
  const x = cx;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, cv.width, cv.height);
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const k0 = (t - tremor) / 220, sh = k0 < 1 ? (Math.random() - .5) * tremorF * (1 - k0) : 0, sv = k0 < 1 ? (Math.random() - .5) * tremorF * (1 - k0) : 0;
  x.translate(sh, sv);
  if (fundoTab) x.drawImage(fundoTab, 0, 0, W + PAD * 2, Hh + PAD * 2);
  x.translate(PAD, PAD);
  if (selCel) { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 3; x.shadowColor = '#ffe14d'; x.shadowBlur = 12; x.beginPath(); x.roundRect(selCel.c * cel + 2, selCel.r * cel + 2, cel - 4, cel - 4, 8); x.stroke(); x.restore(); }
  // flashes de luz atrás das peças que somem
  for (let i = fx.flashes.length - 1; i >= 0; i--) {
    const f = fx.flashes[i], k = (t - f.t) / 260; if (k >= 1) { fx.flashes.splice(i, 1); continue; }
    const g = x.createRadialGradient(f.x * cel, f.y * cel, 0, f.x * cel, f.y * cel, cel * (.4 + k * .5));
    g.addColorStop(0, `rgba(255,255,255,${.85 * (1 - k)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(f.x * cel - cel, f.y * cel - cel, cel * 2, cel * 2);
  }
  // fogo da raiva: ocupa a última casa da coluna; linha pontilhada liga a gota ao fogo
  if (G.fogos && G.fogos.length) for (const f of G.fogos) {
    if (!f.aceso) continue; const r = f.r;
    let gr = -1; for (let rr = r - 1; rr >= 0; rr--) { const y = G.cells[rr][f.c]; if (y.p && y.p.item === 'agua') { gr = rr; break; } }
    if (gr >= 0) {
      x.save(); x.strokeStyle = 'rgba(120,200,255,.85)'; x.lineWidth = Math.max(3, cel * .07); x.setLineDash([cel * .1, cel * .14]); x.lineDashOffset = -t / 40;
      x.beginPath(); x.moveTo((f.c + .5) * cel, (gr + .85) * cel); x.lineTo((f.c + .5) * cel, (r + .15) * cel); x.stroke(); x.restore();
    }
    const cx = (f.c + .5) * cel, cy = (r + .5) * cel;
    x.save(); x.fillStyle = '#4a1606'; x.beginPath(); x.roundRect(f.c * cel + 3, r * cel + 3, cel - 6, cel - 6, 10); x.fill();
    const g = x.createRadialGradient(cx, cy + cel * .2, 0, cx, cy + cel * .2, cel * .6);
    g.addColorStop(0, 'rgba(255,170,40,.9)'); g.addColorStop(1, 'rgba(200,40,0,.2)'); x.fillStyle = g; x.fill();
    x.lineWidth = 3; x.strokeStyle = '#ff7a1a'; x.stroke(); x.restore();
    if (SP.fogo) { const fl = 1 + Math.sin(t / 90 + f.c * 1.7) * .07; x.save(); x.translate(cx, (r + 1.02) * cel); x.scale(1, fl); x.drawImage(SP.fogo, -cel * .6, -cel * 1.15, cel * 1.2, cel * 1.2); x.restore(); }
  }
  if (G.cartasResta != null) for (let cc = 0; cc < G.COLS; cc++) {
    const fr = G.fundo[cc]; if (fr < 0) continue;
    x.save(); const gy = x.createLinearGradient(0, (fr - 1) * cel, 0, (fr + 1) * cel); gy.addColorStop(0, 'rgba(255,210,63,0)'); gy.addColorStop(1, 'rgba(255,210,63,.5)');
    x.fillStyle = gy; x.fillRect(cc * cel + 2, (fr - 1) * cel, cel - 4, cel * 2 - 2); x.restore();
  }
  // obstáculos
  for (const row of G.cells) for (const c of row) if (c.block && /^(gigante|trollM|trollP)$/.test(c.block.t)) {
    const b = c.block, gig = b.t === 'gigante';
    if (gig && b.cells[0] !== c) continue;
    const tam = gig ? 2 : 1, x0 = c.c * cel, y0 = c.r * cel, w = cel * tam, bal = Math.sin(t / 260 + c.c) * cel * .03;
    x.save(); x.fillStyle = 'rgba(70,20,140,.55)'; x.strokeStyle = '#b48cff'; x.lineWidth = 3; x.beginPath(); x.roundRect(x0 + 3, y0 + 3, w - 6, w - 6, 12); x.fill(); x.stroke(); x.restore();
    const im = b.t === 'trollP' ? IMG_TPEQ : IMG_TGIG;
    if (im.complete && im.naturalWidth) { const s2 = b.t === 'trollP' ? .82 : .96, ww = w * s2, hh = ww * im.naturalHeight / im.naturalWidth, hf = Math.min(hh, w * .98), wf = hf * im.naturalWidth / im.naturalHeight; x.drawImage(im, x0 + (w - wf) / 2, y0 + w - hf - cel * .02 + bal, wf, hf); }
    // vida em bolinhas
    const n = b.max, r0 = cel * .09; for (let i = 0; i < n; i++) { const cx = x0 + w / 2 + (i - (n - 1) / 2) * r0 * 2.6, cy = y0 + cel * .12; x.beginPath(); x.arc(cx, cy, r0, 0, 6.29); x.fillStyle = i < b.hp ? '#ff3b5c' : 'rgba(255,255,255,.35)'; x.fill(); x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); }
  }
  for (const row of G.cells) for (const c of row) if (c.sub === 'geleia' && SP.sub_geleia) x.drawImage(SP.sub_geleia, c.c * cel, c.r * cel, cel, cel);
  for (const row of G.cells) for (const c of row) if (c.block && c.block.t !== 'fogo' && !/^(gigante|trollM|trollP)$/.test(c.block.t)) {
    const novo = window.RR_OB_INFO && (RR_OB_INFO[c.block.t] || c.block.t === 'neve');
    const k = novo ? 'ob_' + c.block.t : c.block.t === 'caixa' ? 'caixa' + Math.min(2, c.block.hp) : c.block.t === 'gelo' ? 'gelo' + Math.min(3, c.block.hp) : c.block.t === 'viral' ? 'celular1' : 'celular' + Math.min(2, c.block.hp);
    if (c.block.t === 'viral') { const pu = .5 + Math.sin(agora() / 220 + c.c + c.r) * .5; x.save(); x.globalAlpha = .35 + pu * .35; x.fillStyle = '#ff3b5c'; x.beginPath(); x.roundRect(c.c * cel + 2, c.r * cel + 2, cel - 4, cel - 4, 10); x.fill(); x.restore(); }
    if (SP[k]) x.drawImage(c.block.t === 'gelo' ? geloCor(SP[k], k, c) : SP[k], c.c * cel - cel * .06, c.r * cel - cel * .06, cel * 1.12, cel * 1.12); // blocos encostados, sem vão entre eles
    if (novo) { const b = c.block, cx0 = c.c * cel, cy0 = c.r * cel; if (b.max > 1) for (let i = 0; i < b.max; i++) { x.beginPath(); x.arc(cx0 + cel * (.5 + (i - (b.max - 1) / 2) * .16), cy0 + cel * .9, cel * .05, 0, 6.29); x.fillStyle = i < b.hp ? '#ffd23f' : 'rgba(0,0,0,.45)'; x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#2a1a0e'; x.stroke(); }
      if (b.t === 'bomba') desenharBomba(x, b, cx0, cy0, cel); }
    if (c.block.troll) { x.save(); x.globalAlpha = .38; x.fillStyle = '#6b2fd6'; x.beginPath(); x.roundRect(c.c * cel + 3, c.r * cel + 3, cel - 6, cel - 6, 8); x.fill(); x.restore(); }
  }
  // peças
  x.save(); x.beginPath(); x.rect(-2, -2, W + 4, Hh + 4); x.clip();
  const hl = hintPar && G.canAct() ? hintLista : null, hpDe = c => hl && hl.find(h => h[0] === c || h[1] === c);
  for (const row of G.cells) for (const c of row) {
    const p = c.p; if (!p) continue;
    let ex = 0, ey = 0, esc = p.s, sx = 1, sy = 1;
    const hp = hpDe(c); if (hp) { const w = Math.sin(t / 110) * .07; if (hp[0] === hp[1]) esc *= 1 + Math.abs(w); else { const s = c === hp[0] ? 1 : -1; ex = (hp[1].c - hp[0].c) * w * s; ey = (hp[1].r - hp[0].r) * w * s; } }
    if (p.pulo && t - p.pulo < 200) { const k = (t - p.pulo) / 200, b = Math.sin(k * Math.PI) * .16; sx = 1 + b; sy = 1 - b; }
    if (arrasto && arrasto.c === c && !arrasto.feito) esc *= 1.08;
    desenharPeca(x, p, (p.x + ex) * cel, (p.y + ey) * cel, esc, sx, sy, t);
  }
  for (const row of G.cells) for (const c of row) if (c.sub === 'grama' && SP.sub_grama) { x.save(); x.globalAlpha = .9; x.drawImage(SP.sub_grama, c.c * cel, c.r * cel, cel, cel); x.restore(); }
  for (let i = fx.dying.length - 1; i >= 0; i--) {
    const d = fx.dying[i], k = (t - d.t) / 220;
    if (k >= 1) { fx.dying.splice(i, 1); continue; }
    x.save(); x.globalAlpha = 1 - k * k; desenharPeca(x, d.p, d.x * cel, d.y * cel, 1 + Math.sin(k * Math.PI) * .35 - k * .4, 1, 1, t); x.restore();
  }
  x.restore();
  for (const row of G.cells) for (const c of row) if (c.lock && SP.corrente) x.drawImage(SP.corrente, c.c * cel, c.r * cel, cel, cel);
  // foguetes voando pela linha/coluna
  for (let i = fx.beams.length - 1; i >= 0; i--) {
    const b = fx.beams[i], k = (t - b.t) / 420; if (k >= 1) { fx.beams.splice(i, 1); continue; }
    const cxp = (b.c + .5) * cel, cyp = (b.r + .5) * cel, dist = k * 9 * cel;
    x.save(); x.globalAlpha = Math.min(1, (1 - k) * 2);
    const g = b.d === 'h' ? x.createLinearGradient(0, cyp - cel * .5, 0, cyp + cel * .5) : x.createLinearGradient(cxp - cel * .5, 0, cxp + cel * .5, 0);
    g.addColorStop(0, 'rgba(255,200,80,0)'); g.addColorStop(.5, 'rgba(255,255,220,.95)'); g.addColorStop(1, 'rgba(255,200,80,0)'); x.fillStyle = g;
    if (b.d === 'h') x.fillRect(cxp - dist, cyp - cel * .5, dist * 2, cel); else x.fillRect(cxp - cel * .5, cyp - dist, cel, dist * 2);
    const spr = SP[b.d === 'h' ? 'rh' : 'rv'];
    if (spr) for (const s of [-1, 1]) {
      const px = b.d === 'h' ? cxp + s * dist : cxp, py = b.d === 'h' ? cyp : cyp + s * dist;
      x.save(); x.translate(px, py); x.drawImage(spr, -cel * .55, -cel * .55, cel * 1.1, cel * 1.1); x.restore();
      x.fillStyle = '#ffe14d'; for (let j = 0; j < 3; j++) estrelinha(x, px - (b.d === 'h' ? s * cel * (.6 + j * .35) : 0) + (Math.random() - .5) * 6, py - (b.d === 'v' ? s * cel * (.6 + j * .35) : 0) + (Math.random() - .5) * 6, cel * .12);
    }
    x.restore();
  }
  // explosões
  for (let i = fx.booms.length - 1; i >= 0; i--) {
    const b = fx.booms[i], k = (t - b.t) / 520; if (k >= 1) { fx.booms.splice(i, 1); continue; }
    const cxp = (b.c + .5) * cel, cyp = (b.r + .5) * cel, R = (b.R + .7) * cel;
    x.save();
    const g = x.createRadialGradient(cxp, cyp, 0, cxp, cyp, R * (.4 + k));
    g.addColorStop(0, `rgba(255,255,230,${1 - k})`); g.addColorStop(.4, `rgba(255,200,60,${.8 * (1 - k)})`); g.addColorStop(1, 'rgba(255,90,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cxp, cyp, R * (.4 + k), 0, 7); x.fill();
    x.strokeStyle = `rgba(255,255,255,${1 - k})`; x.lineWidth = cel * .18 * (1 - k); x.beginPath(); x.arc(cxp, cyp, R * k * 1.1, 0, 7); x.stroke();
    x.restore();
  }
  // raios da Bola da Amizade: arcos elétricos azul-violeta com brilho, um depois do outro, e faíscas onde a peça se transforma
  for (let i = fx.zaps.length - 1; i >= 0; i--) {
    const z = fx.zaps[i], DUR = 760, k = (t - z.t) / DUR; if (k >= 1) { fx.zaps.splice(i, 1); continue; }
    const x0 = (z.f.c + .5) * cel, y0 = (z.f.r + .5) * cel;
    x.save(); x.globalCompositeOperation = 'lighter'; x.lineJoin = 'round'; x.lineCap = 'round';
    // clarão na bola
    const fl = Math.max(0, 1 - k * 2.2); if (fl > 0) { const gr = x.createRadialGradient(x0, y0, 0, x0, y0, cel * 1.6); gr.addColorStop(0, `rgba(255,255,255,${fl * .7})`); gr.addColorStop(.4, `rgba(170,110,255,${fl * .35})`); gr.addColorStop(1, 'rgba(120,80,255,0)'); x.fillStyle = gr; x.beginPath(); x.arc(x0, y0, cel * 1.6, 0, 7); x.fill(); }
    z.ts.forEach((y, n) => {
      const ini = Math.min(.45, n * .035), kk = (k - ini) / (1 - ini); if (kk <= 0 || kk >= 1) return;
      const x1 = (y.c + .5) * cel, y1 = (y.r + .5) * cel, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, al = Math.min(1, (1 - kk) * 2.2);
      for (const [lw, col, bl] of [[cel * .15, 'rgba(90,60,230,.28)', 14], [cel * .06, 'rgba(90,170,255,.8)', 8], [cel * .022, '#eaf6ff', 3]]) {
        x.lineWidth = lw; x.strokeStyle = col; x.shadowColor = '#9b6cff'; x.shadowBlur = bl; x.globalAlpha = al; x.beginPath(); x.moveTo(x0, y0);
        for (let s = 1; s < 8; s++) { const f = s / 8, off = (Math.random() - .5) * cel * .55 * Math.sin(f * Math.PI); x.lineTo(x0 + dx * f + nx * off, y0 + dy * f + ny * off); }
        x.lineTo(x1, y1); x.stroke();
      }
      x.globalAlpha = al; x.fillStyle = '#fff'; x.shadowBlur = 16; x.beginPath(); x.arc(x1, y1, cel * (.06 + .16 * (1 - kk)), 0, 7); x.fill();
      x.strokeStyle = '#ffe97a'; x.lineWidth = 2; for (let q = 0; q < 4; q++) { const ang = q * Math.PI / 2 + kk * 3; x.beginPath(); x.moveTo(x1 + Math.cos(ang) * cel * .1, y1 + Math.sin(ang) * cel * .1); x.lineTo(x1 + Math.cos(ang) * cel * (.25 + .3 * kk), y1 + Math.sin(ang) * cel * (.25 + .3 * kk)); x.stroke(); }
    });
    x.restore();
  }
  for (let i = fx.flies.length - 1; i >= 0; i--) {
    const f = fx.flies[i], k = Math.min(1, (t - f.t) / 480);
    const px = f.a.c + (f.b.c - f.a.c) * k, py = f.a.r + (f.b.r - f.a.r) * k - Math.sin(k * Math.PI) * 1.4;
    const spr = SP[f.kind === 'spin' ? 'spin' : f.kind];
    if (spr) { x.save(); x.translate((px + .5) * cel, (py + .5) * cel); x.rotate(t / 50); x.drawImage(spr, -cel * .6, -cel * .6, cel * 1.2, cel * 1.2); x.restore(); }
    if (k >= 1) { fx.flies.splice(i, 1); f.res(); }
  }
  for (let i = fx.part.length - 1; i >= 0; i--) {
    const p = fx.part[i], k = (t - p.t) / 700; if (k >= 1) { fx.part.splice(i, 1); continue; }
    const s = (t - p.t) / 1000, px = (p.x + p.vx * s) * cel, py = (p.y + p.vy * s + 10 * s * s) * cel;
    x.globalAlpha = 1 - k; x.fillStyle = p.col;
    if (p.estrela) estrelinha(x, px, py, p.r * cel * 1.6);
    else if (p.lasca) { x.save(); x.translate(px, py); x.rotate(s * 12); x.fillRect(-p.r * cel, -p.r * cel * .5, p.r * cel * 2, p.r * cel); x.restore(); }
    else { x.beginPath(); x.arc(px, py, p.r * cel, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  for (let i = fx.textos.length - 1; i >= 0; i--) {
    const f = fx.textos[i], k = (t - f.t0) / 900; if (k >= 1) { fx.textos.splice(i, 1); continue; }
    x.save(); x.globalAlpha = 1 - k * k; x.font = `${cel * .55}px "Lilita One"`; x.textAlign = 'center'; x.lineWidth = 6; x.strokeStyle = '#7a2a00'; x.fillStyle = '#ffe14d';
    const xx = Math.min(W - cel * 1.6, Math.max(cel * 1.6, f.x * cel)), yy = (f.y - k) * cel; x.strokeText(f.t, xx, yy); x.fillText(f.t, xx, yy); x.restore();
  }
}
function desenharPeca(x, p, px, py, esc, sx, sy, t) {
  const img = p.item ? SP.gota : p.sp ? SP[p.sp] : SP['p' + p.col]; if (!img) return;
  if (p.item === 'carta') {
    const cx = px + cel / 2, cy = py + cel / 2, pul = 1 + .05 * Math.sin(t / 170);
    x.save(); const g = x.createRadialGradient(cx, cy, 0, cx, cy, cel * .55 * pul);
    g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(.65, 'rgba(255,190,60,.55)'); g.addColorStop(1, 'rgba(255,150,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, cel * .55 * pul, 0, 6.29); x.fill(); x.restore();
    const s2 = cel * 1.02 * esc * pul; if (IMG_CARTA.complete && IMG_CARTA.naturalWidth) { const w2 = s2 * .95, h2 = w2 * IMG_CARTA.naturalHeight / IMG_CARTA.naturalWidth; x.drawImage(IMG_CARTA, cx - w2 / 2, cy - h2 / 2, w2, h2); } else x.drawImage(CARTA_CV, cx - s2 / 2, cy - s2 / 2, s2, s2);
    return;
  }
  if (p.item) {
    // gota d'água: bolha azul brilhante, maior que as peças comuns
    const cx = px + cel / 2, cy = py + cel / 2, pul = 1 + .05 * Math.sin(t / 160);
    x.save(); const g = x.createRadialGradient(cx, cy, 0, cx, cy, cel * .5 * pul);
    g.addColorStop(0, 'rgba(200,240,255,.95)'); g.addColorStop(.7, 'rgba(90,180,255,.75)'); g.addColorStop(1, 'rgba(40,120,230,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, cel * .5 * pul, 0, 6.29); x.fill(); x.restore();
    const s2 = cel * 1.05 * esc * pul; x.drawImage(img, cx - s2 / 2, cy - s2 / 2, s2, s2);
    // setinha para baixo
    x.save(); x.fillStyle = '#ffffff'; x.strokeStyle = '#1f5fbf'; x.lineWidth = 2; const ay = py + cel * .98 + Math.sin(t / 200) * cel * .04;
    x.beginPath(); x.moveTo(cx - cel * .12, ay - cel * .08); x.lineTo(cx + cel * .12, ay - cel * .08); x.lineTo(cx, ay + cel * .06); x.closePath(); x.fill(); x.stroke(); x.restore();
    return;
  }
  const s = cel * 1.04 * esc, o = (cel - s) / 2;
  if (p.sp) {
    x.save(); const pul = .5 + .25 * Math.sin(t / 180);
    const g = x.createRadialGradient(px + cel / 2, py + cel / 2, 0, px + cel / 2, py + cel / 2, cel * .55);
    g.addColorStop(0, `rgba(255,250,200,${pul})`); g.addColorStop(1, 'rgba(255,250,200,0)'); x.fillStyle = g; x.fillRect(px, py, cel, cel); x.restore();
  }
  if (sx !== 1 || sy !== 1) { x.save(); x.translate(px + cel / 2, py + cel); x.scale(sx, sy); x.drawImage(img, -s / 2, -cel + o, s, s); x.restore(); }
  else x.drawImage(img, px + o, py + o, s, s);
  if (p.brilha && t - p.brilha < 500) { const k = (t - p.brilha) / 500; x.save(); x.globalAlpha = 1 - k; x.fillStyle = '#fff'; estrelinha(x, px + cel * .75, py + cel * .25, cel * .25 * (1 - k * .5)); x.restore(); }
}
/* camada por cima de tudo: peças voando até as metas */
function desenharTopo(t) {
  const x = fx2; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, fxc.width, fxc.height); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  for (let i = fx.tiros.length - 1; i >= 0; i--) {
    const v = fx.tiros[i], k0 = (t - v.t0) / v.dur; if (k0 < 0) continue;
    if (k0 >= 1) { fx.tiros.splice(i, 1); torreAtingida(v.torre); continue; }
    const k = k0 * k0 * (3 - 2 * k0), px = v.de.x + (v.ate.x - v.de.x) * k, py = v.de.y + (v.ate.y - v.de.y) * k;
    const g = x.createLinearGradient(px, py, px, py + cel * 1.4); g.addColorStop(0, 'rgba(255,240,160,.95)'); g.addColorStop(1, 'rgba(255,140,40,0)');
    x.fillStyle = g; x.fillRect(px - cel * .09, py, cel * .18, cel * 1.4);
    const img = SP.rv; if (img) { x.save(); x.translate(px, py); x.rotate(Math.atan2(v.ate.x - v.de.x, -(v.ate.y - v.de.y)) * .5); x.drawImage(img, -cel * .32, -cel * .32, cel * .64, cel * .64); x.restore(); }
    x.save(); x.globalAlpha = .6; x.fillStyle = '#fff6b0'; estrelinha(x, px + (Math.random() - .5) * 6, py + cel * .5, cel * .1); x.restore();
  }
  for (let i = fx.voos.length - 1; i >= 0; i--) {
    const v = fx.voos[i]; const k0 = (t - v.t) / v.dur; if (k0 < 0) continue;
    if (k0 >= 1) { fx.voos.splice(i, 1); chegou(v.k); continue; }
    const k = k0 < .5 ? 2 * k0 * k0 : 1 - Math.pow(-2 * k0 + 2, 2) / 2;
    const mx = (v.de.x + v.ate.x) / 2 + (v.de.x < v.ate.x ? -60 : 60), my = Math.min(v.de.y, v.ate.y) - 40;
    const px = (1 - k) * (1 - k) * v.de.x + 2 * (1 - k) * k * mx + k * k * v.ate.x, py = (1 - k) * (1 - k) * v.de.y + 2 * (1 - k) * k * my + k * k * v.ate.y;
    const tam = cel * (1.05 - k * .35) * (1 + Math.sin(k0 * Math.PI) * .25);
    const img = SP[v.spr];
    x.save(); x.globalAlpha = .35; x.fillStyle = '#fff6b0'; estrelinha(x, px, py, tam * .7); x.restore();
    if (img) x.drawImage(img, px - tam / 2, py - tam / 2, tam, tam);
  }
}


/* ================= FESTA: fogos de artifício com som ================= */
let festaAte = 0, festaRaf = 0;
function festaFogos(seg) {
  festaAte = Math.max(festaAte, performance.now() + seg * 1000);
  tocarMusica('musica-final');
  let cv = $('fogosCv');
  if (!cv) { cv = document.createElement('canvas'); cv.id = 'fogosCv'; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999'; document.body.appendChild(cv); }
  if (festaRaf) return;
  const x = cv.getContext('2d'), fogs = [], parts = [];
  const CORES = ['#ffd23f', '#ff4d6d', '#4fd8ff', '#7dff6b', '#c77dff', '#ff9a2f', '#ffffff'];
  let ult = 0, ultFesta = 0, ultCanhao = 0;
  const passo = t => {
    const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    const vivo = t < festaAte;
    // lança foguetes (às vezes em rajada)
    if (vivo && t - ult > 380 + Math.random() * 520) {
      ult = t; const n = Math.random() < .25 ? 3 : 1;
      for (let k = 0; k < n; k++) fogs.push({ x: W * (.12 + Math.random() * .76), y: H + 10, vy: -(H * (.0115 + Math.random() * .004)), alvo: H * (.12 + Math.random() * .35), cor: CORES[Math.floor(Math.random() * CORES.length)] });
      if (Math.random() < .5) som('foguete', .35);
    }
    if (vivo && t - ultFesta > 3200) { ultFesta = t; som('festa-final', .9); }
    if (vivo && t - ultCanhao > 5200) { ultCanhao = t; setTimeout(() => som('bomba', .55), 300); }
    for (let i = fogs.length - 1; i >= 0; i--) {
      const f = fogs[i]; f.y += f.vy; f.vy *= .985;
      x.fillStyle = '#fff8d0'; x.beginPath(); x.arc(f.x, f.y, 3, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(255,200,80,.5)'; x.fillRect(f.x - 1.5, f.y, 3, 18);
      if (f.y <= f.alvo || f.vy > -1.5) {
        fogs.splice(i, 1); som(Math.random() < .5 ? 'bomba' : 'foguete', .6);
        const tipo = Math.random(), m = 70 + Math.floor(Math.random() * 50), cor2 = CORES[Math.floor(Math.random() * CORES.length)];
        for (let k = 0; k < m; k++) {
          const a = (k / m) * 6.283 + Math.random() * .1, v = (tipo < .35 ? 4.2 : 2 + Math.random() * 3.6) * (H / 700 + .4);
          parts.push({ x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, cor: k % 3 ? f.cor : cor2, r: 2 + Math.random() * 1.8, pisca: Math.random() < .3 });
        }
      }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .07; p.vida -= .011;
      if (p.vida <= 0) { parts.splice(i, 1); continue; }
      x.globalAlpha = Math.max(0, p.vida) * (p.pisca && Math.random() < .3 ? .3 : 1);
      x.fillStyle = p.cor; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.29); x.fill();
    }
    x.globalAlpha = 1;
    if (vivo || fogs.length || parts.length) festaRaf = requestAnimationFrame(passo);
    else { festaRaf = 0; x.clearRect(0, 0, W, H); }
  };
  festaRaf = requestAnimationFrame(passo);
}

/* ----- fim de fase ----- */
async function vitoria() {
  som('vitoria'); voz('fase-concluida', true); RREfx.vitoria(); aviso('Fase concluída!');
  const L = faseL, esp = typeof L === 'string', F = FASE(L), primeira = !esp && L === S.prog, sobra = G.moves;
  const est = estrelasFinais(sobra), pts = G.pontos + sobra * 60;
  const tempo = Math.max(1, (performance.now() - RUN.t0 - RUN.pausa) / 1000);
  const itens = G.goals.reduce((n, g) => n + (g.n - g.left), 0);
  const recAnt = ((S.rec || {})[String(L)] || { pts: 0 }).pts;
  let cristais, moedas, chaves = 0, novosHerois = [], primeiraEsp = false;
  if (esp) {
    primeiraEsp = !((S.esp[L] || {}).est > 0);
    cristais = (primeiraEsp ? F.premio.cristais : 2) + Math.floor(sobra / 3); moedas = primeiraEsp ? F.premio.moedas : 30;
    if (primeiraEsp) { for (const k in F.premio.inv || {}) S.inv[k] = (S.inv[k] || 0) + F.premio.inv[k]; if (F.premio.heroi && !S.herois[F.premio.heroi]) { S.herois[F.premio.heroi] = 1; novosHerois.push(F.premio.heroi); } }
  } else {
    S.est = S.est || {}; S.est[L] = Math.max(S.est[L] || 0, est);
    cristais = (primeira ? 4 + Math.floor(ilhaDe(L) / 4) : 1) + Math.floor(sobra / 3); moedas = (primeira ? 25 : 5) * (1 + (F.dif || 0));
    chaves = primeira ? chavesDaFase(L) : 0; S.chaves = (S.chaves || 0) + chaves;
    if (primeira && F.premioBomba) { moedas += F.premioBomba; cristais += 10; }
  }
  S.cristais += cristais; S.moedas += moedas; S.streak++;
  const relH = relVitoria();
  if (primeira) { S.prog = L + 1; const iL = ilhaDe(L), kL = L - INICIO[iL]; S.obraPend = ehPonte(iL, kL) ? [iL, kL] : null; sincCons(); if (!ehPonte(iL, kL)) S.novaLib = [iL, kL]; }
  S.vista = ilhaAtual(); guardar();
  const meta = RRMeta.registrarFase(L, { est, pts, tempo, pecas: RUN.pecas, moedas });
  if (window.RRAmigos) RRAmigos.pontuar(L, pts);
  if (L === FINAL1 || L === FINAL2) festaFogos(60);
  if (F.troll) { som('monstro-derrotado'); const v = document.querySelector('#castelo .vilaoGrande'); if (v) { const im = v.querySelector('img'); if (im && !chefeN(F)) im.src = IMG('personagens/troll-derrotado'); v.style.transition = 'all .8s 1s'; v.style.opacity = '0'; v.style.transform = 'translateX(-50%) scale(.2) rotate(40deg)'; } }
  for (let i = 0; i < 40 && fx.voos.length; i++) await new Promise(r => setTimeout(r, 50));
  if (sobra > 0) { await new Promise(r => setTimeout(r, 500)); aviso('Festa final!'); som('festa-final'); await G.finale(Math.min(sobra, 15)); }
  await new Promise(r => setTimeout(r, 700));
  const ilhaNova = primeira && L + 1 < NF && ilhaDe(L + 1) !== ilhaDe(L);
  const ilhaFim = primeira && L + 1 === INICIO[ilhaDe(L)] + QTD[ilhaDe(L)], cap = CAPITULOS[ilhaDe(L)];
  const estH = [1, 2, 3].map(k => `<span class="${k <= est ? 'on' : ''}" style="animation-delay:${.15 + k * .25}s">★</span>`).join('');
  [1, 2, 3].forEach(k => { if (k <= est) setTimeout(() => som('estrela'), 250 + k * 250); });
  setTimeout(() => { if (est === 3) { voz('excelente'); } else voz('muito-bem'); }, 1400);
  const nomeResp = esp ? F.nome : `Fase ${L + 1}`;
  janela(`<div class="resMedalha">${RRMeta.medalhaHtml(est, 72)}<div class="estGrandes">${estH}</div><p class="resNomeMed">${RRMeta.nomeMedalha(est)}</p></div>
    <p style="margin:0;font-weight:900;color:#24365f">${F.troll ? 'Você derrotou o ' + F.nome + '!' : 'Muito bem!'}</p>
    <div class="resTabela um"><div><span>Pontuação</span><b>${RRMeta.fmtN(pts)}${pts > recAnt ? ' <i class="novoRec">Novo recorde!</i>' : ''}</b></div></div>
    <div class="premio"><span>${IC.cristal(30)}+${cristais}</span><span>${IC.moeda(30)}+${moedas}</span>${chaves ? `<span class="chavesGanhas">${CHAVE(30)}+${chaves}</span>` : ''}</div>${relH}
    ${primeiraEsp && F.premio.inv ? `<p class="itensGanhos">Itens: ${Object.keys(F.premio.inv).map(k => `+${F.premio.inv[k]} ${NOMES_REF[k]}`).join(' · ')}</p>` : ''}
    ${novosHerois.map(h => `<div class="novoHeroi"><img src="${RRMeta.retratoUrl(h)}" alt=""><div><b>Personagem desbloqueado!</b><span>${RRMeta.HEROIS[h].nome}: ${RRMeta.HEROIS[h].desc}</span></div></div>`).join('')}
    ${meta.novas.length ? htmlNovasConquistas(meta.novas) : ''}
    ${meta.feitas.length ? `<div class="novasConq">${meta.feitas.map(m => `<div class="nc"><span>${RRMeta.MED_SVG}</span><div><b>Missão do dia cumprida</b><small>${m.txt} · +100 moedas, +10 joias</small></div></div>`).join('')}</div>` : ''}
    ${ilhaFim ? `<div class="capFim"><b>Capítulo concluído: ${cap.titulo}</b><p>${cap.encerramento}</p><p class="gancho">${cap.gancho}</p></div>` : ''}
    ${primeira && !esp ? (() => { const iL = ilhaDe(L), cc = ILHAS[iL].cons[L - INICIO[iL]]; return cc ? `<div class="novaCons"><img src="${RRConst.url(cc, IMG)}" alt=""><div><small>${cc[3] === 'ponte' ? 'A ponte será erguida agora' : 'Conquista: construção erguida'}</small><b>${cc[0]}</b></div></div>` : ''; })() : ''}
    ${ilhaNova ? `<p style="font-weight:900;color:#1d6b12">Nova ilha liberada: ${ILHAS[ilhaDe(L + 1)].nome}!</p>` : ''}
    <div class="botoes"><button class="btn" data-a="cont">Continuar</button><button class="btn azul peq" data-a="repetir">Jogar de novo</button></div>`,
    { rib: esp ? 'Fase especial!' : 'Vitória!', ribCor: 'verde', fechar: false, acao: a => {
      if (a === 'cont') depoisDaVitoria(L, primeira);
      else if (a === 'repetir') { fecharJanela(); RREfx.cobrir('zoom', () => { G = null; iniciarFase(L); }, { som: 'whoosh' }); }
    } });
  if (meta.novas.length) setTimeout(() => som('levelup'), 600);
}
function depoisDaVitoria(L, primeira) {
  fecharJanela(); const esp = typeof L === 'string';
  RREfx.cobrir('fade', () => { G = null; avisoObra = true; S.vista = ilhaAtual(); mostrar(esp ? 'sMapa' : 'sReino'); }, { som: 'whoosh' }).then(() => rodarObraPendente(() => {
    const cena = !esp && primeira && CENA_APOS[L] && !S.cenas[CENA_APOS[L]] ? CENA_APOS[L] : null;
    if (cena) historia(cena, (L === FINAL1 || L === FINAL2) ? certificado : () => anunciarLiberacoes()); else if (!esp && (L === FINAL1 || L === FINAL2) && primeira) certificado(); else anunciarLiberacoes();
  }));
}
/* preço em linha própria, para não bater com a arte "+5 jogadas" */
const ofertaMais = () => `<div class="compra"><small>${IC.moeda(18)} 300 moedas</small><button class="btn laranja" data-a="mais" ${S.moedas < 300 ? 'disabled' : ''}>+5 jogadas</button></div>
  <div class="compra"><small>${IC.cristal(18)} 10 cristais</small><button class="btn laranja" data-a="maisJ" ${S.cristais < 10 ? 'disabled' : ''}>+5 jogadas</button></div>`;
function comprarMais(a, aplicar) {
  if (a === 'mais' && S.moedas >= 300) { S.moedas -= 300; guardar(); renderTopo(); fecharJanela(); aplicar(); }
  else if (a === 'maisJ' && S.cristais >= 10) { S.cristais -= 10; guardar(); renderTopo(); fecharJanela(); aplicar(); }
  else if (a === 'desistir') { perderVida(); fecharJanela(); derrota(); }
}
function semJogadas() {
  som('derrota');
  const falta = G.goals.filter(g => g.left > 0).map(g => `<div class="meta">${iconeMeta(g)}<b>${g.left}</b></div>`).join('');
  janela(`<p>Faltou pouco! Ainda falta:</p><div class="linhaMetas">${falta}</div>
    <div class="botoes">${ofertaMais()}<button class="btn cinza peq" data-a="desistir">Desistir</button><p class="peqAviso">Desistir faz você perder 1 vida.</p></div>`,
    { rib: 'Sem jogadas', ribCor: 'roxo', fechar: false, acao: a => comprarMais(a, () => G.extraMoves(5)) });
}
/* o pavio da bomba acabou: comprar jogadas não adianta se a bomba continuar armada, então a compra também desarma e reinicia o pavio */
function bombaExplodiu() {
  const falta = G.goals.filter(g => g.left > 0).map(g => `<div class="meta">${iconeMeta(g)}<b>${g.left}</b></div>`).join('');
  janela(`<p>O pavio acabou! Desarme a bomba e ganhe mais tempo:</p><p class="peqAviso">A compra dá +5 jogadas e reinicia o pavio da bomba.</p><div class="linhaMetas">${falta}</div>
    <div class="botoes">${ofertaMais()}<button class="btn cinza peq" data-a="desistir">Desistir</button><p class="peqAviso">Desistir faz você perder 1 vida.</p></div>`,
    { rib: 'Atenção', ribCor: 'roxo', fechar: false, acao: a => comprarMais(a, () => G.desarmar(5)) });
}
function derrota() {
  const L = faseL, esp = typeof L === 'string'; G = null; RRMeta.derrota();
  const novas = RRMeta.conquistas(); if (novas.length) setTimeout(() => toast('Conquista: ' + novas[0].nome), 1500);
  const janelaFim = () => janela(`<div style="display:flex;justify-content:center">${IC.coracao(64)}</div><p>Você perdeu uma vida. Restam <b>${S.vidas}</b>.</p><p>Toda pessoa merece uma nova chance. Tente de novo!</p>
    <div class="botoes"><button class="btn" data-a="de-novo" ${S.vidas > 0 ? '' : 'disabled'}>Tentar de novo</button>${S.vidas <= 0 ? `<button class="btn laranja peq" data-a="rec" ${S.moedas < 500 ? 'disabled' : ''}>Recarregar vidas · ${IC.moeda(18)} 500</button>` : ''}<button class="btn azul peq" data-a="voltar">${esp ? 'Voltar às fases' : 'Voltar ao mapa'}</button></div>`,
    { rib: S.vidas > 0 ? 'Fim da fase' : 'Game over', ribCor: 'roxo', fechar: false, acao: a => {
      if (a === 'rec') { if (S.moedas >= 500) { S.moedas -= 500; S.vidas = 5; guardar(); renderTopo(); fecharJanela(); preFase(L); } return; }
      fecharJanela();
      if (a === 'de-novo') preFase(L); else RREfx.cobrir('fade', () => mostrar(esp ? 'sMapa' : 'sReino')).then(() => anunciarLiberacoes());
    } });
  RREfx.derrota().then(() => { if (S.vidas <= 0) RREfx.gameOver(janelaFim, 'Você ficou sem vidas. Uma nova vida chega em 30 minutos, ou use 500 moedas.'); else janelaFim(); });
}
function certificado() {
  janela(`<div class="cert"><p style="margin:0;font-weight:900;color:#8a5a00">Certificado</p><h3 class="t" style="font-size:28px">${S.prog >= NF ? 'Guardião(ã) de Beberibe' : 'Guardião(ã) de Beberibe'}</h3>
    <input id="certNome" value="${(S.cert || '').replace(/[&<>"']/g, '')}" placeholder="Digite seu nome" aria-label="Seu nome" maxlength="40">
    ${S.prog >= NF ? `<p>concluiu as ${NI} ilhas e as ${NF} fases dos <b>Guardiões de Beberibe</b>, derrotou o Grande Troll do Esquecimento e mostrou que conhecer, escutar e cuidar protegem o nosso lugar.</p>` : '<p>concluiu a <b>Parte 1</b> do <b>Reino do Respeito</b> (8 ilhas e 50 fases), derrotou o Grande Troll das Sombras e mostrou que, na escola e na internet, o respeito vence. A aventura continua no arquipélago vizinho!</p>'}
    <p style="font-size:13px;color:#24365f">Guardiões de Beberibe · Prof. Carlos André Tavares de Lima</p></div>
    <div class="botoes"><button class="btn" data-a="ok">Guardar nome e ver os créditos</button></div>`,
    { rib: 'Parabéns!', ribCor: 'verde', fechar: false, acao: a => { if (a === 'ok') { S.cert = $('certNome').value.trim(); guardar(); fecharJanela(); RREfx.creditos(CREDITOS, () => { tocarMusica('exploracao'); anunciarLiberacoes(); }); } } });
  festaFogos(45); voz('temos-um-vencedor', true);
}

