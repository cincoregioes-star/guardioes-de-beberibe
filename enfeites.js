/* Guardiões de Beberibe · LOJA DE ENFEITES
   - Enfeites da ilha: o jogador compra (moedas ou joias, alguns só depois de uma missão), coloca na ilha e arrasta para onde quiser.
   - Acessórios dos personagens: chapéus, óculos, capas… aparecem no retrato do herói (precisam de arte 3D em assets/img/acessorios/; a lista fica em assets/img/acessorios/lista.js).
   Para criar um enfeite novo, basta acrescentar uma linha em ENFEITES (e a imagem em assets/img/decor ou natal). */
(function () {
  const cont = () => (S.cont = S.cont || {});
  const nCons = () => Object.keys(S.erg || {}).length;
  /* id: [nome, imagem, largura % da ilha, moedas, joias, requisito (opcional) {txt, ok()}] */
  const ENFEITES = {
    arvore:    ['Árvore frondosa', 'decor/arvore', 7, 80, 0],
    canteiro:  ['Canteiro de flores', 'decor/canteiro', 7, 100, 0],
    bancos:    ['Bancos da praça', 'decor/bancos', 7, 120, 0],
    horta:     ['Horta da comunidade', 'decor/horta', 8, 150, 0],
    tomate:    ['Plantação de tomate', 'decor/tomate', 8, 160, 0],
    pomar:     ['Pomar', 'decor/pomar', 8, 220, 0],
    fonte:     ['Fonte da praça', 'decor/fonte', 8, 0, 15, { txt: 'Erga 5 construções', ok: () => nCons() >= 5, p: () => Math.min(5, nCons()), n: 5 }],
    coreto:    ['Coreto', 'decor/coreto', 9, 0, 25, { txt: 'Cumpra 3 missões do dia', ok: () => (cont().missoes || 0) >= 3, p: () => Math.min(3, cont().missoes || 0), n: 3 }],
    estatua:   ['Estátua do Guardião', 'decor/estatua', 7, 0, 35, { txt: 'Conclua uma ilha', ok: () => S.prog >= 10, p: () => Math.min(10, S.prog), n: 10 }],
    n_guir:    ['Guirlanda de Natal', 'natal/guirlanda', 14, 90, 0],
    n_arvore:  ['Árvore de Natal', 'natal/arvore', 5, 0, 20, { txt: 'Cumpra 5 missões do dia', ok: () => (cont().missoes || 0) >= 5, p: () => Math.min(5, cont().missoes || 0), n: 5 }],
    n_noel:    ['Papai Noel', 'natal/noel', 4, 0, 30, { txt: 'Erga 12 construções', ok: () => nCons() >= 12, p: () => Math.min(12, nCons()), n: 12 }],
    n_renas:   ['Renas', 'natal/renas', 8, 0, 25, { txt: 'Erga 8 construções', ok: () => nCons() >= 8, p: () => Math.min(8, nCons()), n: 8 }],
    n_treno:   ['Trenó', 'natal/treno', 8, 0, 25, { txt: 'Vença 25 fases', ok: () => S.prog >= 25, p: () => Math.min(25, S.prog), n: 25 }]
  };
  const SLOTS = { cabeca: 'Cabeça', rosto: 'Rosto', corpo: 'Corpo' };
  const ACESS = (window.RR_ACESS || []);   // [{id,nome,slot,img,moedas,joias,req?}] vindo de assets/img/acessorios/lista.js
  const img = p => 'assets/img/' + p + '.webp?v=1';
  const D = () => (S.deco = S.deco || { tem: {}, pos: {}, ac: {}, eq: {} });
  let aba = 'ilha';

  function preco(m, j) { return `${m ? `<span class="enP m"><i class="ic m"></i>${m}</span>` : ''}${j ? `<span class="enP j"><i class="ic j"></i>${j}</span>` : ''}`; }
  function cartaIlha(id) {
    const [nome, im, , m, j, rq] = ENFEITES[id], d = D(), tem = d.tem[id], i = S.vista, colocado = (d.pos[i] || []).some(o => o.id === id);
    const trava = rq && !rq.ok() && !tem;
    const bt = tem ? `<button class="btn peq ${colocado ? 'laranja' : ''}" data-a="${colocado ? 'tirar' : 'por'}" data-id="${id}">${colocado ? 'Guardar' : 'Colocar'}</button>`
      : trava ? `<div class="enReq">🔒 ${rq.txt}<div class="enBarra"><i style="width:${100 * rq.p() / rq.n}%"></i></div><small>${rq.p()}/${rq.n}</small></div>`
      : `<button class="btn peq ${(m ? S.moedas >= m : S.cristais >= j) ? 'azul' : 'cinza'}" data-a="comprar" data-id="${id}">${preco(m, j)}</button>`;
    return `<div class="enCard${trava ? ' trava' : ''}"><div class="enImg"><img src="${img(im)}" alt="${nome}"></div><b>${nome}</b>${bt}</div>`;
  }
  function cartaAcess(a) {
    const d = D(), tem = d.ac[a.id], eq = (d.eq[S.heroi || 'leo'] || {})[a.slot] === a.id;
    const bt = tem ? `<button class="btn peq ${eq ? 'laranja' : ''}" data-a="${eq ? 'tirarAc' : 'vestir'}" data-id="${a.id}">${eq ? 'Tirar' : 'Vestir'}</button>`
      : a.premio ? '<small>🏆 Prêmio do campeonato</small>'
      : `<button class="btn peq ${(a.moedas ? S.moedas >= a.moedas : S.cristais >= a.joias) ? 'azul' : 'cinza'}" data-a="comprarAc" data-id="${a.id}">${preco(a.moedas, a.joias)}</button>`;
    return `<div class="enCard"><div class="enImg"><img src="${img('acessorios/' + a.img)}" alt="${a.nome}"></div><b>${a.nome}</b><small>${SLOTS[a.slot]}</small>${bt}</div>`;
  }
  function abrir() {
    const corpo = aba === 'ilha' ? `<p class="enDica">Compre, toque em <b>Colocar</b> e arraste o enfeite para onde quiser na ilha <b>${ILHAS[S.vista].nome}</b>.</p><div class="enGrade">${Object.keys(ENFEITES).map(cartaIlha).join('')}</div>`
      : ACESS.length ? `<p class="enDica">Vista seu personagem com chapéus, óculos e capas.</p><div class="enGrade">${ACESS.map(cartaAcess).join('')}</div>`
      : `<p class="enDica" style="text-align:center;padding:18px 6px"><b>Chegando em breve!</b><br>Chapéus, óculos, capas e outros acessórios para os seus personagens.</p>`;
    janela(`<div class="enTopo"><button class="btn peq ${aba === 'ilha' ? '' : 'cinza'}" data-a="aba" data-id="ilha">🏝️ Ilha</button><button class="btn peq ${aba === 'pers' ? '' : 'cinza'}" data-a="aba" data-id="pers">🎩 Personagens</button><span class="enSaldo"><i class="ic m"></i>${S.moedas} <i class="ic j"></i>${S.cristais}</span></div>${corpo}`,
      { rib: 'Loja de Enfeites', acao: (a, b) => {
        const id = b && b.dataset.id, d = D();
        if (a === 'aba') { aba = id; abrir(); return; }
        if (a === 'comprar' || a === 'comprarAc') {
          const it = a === 'comprar' ? ENFEITES[id] : ACESS.find(x => x.id === id), m = a === 'comprar' ? it[3] : it.moedas, j = a === 'comprar' ? it[4] : it.joias;
          if ((m && S.moedas < m) || (j && S.cristais < j)) { som('erro'); toast(m ? 'Moedas insuficientes.' : `Faltam ${j - S.cristais} joias.`); return; }
          S.moedas -= m || 0; S.cristais -= j || 0; (a === 'comprar' ? d.tem : d.ac)[id] = 1; guardar(); som('construir'); renderTopo(); toast('Comprado!'); abrir(); return;
        }
        if (a === 'por') { fecharJanela(); colocar(id); return; }
        if (a === 'tirar') { d.pos[S.vista] = (d.pos[S.vista] || []).filter(o => o.id !== id); guardar(); renderReino(); abrir(); return; }
        if (a === 'vestir' || a === 'tirarAc') { const h = S.heroi || 'leo', ac = ACESS.find(x => x.id === id); d.eq[h] = d.eq[h] || {}; if (a === 'vestir') d.eq[h][ac.slot] = id; else delete d.eq[h][ac.slot]; guardar(); som('coletar'); renderTopo(); abrir(); }
      } });
  }
  /* ---- enfeites na ilha: camada com arrastar ---- */
  let editando = false;
  function colocar(id) { const d = D(), i = S.vista; (d.pos[i] = d.pos[i] || []).push({ id, x: 50, y: 62 }); guardar(); editando = true; mostrar('sReino'); renderReino(); barra(); toast('Arraste o enfeite para o lugar que quiser!'); }
  function barra() {
    let b = document.getElementById('decoBar'); if (!editando) { b && b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'decoBar'; document.body.appendChild(b); }
    b.innerHTML = `<span style="white-space:nowrap">Arraste ✋</span><button class="btn peq" id="decoOk" style="white-space:nowrap">✓ Pronto</button><button class="btn peq azul" id="decoLoja">Loja</button>`;
    b.querySelector('#decoOk').onclick = () => { editando = false; barra(); camada(); };
    b.querySelector('#decoLoja').onclick = () => { editando = false; barra(); camada(); abrir(); };
  }
  function camada() {
    const im = document.querySelector('#cena .ilhaImg'); if (!im || typeof S === 'undefined') return;
    let L = im.querySelector('.decoLayer'); if (L) L.remove();
    const lista = (D().pos[S.vista] || []); if (!lista.length) return;
    L = document.createElement('div'); L.className = 'decoLayer' + (editando ? ' edita' : ''); im.appendChild(L);
    lista.forEach((o, k) => {
      const e = ENFEITES[o.id]; if (!e) return; const t = document.createElement('img'); t.src = img(e[1]); t.draggable = false; t.alt = e[0];
      t.style.cssText = `left:${o.x}%;top:${o.y}%;width:${e[2]}%;z-index:${Math.round(o.y) + 2}`; L.appendChild(t);
      if (!editando) return;
      t.onpointerdown = ev => { ev.preventDefault(); ev.stopPropagation(); t.setPointerCapture(ev.pointerId); t.classList.add('pega');
        t.onpointermove = m => { const r = L.getBoundingClientRect(); o.x = Math.max(4, Math.min(96, (m.clientX - r.left) / r.width * 100)); o.y = Math.max(10, Math.min(96, (m.clientY - r.top) / r.height * 100)); t.style.left = o.x + '%'; t.style.top = o.y + '%'; t.style.zIndex = Math.round(o.y) + 2; };
        t.onpointerup = () => { t.onpointermove = t.onpointerup = null; t.classList.remove('pega'); guardar(); }; };
    });
  }
  /* acessórios no retrato do herói */
  function vestir() { const h = S.heroi || 'leo', eq = (D().eq[h]) || {}; document.querySelectorAll('.retHeroi').forEach(r => { const p = r.parentElement; if (!p) return; p.style.position = 'relative'; p.querySelectorAll('.acRet').forEach(x => x.remove());
    Object.values(eq).forEach(id => { const a = ACESS.find(x => x.id === id); if (!a) return; const im = document.createElement('img'); im.className = 'acRet ' + a.slot; im.src = img('acessorios/' + a.img); p.appendChild(im); }); }); }
  const orig = window.renderReino; if (typeof orig === 'function') window.renderReino = function () { const r = orig.apply(this, arguments); camada(); return r; };
  setInterval(vestir, 1500);
  /* botão na Loja */
  const ol = window.renderLoja; if (typeof ol === 'function') window.renderLoja = function () { ol.apply(this, arguments); const L = document.getElementById('loja'); if (L && !L.querySelector('#btEnf')) { const b = document.createElement('button'); b.id = 'btEnf'; b.className = 'btn'; b.style.cssText = 'grid-column:1/-1;font-size:22px'; b.innerHTML = '🎀 Loja de Enfeites e Acessórios'; b.onclick = e => { e.stopPropagation(); abrir(); }; L.insertBefore(b, L.firstChild); } };
  window.RREnfeites = { abrir };
  const st = document.createElement('style'); st.textContent = `
.enTopo{display:flex;gap:8px;align-items:center;margin-bottom:6px}.enSaldo{margin-left:auto;font-weight:900;color:#12457f;display:flex;gap:4px;align-items:center}
.ic{display:inline-block;width:18px;height:18px;background:center/contain no-repeat;vertical-align:middle}.ic.m{background-image:url(assets/img/interface/moeda.webp)}.ic.j{background-image:url(assets/img/interface/cristal.webp)}
.enDica{margin:4px 2px 8px;font-size:14px;font-weight:800;color:#274a73}
.enGrade{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;max-height:52vh;overflow-y:auto;padding:2px}
.enCard{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px 8px;border-radius:14px;background:linear-gradient(#fffdf4,#f3e5c0);border:3px solid #c98a00;box-shadow:0 3px 0 #8a5a00;text-align:center}
.enCard b{font-size:12.5px;color:#4a2a00;line-height:1.1}.enCard small{font-size:11px;color:#7a5a30;font-weight:800}
.enImg{height:74px;display:flex;align-items:center;justify-content:center}.enImg img{max-height:74px;max-width:100%;object-fit:contain;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
.enCard.trava .enImg img{filter:grayscale(1) brightness(.8)}
.enP{display:inline-flex;align-items:center;gap:3px;font-family:"Lilita One","Nunito",sans-serif;font-size:16px}
.enReq{font-size:11px;font-weight:900;color:#7a2a2a}.enBarra{height:8px;border-radius:5px;background:#ddd;margin:3px 6px 0;overflow:hidden}.enBarra i{display:block;height:100%;background:linear-gradient(#7cf04a,#2aa312)}
.decoLayer{position:absolute;inset:0;pointer-events:none;z-index:30}.decoLayer img{position:absolute;height:auto;transform:translate(-50%,-100%);filter:drop-shadow(0 5px 4px rgba(0,30,60,.4))}
.decoLayer.edita img{pointer-events:auto;cursor:grab;outline:2px dashed rgba(255,255,255,.9);outline-offset:3px;touch-action:none}.decoLayer img.pega{cursor:grabbing;filter:drop-shadow(0 10px 8px rgba(0,30,60,.5)) brightness(1.1)}
#decoBar{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:99998;display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:18px;border:3px solid #ffcf3f;background:linear-gradient(#2a4f9a,#13306a);color:#fff;font-weight:900}
.acRet{position:absolute;left:0;width:100%;pointer-events:none}.acRet.cabeca{top:-18%}.acRet.rosto{top:22%}.acRet.corpo{top:48%}`;
  document.head.appendChild(st);
})();
(function () { const s = document.createElement('style'); s.textContent = '#decoBar .btn{font-size:18px!important;padding:6px 12px!important;height:auto!important;min-height:0!important;width:auto!important}#decoBar span{font-size:15px}'; document.head.appendChild(s); })();
