/* Decoração de Natal fixa na Praça Matriz (ilha 2), sem depender do progresso. Só arte 3D. */
(function () {
  const A = n => 'assets/img/natal/' + n + '.webp?v=1';
  const st = document.createElement('style');
  st.textContent = `.natal{position:absolute;inset:0;pointer-events:none;z-index:6}
.natal img{position:absolute;height:auto;transform:translate(-50%,-100%);filter:drop-shadow(0 5px 4px rgba(0,30,60,.4))}
.natal .nGuir{transform:translate(-50%,-50%);filter:drop-shadow(0 3px 2px rgba(0,30,60,.35))}
.natal .nRenas{animation:nTrota 1.6s ease-in-out infinite}
.natal .nNoel{transform-origin:50% 100%;animation:nBalanca 2.4s ease-in-out infinite}
.natal .nArv{animation:nPisca 2.8s ease-in-out infinite}
@keyframes nTrota{0%,100%{transform:translate(-50%,-100%)}50%{transform:translate(-50%,-103%)}}
@keyframes nBalanca{0%,100%{transform:translate(-50%,-100%) rotate(-1.5deg)}50%{transform:translate(-50%,-100%) rotate(1.5deg)}}
@keyframes nPisca{0%,100%{filter:drop-shadow(0 5px 4px rgba(0,30,60,.4)) brightness(1)}50%{filter:drop-shadow(0 5px 4px rgba(0,30,60,.4)) brightness(1.12)}}`;
  document.head.appendChild(st);
  const P = [ // [arquivo, classe, x%, y% (pés), largura%]
    ['guirlanda', 'nGuir', 49, 12, 24],
    ['arvore', 'nArv', 50, 64, 8],
    ['noel', 'nNoel', 49, 44, 5],
    ['renas', 'nRenas', 70, 71, 8.5],
    ['treno', '', 83, 65, 8.5]
  ];
  function montar() {
    if (typeof S === 'undefined' || S.vista !== 1) return;
    const im = document.querySelector('#cena .ilhaImg'); if (!im || im.querySelector('.natal')) return;
    const d = document.createElement('div'); d.className = 'natal';
    d.innerHTML = P.map(p => `<img class="${p[1]}" src="${A(p[0])}" style="left:${p[2]}%;top:${p[3]}%;width:${p[4]}%" alt="" draggable="false">`).join('');
    im.appendChild(d);
  }
  const orig = window.renderReino;
  if (typeof orig === 'function') window.renderReino = function () { const r = orig.apply(this, arguments); montar(); return r; };
  setInterval(montar, 1500);
})();
