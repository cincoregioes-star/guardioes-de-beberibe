/* Guardiões de Beberibe · vidas, ajuda do Orientador, vidas infinitas, login diário e pergunta antes da fase */
(function () {
  'use strict';
  S.infAte = S.infAte || 0; S.ajudaTs = S.ajudaTs || 0; S.login = S.login || ''; S.dias = S.dias || 0; S.perg = S.perg || {};
  const hoje = () => new Date().toLocaleDateString('sv');
  const infinita = () => Date.now() < S.infAte;
  const fmt = ms => { const m = Math.ceil(ms / 60000); return m >= 60 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min' : m + ' min'; };
  const darInfinita = min => { S.infAte = Math.max(Date.now(), S.infAte) + min * 60000; guardar(); renderTopo(); };
  const dar = k => { S.inv[k] = (S.inv[k] || 0) + 1; };
  window.RRVidas = { infinita, darInfinita };

  /* ---------- vidas infinitas: não gasta vida enquanto o tempo corre ---------- */
  const _perder = perderVida;
  perderVida = function () { if (infinita()) { S.streak = 0; guardar(); relDerrota(); return; } _perder(); };
  const _topo = renderTopo;
  renderTopo = function () { _topo(); if (infinita()) $('pVidas').innerHTML = `${IC.coracao(30)}∞<small>${fmt(S.infAte - Date.now())}</small>`; };

  /* ---------- sem vidas: pedir ajuda ao Orientador Cantadeli ---------- */
  const ESPERA = 2 * 3600 * 1000;
  function semVidas(L) {
    const resta = S.ajudaTs + ESPERA - Date.now(), pode = resta <= 0;
    janela(`<div style="display:flex;justify-content:center"><img src="${IMG('personagens/cantadeli-retrato')}" alt="" style="width:92px;height:92px;border-radius:50%;object-fit:cover;border:4px solid #f5c542"></div>
      <h3>Sem vidas</h3><p>Uma vida nova chega em <b>${tempoVida()}</b>. Ou peça ajuda ao Orientador Cantadeli.</p>
      <div class="botoes"><button class="btn" data-a="ajuda" ${pode ? '' : 'disabled'}>${pode ? 'Pedir ajuda ao Cantadeli' : 'Ele volta em ' + fmt(resta)}</button>
      <button class="btn laranja peq" data-a="rec" ${S.moedas < 500 ? 'disabled' : ''}>Vidas cheias · ${IC.moeda(18)} 500</button>
      <button class="btn azul peq" data-a="recJ" ${S.cristais < 20 ? 'disabled' : ''}>Vidas cheias · ${IC.cristal(18)} 20</button></div>`,
      { rib: 'Vidas', acao: a => {
        if (a === 'ajuda' && pode) { S.ajudaTs = Date.now(); S.vidas = Math.max(S.vidas, 0) + 1; guardar(); renderTopo(); fecharJanela(); toast('O Orientador Cantadeli ouviu você e deu 1 vida!'); }
        else if (a === 'rec' && S.moedas >= 500) { S.moedas -= 500; S.vidas = 5; guardar(); renderTopo(); fecharJanela(); }
        else if (a === 'recJ' && S.cristais >= 20) { S.cristais -= 20; S.vidas = 5; guardar(); renderTopo(); fecharJanela(); }
      } });
  }

  /* ---------- uma pergunta, 3 respostas, antes de cada fase ---------- */
  const PERG = [
    // Morro Branco
    ['Por que as falésias têm tantas cores?', ['Alguém pinta todo ano', 'Cada camada tem um tipo de areia e argila', 'As nuvens deixam a cor'], 1],
    ['O que fazer com a areia colorida das falésias?', ['Usar com cuidado, sem estragar a falésia', 'Levar sacos para casa', 'Subir e pular nelas'], 0],
    ['A jangada é o barco tradicional de quem?', ['Mineradores', 'Esquiadores', 'Pescadores do litoral'], 2],
    ['A renda de bilro é feita com...', ['Fios, bilros e muita paciência', 'Cola e papel', 'Máquinas gigantes'], 0],
    ['Para a praia ficar limpa, o lixo deve ir para...', ['A areia', 'A lixeira', 'O mar'], 1],
    ['O que a maré faz?', ['Fica parada o dia todo', 'Só existe no inverno', 'Sobe e desce o nível do mar'], 2],
    // Centro
    ['A Praça Matriz é um lugar para...', ['Todo mundo se encontrar e conviver', 'Só os turistas', 'Só guardar carros'], 0],
    ['A Prefeitura cuida de...', ['Só de festas', 'Ruas, escolas e postos de saúde', 'Só dos carros'], 1],
    ['A Secretaria de Educação cuida de...', ['Só de esportes', 'Dos mercados', 'Das escolas, dos professores e da merenda'], 2],
    ['A assistência social ajuda famílias que...', ['Precisam de apoio e orientação', 'Já têm tudo', 'Moram longe'], 0],
    ['No esporte, jogar limpo é...', ['Ganhar a qualquer custo', 'Respeitar as regras e o adversário', 'Vencer sem treinar'], 1],
    ['Cidadão é quem...', ['Só tem direitos', 'Só tem deveres', 'Tem direitos e cuida dos deveres'], 2],
    // Sítio Lucas
    ['A casa de farinha transforma a mandioca em...', ['Farinha e goma', 'Sorvete', 'Papel'], 0],
    ['Uma horta precisa de...', ['Só de sombra', 'Água, sol e cuidado', 'Só de barulho'], 1],
    ['Quem comprou o Sítio Lucas, segundo a história da família?', ['Um rei português', 'Nenhuma família', 'Baltazar Ferreira do Vale'], 2],
    ['Respeitar quem é mais velho é...', ['Escutar e aprender com suas histórias', 'Interromper sempre', 'Ignorar os conselhos'], 0],
    ['A capelinha do sítio serve para...', ['Guardar máquinas', 'Reunir a comunidade para rezar e celebrar', 'Vender comida'], 1],
    ['Doar um terreno para uma escola é um gesto de...', ['Egoísmo', 'Pressa', 'Generosidade'], 2],
    // Praia das Fontes e Uruaú
    ['A água doce que brota perto da praia vem de...', ['Reservas de água no subsolo', 'Das nuvens, só de noite', 'Do sal do mar'], 0],
    ['As dunas ajudam a...', ['Atrapalhar o vento', 'Proteger a costa e guardar água', 'Esconder o sol'], 1],
    ['Onde um rio encontra o mar chama-se...', ['Nascente', 'Ladeira', 'Foz'], 2],
    ['A tapioca é feita com a goma de...', ['Mandioca', 'Milho', 'Arroz'], 0],
    ['O lixo jogado na rua pode parar...', ['Só no quintal', 'No rio e no mar', 'No céu'], 1],
    ['Quem deve cuidar das praias?', ['Só o governo', 'Só os turistas', 'Todo mundo'], 2],
    // Litoral
    ['A igreja de Parajuru, de frente para o mar, é de...', ['Bom Jesus dos Navegantes', 'São Jorge dos Ventos', 'Nossa Senhora das Dunas'], 0],
    ['Do alto de um mirante a gente consegue...', ['Ouvir o vento', 'Enxergar a costa de longe', 'Pescar mais rápido'], 1],
    ['Em Sucatinga, o rio encontra o mar e muitas famílias vivem...', ['Do turismo de neve', 'Da mineração', 'Da pesca'], 2],
    ['Pescadores consertando redes juntos mostram...', ['Cooperação', 'Pressa', 'Disputa'], 0],
    ['O vento forte do litoral é bom para...', ['Plantar café', 'Praticar kitesurf', 'Esquiar'], 1],
    ['Quem doou terreno para a igreja e o cemitério de Parajuru?', ['Dr. Augusto', 'Seu Raimundo', 'Coronel Aderaldo'], 2],
    // Interior
    ['Itapeim antes se chamava...', ['Cruzeiro', 'Forquilha', 'Beberibe Velho'], 0],
    ['A Serra do Félix mostra que Beberibe também tem...', ['Só praias', 'Interior, com outro clima e outro jeito de viver', 'Só cidades grandes'], 1],
    ['Forquilha é...', ['Uma ilha', 'Um rio', 'Um distrito de Beberibe'], 2],
    ['Um memorial serve para...', ['Guardar a memória', 'Vender doces', 'Treinar esportes'], 0],
    ['Num parque cuidado, todas as idades podem...', ['Só dormir', 'Conviver e brincar', 'Só trabalhar'], 1],
    ['Ser guardião é conhecer, escutar e...', ['Esquecer', 'Competir', 'Cuidar'], 2]
  ];
  /* pergunta de cada fase: as fases extras trazem a sua; as originais usam a lista acima, na ordem */
  const PERGF = []; let _o = 0;
  FASES.forEach((f, i) => { if (f.perg) { const o = f.perg[1].slice(), k = i % 3, c = o.shift(); o.splice(k, 0, c); PERGF[i] = [f.perg[0], o, k]; } else if (PERG[_o]) PERGF[i] = PERG[_o] && [PERG[_o][0], PERG[_o][1], PERG[_o][2]], _o++; });
  const BOOST = ['foguete', 'dinamite', 'martelo', 'bola'];
  function perguntar(L) {
    const q = PERGF[L], p = q[0], ops = q[1], c = q[2];
    janela(`<div style="display:flex;justify-content:center"><img src="${IMG('personagens/sheldon-retrato')}" alt="" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:4px solid #f5c542"></div>
      <p style="font-weight:900;margin:6px 0">${p}</p><div class="gbOps">${ops.map((o, i) => `<button class="gbMis azul" data-a="${i}"><div><b>${o}</b></div></button>`).join('')}</div>
      <p style="font-size:13px;margin:6px 0 0;opacity:.8">Acertou? Ganha um reforço. Errou? Joga do mesmo jeito.</p>`,
      { rib: 'Pergunta da turma', fechar: false, acao: a => {
        S.perg[L] = 1; const certo = +a === c; let msg;
        if (certo) { const k = BOOST[Math.floor(Math.random() * BOOST.length)]; dar(k); msg = `<h3>Isso mesmo!</h3><p>Você ganhou <b>+1 ${NOMES_REF[k]}</b>.</p>`; som('moeda'); }
        else msg = `<h3>Quase!</h3><p>A resposta era: <b>${ops[c]}</b>.</p><p>Sem problema, você joga do mesmo jeito.</p>`;
        guardar();
        janela(msg + `<div class="botoes"><button class="btn" data-a="ir">Jogar a fase</button></div>`, { rib: 'Pergunta da turma', fechar: false, acao: () => { fecharJanela(); preFase(L); } });
      } });
  }

  const _pre = preFase;
  preFase = function (L) {
    if (typeof L === 'string') return _pre(L);
    regenVidas();
    if (!infinita() && S.vidas <= 0 && ilhaLiberada(ilhaDeFase(L)) && L <= S.prog) return semVidas(L);
    if (L <= S.prog && ilhaLiberada(ilhaDeFase(L)) && PERGF[L] && L % 3 === 2 && !S.perg[L]) return perguntar(L);
    return _pre(L);
  };

  /* ---------- login diário (7 dias) ---------- */
  const DIAS = [
    ['100 moedas', () => { S.moedas += 100; }],
    ['Foguete + Dinamite', () => { dar('foguete'); dar('dinamite'); }],
    ['1 hora de vidas infinitas', () => darInfinita(60)],
    ['5 joias', () => { S.cristais += 5; }],
    ['300 moedas', () => { S.moedas += 300; }],
    ['Martelo + Bola da Amizade', () => { dar('martelo'); dar('bola'); }],
    ['3 horas de vidas infinitas + 10 joias', () => { darInfinita(180); S.cristais += 10; }]
  ];
  function loginDiario() {
    const h = hoje(); if (S.login === h) return;
    const ont = new Date(Date.now() - 864e5).toLocaleDateString('sv');
    const dia = S.login === ont ? (S.dias % 7) + 1 : 1;
    const tira = DIAS.map((d, i) => `<div style="flex:1;min-width:0;padding:4px 2px;border-radius:10px;background:${i + 1 === dia ? '#f5c542' : i + 1 < dia ? '#9be3a5' : '#fff8'};font-size:11px;font-weight:900;color:#24365f">Dia ${i + 1}</div>`).join('');
    janela(`<div style="display:flex;justify-content:center"><img src="${IMG('personagens/dandara-retrato')}" alt="" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:4px solid #f5c542"></div>
      <h3>Bom te ver de novo!</h3><div style="display:flex;gap:4px;margin:6px 0">${tira}</div>
      <p>Presente do dia ${dia}: <b>${DIAS[dia - 1][0]}</b></p><div class="botoes"><button class="btn" data-a="pegar">Pegar presente</button></div>`,
      { rib: 'Presente do dia', fechar: false, acao: () => { S.login = h; S.dias = dia; DIAS[dia - 1][1](); guardar(); renderTopo(); som('moeda'); fecharJanela(); } });
  }
  setInterval(() => {
    const livre = !$('modal').classList.contains('on') && !$('historia').classList.contains('on') && !G && (S.cenas || {}).inicio && telaAtual !== 'sAbertura' && telaAtual !== 'sJogo';
    if (livre && S.login !== hoje()) loginDiario();
    if (infinita()) renderTopo();
  }, 2500);
})();
