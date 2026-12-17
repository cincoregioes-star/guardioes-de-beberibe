/* Interface 3D por imagens: troca textos fixos (botões, faixas, títulos, números) por arte do Flow quando o arquivo está em assets/img/ui3d/lista.js */
(function () {
  const L = window.RR_U3D || [], B = 'assets/img/ui3d/';
  if (!L.length) return;
  const tem = n => L.includes(n);
  const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const im = (n, cls, alt) => `<img class="${cls}" src="${B}${n}.webp" alt="${alt || ''}" draggable="false">`;
  const digitosOk = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].every(i => tem('d' + i));
  const SIM = { 'x': 'd_x', '+': 'd_mais', '/': 'd_barra', ':': 'd_pontos', '×': 'd_x' };
  const numeros = s => [...s].map(c => /\d/.test(c) ? im('d' + c, 'u3n') : SIM[c] && tem(SIM[c]) ? im(SIM[c], 'u3n') : c === ' ' ? '<i class="u3sp"></i>' : null);
  function comoNumero(s) { if (!digitosOk) return null; const r = numeros(s); return r.includes(null) ? null : r.join(''); }
  // [seletor, prefixo]
  const TIPOS = [['.card .rib', 'rib_'], ['.tituloSec', 'rib_'], ['.btn', 'bt_'], ['#sJogo .painel .tab', 'tab_'], ['#sJogo .painel .tab', 'rib_'], ['.preTit', 'lab_'], ['#nav button', 'nav_'], ['#aviso', 'av_'], ['#btPasse span, #btRel span', 'lab_'], ['#btRel small', 'bt_']];
  const NUM = ['#nJog', '.preRef .q', '.card .rib.ribNum'];
  function troca(el, pre) {
    if (el.dataset.u3) return;
    const clone = el.cloneNode(true); clone.querySelectorAll('svg,img,span.ic').forEach(n => n.remove());
    const txt = clone.textContent.replace(/\s+/g, ' ').trim(); if (!txt) return;
    // texto + número final (ex.: "Fase 13")
    const m = txt.match(/^(.*\D) (\d+)$/); let alvo = null;
    if (tem(pre + slug(txt))) alvo = im(pre + slug(txt), 'u3t', txt);
    else if (m && pre === 'bt_' && slug(m[1]) === 'fase' && digitosOk && tem('bt_fase_vazio') && tem('bt_fase_txt')) alvo = `<span class="u3fb">${im('bt_fase_vazio', 'u3t', '')}<span class="u3fbc">${im('bt_fase_txt', 'u3fw', m[1])}<span class="u3num">${comoNumero(m[2])}</span></span></span>`;
    else if (m && tem(pre + slug(m[1])) && digitosOk) alvo = `<span class="u3fase">${im(pre + slug(m[1]), 'u3t', m[1])}<span class="u3num">${comoNumero(m[2])}</span></span>`;
    if (!alvo) { if (el.classList.contains('u3x')) el.classList.remove('u3x', 'u3' + pre.replace('_', '')); return; }
    const ic = [...el.children].filter(n => n.matches('svg,img,span.ic')).map(n => n.outerHTML).join('');
    el.dataset.u3 = '1'; el.classList.add('u3x', 'u3' + pre.replace('_', '')); el.setAttribute('aria-label', txt); el.innerHTML = ic + alvo;
  }
  function numero(el) {
    if (el.dataset.u3n === el.textContent) return;
    const t = el.textContent.trim(); if (!t) return; const h = comoNumero(t); if (!h) return;
    el.setAttribute('aria-label', t); el.innerHTML = h; el.dataset.u3n = ''; el.classList.add('u3x');
  }
  let ag = 0;
  function varrer() {
    ag = 0;
    for (const [s, p] of TIPOS) document.querySelectorAll(s).forEach(el => { if (el.dataset.u3 && el.textContent.trim()) delete el.dataset.u3; troca(el, p); });
    NUM.forEach(s => document.querySelectorAll(s).forEach(numero));
  }
  const fila = () => { if (!ag) ag = requestAnimationFrame(varrer); };
  document.addEventListener('DOMContentLoaded', () => {
    // painéis e moldura: ativa a arte por variável CSS + classe no <html>
    ['painel_modal', 'caixa_creme', 'hud_fundo', 'painel_hud', 'x_fechar', 'estrela_on', 'estrela_off', 'fita_ilha', 'barra_nav', 'btn_vazio'].forEach(n => {
      if (tem(n)) { document.documentElement.classList.add('u3-' + n); document.documentElement.style.setProperty('--u3-' + n, `url(${B}${n}.webp)`); }
    });
    new MutationObserver(fila).observe(document.body, { childList: true, subtree: true, characterData: true });
    varrer();
  });
})();
