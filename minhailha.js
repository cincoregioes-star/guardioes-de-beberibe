/* Guardiões de Beberibe · MINHA ILHA
   Ganha-se ao cumprir a 5ª missão do dia (S.cont.missoes >= 5). O jogador escolhe a base e o nome, compra e arruma casas, carros, móveis e objetos arrastando.
   Itens com "req" são prêmios por missões cumpridas (grátis ao atingir o número). Dados em S.mi = { nome, base, tem:{}, itens:[{u,id,x,y}] }. Para criar peças novas: linha em CAT. */
(function () {
  const MIN = 5, ms = () => (S.cont && S.cont.missoes) || 0;
  const A = p => 'assets/img/' + p + '.webp?v=1';
  /* id: [nome, categoria, imagem, largura % da ilha, moedas, joias, missões exigidas (prêmio grátis)] */
  const CAT = {
    casa_praia: ['Casa de praia', 'casas', 'mi/casa-praia', 17, 0, 0, 5],
    sobrado:    ['Sobrado colonial', 'casas', 'mi/sobrado', 12, 0, 60],
    picape:     ['Picape de cocos', 'carros', 'mi/picape', 11, 0, 0, 10],
    buggy:      ['Buggy das dunas', 'carros', 'mi/buggy', 11, 0, 40],
    jangada:    ['Jangada', 'carros', 'mi/jangada', 12, 250, 0],
    mesa:       ['Mesa com guarda-sol', 'moveis', 'mi/mesa', 9, 0, 0, 15],
    rede:       ['Rede entre coqueiros', 'moveis', 'mi/rede', 12, 180, 0],
    jardim:     ['Banco e lampião', 'moveis', 'mi/jardim', 10, 120, 0],
    bancos:     ['Bancos da praça', 'moveis', 'decor/bancos', 8, 90, 0],
    lagoa:      ['Lagoa com cachoeira', 'cenario', 'mi/lagoa', 17, 0, 35],
    trofeu:     ['Fonte do Campeão', 'cenario', 'mi/trofeu', 11, 0, 0, 99],
    arvore:     ['Árvore frondosa', 'cenario', 'decor/arvore', 8, 60, 0],
    canteiro:   ['Canteiro de flores', 'cenario', 'decor/canteiro', 8, 80, 0],
    horta:      ['Horta', 'cenario', 'decor/horta', 9, 140, 0],
    pomar:      ['Pomar', 'cenario', 'decor/pomar', 9, 200, 0],
    coreto:     ['Coreto', 'cenario', 'decor/coreto', 10, 0, 25],
    estatua:    ['Estátua do Guardião', 'cenario', 'decor/estatua', 8, 0, 30]
  };
  const CATS = [['casas', '🏠 Casas'], ['carros', '🚗 Carros'], ['moveis', '🪑 Móveis'], ['cenario', '🌴 Cenário']];
  const AV = { dandara: 7, nina: 8, tico: 6, henrique: 6, duda: 6.5, joaquim: 6, sheldon: 5 };
  const mi = () => S.mi, nomes = ['Ilha do Sol', 'Refúgio do Mar', 'Recanto dos Guardiões', 'Ilha Coqueiral', 'Porto Feliz', 'Ilha da Jangada'];
  let edit = true, sel = null, cat = 'casas', painel = false, el = null;

  const liberada = () => ms() >= MIN;
  function premiosAuto() { if (!S.mi) return; Object.keys(S.miPre || {}).forEach(id => { S.mi.tem[id] = 1; }); S.miPre = {}; Object.keys(CAT).forEach(id => { const r = CAT[id][6]; if (r && r <= ms() && r !== 99 && !S.mi.tem[id]) { S.mi.tem[id] = 1; S.mi.novo = (S.mi.novo || []).concat(id); } }); }
  function abrir() {
    if (!liberada()) { toast(`Cumpra ${MIN} missões do dia para ganhar sua ilha! (${ms()}/${MIN})`); som('erro'); return; }
    if (!S.mi) { escolher(); return; }
    premiosAuto(); montar();
    if (S.mi.novo && S.mi.novo.length) { const n = S.mi.novo.map(i => CAT[i][0]).join(', '); S.mi.novo = []; guardar(); setTimeout(() => toast('Prêmio por missões: ' + n + '!'), 600); }
  }
  function escolher() {
    const sug = nomes[Math.floor(Math.random() * nomes.length)];
    el = el || document.createElement('div'); el.id = 'miTela'; document.body.appendChild(el);
    el.innerHTML = `<div class="miNovo"><h2>Parabéns! Você ganhou uma ilha!</h2><p>Escolha a sua base e dê um nome.</p>
      <div class="miBases">${[1, 2].map(b => `<button data-base="${b}" class="${b === 1 ? 'sel' : ''}"><img src="${A('mi/base-' + b)}" alt=""></button>`).join('')}</div>
      <input id="miNome" maxlength="22" value="${sug}" autocomplete="off"><div class="miSug">${nomes.map(n => `<button data-nome="${n}">${n}</button>`).join('')}</div>
      <p class="miAviso">O nome da ilha só aparece para você.</p><button class="btn" id="miOk">Criar minha ilha</button><button class="btn peq cinza" id="miSai">Depois</button></div>`;
    let base = 1;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.base) { base = +b.dataset.base; el.querySelectorAll('.miBases button').forEach(x => x.classList.toggle('sel', x === b)); }
      else if (b.dataset.nome) document.getElementById('miNome').value = b.dataset.nome;
      else if (b.id === 'miSai') fechar();
      else if (b.id === 'miOk') { const nome = (document.getElementById('miNome').value || '').trim().slice(0, 22) || sug; S.mi = { nome, base, tem: { casa_praia: 1 }, itens: [{ u: 1, id: 'casa_praia', x: 50, y: 56 }, { u: 2, id: '@eu', x: 66, y: 66 }, { u: 3, id: '@sheldon', x: 72, y: 70 }], prox: 4 }; guardar(); som('construir'); premiosAuto(); montar(); } };
  }
  const heroiKey = () => { const k = ((RRMeta.HEROIS[S.heroi || 'leo'] || {}).arq || 'dandara').replace('-retrato', ''); return AV[k] ? k : 'dandara'; };
  /* acessórios vestidos no corpo inteiro: posições em % da caixa da imagem do personagem (largura da cabeça por personagem) */
  const CAB = { dandara: 62, nina: 46, tico: 62, henrique: 58, duda: 50, joaquim: 62 };
  function vestidos(h) { const eq = ((S.deco || {}).eq || {})[S.heroi || 'leo'] || {}, a = window.RR_ACESS || [], o = []; ['corpo', 'cabeca', 'rosto'].forEach(sl => { const x = a.find(v => v.id === eq[sl]); if (x && x.id !== 'bandana') o.push(x); }); return o; }
  function htmlEu(h) { const w = CAB[h] || 55; return `<img class="miCorpo" src="assets/img/personagens/${h}-corpo.webp" alt="" draggable="false">` + vestidos(h).map(x => {
    const u = 'assets/img/acessorios/' + x.img + '.webp'; const st = x.slot === 'cabeca' ? `left:50%;top:10%;width:${w * 1.25}%;transform:translate(-50%,-100%)` : x.slot === 'rosto' ? `left:50%;top:12.5%;width:${w * .72}%;transform:translate(-50%,-50%)` : `left:50%;top:24%;width:${x.id === 'capa' ? 96 : 88}%;transform:translateX(-50%)`;
    return `<img class="miAc" src="${u}" style="${st}" alt="" draggable="false">`; }).join(''); }
  const temBandana = () => { const eq = ((S.deco || {}).eq || {})[S.heroi || 'leo'] || {}; return eq.corpo === 'bandana'; };
  function nomeBase(it) { return it.id === '@eu' ? { img: `assets/img/personagens/${heroiKey()}-corpo.webp`, w: AV[heroiKey()] } : it.id === '@sheldon' ? { img: 'assets/img/personagens/sheldon-corpo.webp', w: 5 } : { img: A(CAT[it.id][2]), w: CAT[it.id][3] }; }
  function montar() {
    el = el || document.createElement('div'); el.id = 'miTela'; document.body.appendChild(el); el.onclick = null; el.className = '';
    el.innerHTML = `<div class="miTopo"><button class="miX" data-a="sair">✕</button><b class="miTit">${mi().nome}</b><button class="miLapis" data-a="nome">✏️</button></div>
      <div class="miIlha" id="miIlha"><img class="miBase" src="${A('mi/base-' + mi().base)}" alt="" draggable="false"><div class="miCamada" id="miCam"></div></div>
      <div class="miBarra"><button class="btn peq" data-a="loja">🛍️ Loja</button><button class="btn peq ${edit ? 'laranja' : 'azul'}" data-a="edit">${edit ? '✓ Pronto' : '✋ Arrumar'}</button><button class="btn peq cinza" data-a="guardar" ${sel ? '' : 'disabled'}>🗑 Guardar peça</button></div>
      <div class="miPainel ${painel ? 'on' : ''}" id="miPainel"></div>`;
    el.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const a = b.dataset.a; som('click');
      if (a === 'sair') fechar(); else if (a === 'edit') { edit = !edit; sel = null; montar(); } else if (a === 'loja') { painel = !painel; montar(); }
      else if (a === 'guardar' && sel) { mi().itens = mi().itens.filter(o => o.u !== sel); sel = null; guardar(); montar(); }
      else if (a === 'nome') { const n = prompt('Nome da ilha (só você vê):', mi().nome); if (n && n.trim()) { mi().nome = n.trim().slice(0, 22); guardar(); montar(); } }
      else if (b.dataset.cat) { cat = b.dataset.cat; montar(); }
      else if (b.dataset.buy) comprar(b.dataset.buy); else if (b.dataset.put) colocar(b.dataset.put); };
    camada(); lojaPainel();
  }
  function camada() {
    const C = document.getElementById('miCam'); if (!C) return;
    C.innerHTML = '';
    mi().itens.slice().sort((a, b) => a.y - b.y).forEach(o => {
      const d = nomeBase(o), eu = o.id === '@eu', t = document.createElement(eu || o.id === '@sheldon' ? 'div' : 'img'); if (eu) { t.className = 'miEu'; t.innerHTML = htmlEu(heroiKey()); } else if (o.id === '@sheldon') { t.className = 'miEu'; t.innerHTML = '<img class="miCorpo" src="assets/img/personagens/sheldon-corpo.webp" alt="" draggable="false">' + (temBandana() ? '<img class="miAc" src="assets/img/acessorios/bandana.webp" style="left:46%;top:38%;width:46%;transform:translate(-50%,-50%)" alt="" draggable="false">' : ''); } else { t.src = d.img; t.draggable = false; } t.dataset.u = o.u;
      t.style.cssText = `left:${o.x}%;top:${o.y}%;width:${d.w}%;z-index:${Math.round(o.y)}`; if (sel === o.u) t.classList.add('sel'); C.appendChild(t);
      t.onpointerdown = ev => { ev.preventDefault(); sel = o.u; C.querySelectorAll('img,.miEu').forEach(x => x.classList.toggle('sel', +x.dataset.u === sel)); const g = el.querySelector('[data-a=guardar]'); if (g) g.disabled = !(edit && o.id[0] !== '@');
        if (!edit) return; t.setPointerCapture(ev.pointerId); t.classList.add('pega');
        t.onpointermove = m => { const r = C.getBoundingClientRect(); o.x = Math.max(3, Math.min(97, (m.clientX - r.left) / r.width * 100)); o.y = Math.max(12, Math.min(97, (m.clientY - r.top) / r.height * 100)); t.style.left = o.x + '%'; t.style.top = o.y + '%'; t.style.zIndex = Math.round(o.y); };
        t.onpointerup = () => { t.onpointermove = t.onpointerup = null; t.classList.remove('pega'); guardar(); }; };
    });
    C.classList.toggle('edita', edit);
  }
  function lojaPainel() {
    const P = document.getElementById('miPainel'); if (!P || !painel) return;
    const ids = Object.keys(CAT).filter(i => CAT[i][1] === cat);
    P.innerHTML = `<div class="miAbas">${CATS.map(([k, n]) => `<button data-cat="${k}" class="${k === cat ? 'sel' : ''}">${n}</button>`).join('')}<button data-a="loja" style="background:#e2663f;color:#fff;border-color:#b9381f">✕</button><span class="miSaldo">🪙 ${S.moedas} · 💎 ${S.cristais}</span></div>
      <div class="miGrade">${ids.map(id => { const c = CAT[id], tem = mi().tem[id], req = c[6];
        const bt = tem ? `<button class="btn peq" data-put="${id}">Colocar</button>` : req === 99 ? '<small>🏆 Prêmio do campeonato</small>' : req ? `<small>🔒 Cumpra ${req} missões (${Math.min(ms(), req)}/${req})</small>`
          : `<button class="btn peq ${(c[4] ? S.moedas >= c[4] : S.cristais >= c[5]) ? 'azul' : 'cinza'}" data-buy="${id}">${c[4] ? '🪙 ' + c[4] : '💎 ' + c[5]}</button>`;
        return `<div class="miCard ${tem ? '' : 'lock'}"><img src="${A(c[2])}" alt=""><b>${c[0]}</b>${bt}</div>`; }).join('')}</div>`;
  }
  function comprar(id) { const c = CAT[id]; if ((c[4] && S.moedas < c[4]) || (c[5] && S.cristais < c[5])) { som('erro'); toast(c[4] ? 'Moedas insuficientes.' : `Faltam ${c[5] - S.cristais} joias.`); return; }
    S.moedas -= c[4] || 0; S.cristais -= c[5] || 0; mi().tem[id] = 1; guardar(); som('construir'); renderTopo(); toast('Comprado! Toque em Colocar.'); montar(); }
  function colocar(id) { const u = (mi().prox = (mi().prox || 4) + 1); mi().itens.push({ u, id, x: 50, y: 60 }); sel = u; edit = true; painel = false; guardar(); som('coletar'); montar(); toast('Arraste a peça para onde quiser!'); }
  function fechar() { if (el) { el.remove(); el = null; } sel = null; if (typeof renderReino === 'function') { renderReino(); } }
  window.RRMinhaIlha = { abrir, liberada, MIN, ms, premiar: id => { S.mi = S.mi || null; if (S.mi) { S.mi.tem[id] = 1; guardar(); } else { S.miPre = (S.miPre || {}); S.miPre[id] = 1; guardar(); } } };
  const st = document.createElement('style'); st.textContent = `
#miTela{position:fixed;inset:0;z-index:99990;background:linear-gradient(#3aa7f4,#a6defc 60%,#fff2c7);display:flex;flex-direction:column;align-items:center;overflow:hidden;font-family:"Nunito",sans-serif}
.miTopo{display:flex;align-items:center;gap:10px;margin-top:max(10px,env(safe-area-inset-top));padding:6px 14px;border-radius:20px;background:linear-gradient(#7a1626,#4a0a16);border:3px solid #ffcf3f;color:#ffe97a}.miTit{font:400 24px "Lilita One","Nunito",sans-serif}
.miX,.miLapis{width:38px;height:38px;border-radius:50%;border:3px solid #ffcf3f;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-size:18px;font-weight:900}.miLapis{background:linear-gradient(#7cc4ff,#1f5fbf)}
.miIlha{position:relative;width:min(100vw,calc((100vh - 190px)*1.793));aspect-ratio:1280/714;margin:auto 0}.miBase{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:radial-gradient(ellipse 52% 56% at 50% 50%,#000 70%,transparent 100%);mask-image:radial-gradient(ellipse 52% 56% at 50% 50%,#000 70%,transparent 100%)}@media (max-aspect-ratio:1/1){.miIlha{width:100vw;transform:scale(1.7)}}
.miCamada{position:absolute;inset:0}.miCamada .miEu{position:absolute;transform:translate(-50%,-100%);touch-action:none;cursor:pointer;filter:drop-shadow(0 5px 4px rgba(0,30,60,.4))}.miEu img{position:absolute;height:auto;filter:none!important;transform:none;pointer-events:none}.miEu .miCorpo{position:static;width:100%;display:block}.miEu .miAc{outline:0!important}.miCamada img{position:absolute;height:auto;transform:translate(-50%,-100%);filter:drop-shadow(0 5px 4px rgba(0,30,60,.4));touch-action:none;cursor:pointer}.miCamada.edita img{cursor:grab}.miCamada .miEu.sel,.miCamada img.sel{outline:3px dashed #fff;outline-offset:3px}.miCamada .miEu.pega,.miCamada img.pega{filter:drop-shadow(0 10px 8px rgba(0,30,60,.5)) brightness(1.1)}
.miBarra{display:flex;gap:8px;margin-bottom:max(10px,env(safe-area-inset-bottom));padding:8px 12px;border-radius:18px;border:3px solid #ffcf3f;background:linear-gradient(#2a4f9a,#13306a)}.miBarra .btn{font-size:17px!important;padding:6px 12px!important;height:auto!important;min-height:0!important;width:auto!important}
.miPainel{position:absolute;left:0;right:0;bottom:0;max-height:55vh;transform:translateY(105%);transition:transform .25s;background:linear-gradient(#fff6d8,#f0dca8);border-top:4px solid #c98a00;border-radius:22px 22px 0 0;padding:10px;overflow-y:auto;z-index:2}.miPainel.on{transform:none}
.miAbas{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}.miAbas button{padding:6px 10px;border-radius:12px;border:2px solid #c98a00;background:#fff;font-weight:900;color:#4a2a00}.miAbas button.sel{background:#ffcf3f}.miSaldo{margin-left:auto;font-weight:900;color:#12457f}
.miGrade{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.miCard{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px 8px;border-radius:14px;background:#fffdf4;border:3px solid #c98a00;text-align:center}.miCard img{height:66px;object-fit:contain}.miCard b{font-size:12px;color:#4a2a00;line-height:1.1}.miCard small{font-size:11px;font-weight:900;color:#7a2a2a}.miCard.lock img{filter:grayscale(.8) brightness(.9)}
.miNovo{margin:auto;width:min(92vw,520px);padding:16px;border-radius:24px;background:linear-gradient(#fff6d8,#f0dca8);border:5px solid #c98a00;text-align:center;color:#4a2a00}.miNovo h2{margin:0 0 4px;font:400 26px "Lilita One","Nunito",sans-serif;color:#7a1626}.miBases{display:flex;gap:8px;margin:8px 0}.miBases button{flex:1;padding:3px;border-radius:14px;border:4px solid #fff;background:#fff}.miBases button.sel{border-color:#ff8a1f;box-shadow:0 0 12px #ffcf3f}.miBases img{width:100%;display:block;border-radius:10px}
#miNome{width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:3px solid #c98a00;font:900 20px "Nunito",sans-serif;text-align:center}.miSug{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.miSug button{padding:4px 10px;border-radius:12px;border:2px solid #c98a00;background:#fff;font-weight:800;font-size:13px}.miAviso{font-size:12px;font-weight:800;margin:4px}
.miCamada div.miEu{position:absolute;transform:translate(-50%,-100%);height:auto}.miCamada .miEu img{transform:none;filter:none;outline:0}.miCamada .miEu img.miCorpo{position:static;width:100%;display:block}.miCamada .miEu img.miAc{position:absolute}.miCamada div.miEu.sel{outline:3px dashed #fff;outline-offset:3px}`;
  document.head.appendChild(st);
})();
