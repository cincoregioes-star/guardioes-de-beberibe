/* Guardiões de Beberibe · AMIGOS, PRESENTES E CAMPEONATO SEMANAL
   Servidor: Supabase (projeto "guardioes-de-beberibe"). Não há login nem e-mail: cada aparelho gera um segredo aleatório (S.am.token) e o servidor só guarda o hash dele.
   Não há chat nem nome real: o jogador escolhe um apelido de uma lista e um personagem como avatar. Amigos entram só pelo CÓDIGO de 6 letras.
   Presentes: 1 vida e 1 envio de moedas por amigo por dia. Campeonato: pontos da semana (segunda a domingo) entre você e seus amigos. */
(function () {
  const URL = 'https://sromitxjpqfujjfsnfvo.supabase.co', KEY = 'sb_publishable_qNUp0m6sAJshmOFVsB334Q_S6J9jcE8';
  const AVATARES = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'];
  const ADJ = ['Corajoso', 'Curioso', 'Gentil', 'Esperto', 'Valente', 'Alegre', 'Atento', 'Leal', 'Criativo', 'Veloz', 'Sereno', 'Forte'];
  const ret = a => `assets/img/personagens/${a}-retrato.webp`;
  const am = () => S.am || null;
  let aba = 'amigos', cache = { amigos: null, caixa: null, rank: null }, caixaN = 0;

  async function rpc(nome, args) {
    const r = await fetch(`${URL}/rest/v1/rpc/${nome}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
    if (!r.ok) throw new Error('http ' + r.status);
    const t = await r.text(); return t ? JSON.parse(t) : null;
  }
  const seg = () => { const a = new Uint8Array(24); (crypto || window.msCrypto).getRandomValues(a); return Array.from(a, b => b.toString(16).padStart(2, '0')).join(''); };
  const sugestoes = () => { const o = []; while (o.length < 4) { const n = `Guardião ${ADJ[Math.floor(Math.random() * ADJ.length)]} ${10 + Math.floor(Math.random() * 90)}`; if (!o.includes(n)) o.push(n); } return o; };
  const cod = c => c ? c.slice(0, 3) + '-' + c.slice(3) : '';
  const falhou = () => { som('erro'); toast('Sem conexão com a internet. Tente de novo.'); };

  /* ---------- criar a conta (primeira vez) ---------- */
  let escolhaAv = 'dandara', nomes = sugestoes();
  function telaCriar() {
    janela(`<p class="amDica">Escolha seu personagem e um apelido. <b>Não use seu nome verdadeiro</b>: os amigos só veem o apelido.</p>
      <div class="amAvs">${AVATARES.map(a => `<button class="amAv ${a === escolhaAv ? 'sel' : ''}" data-a="av" data-v="${a}"><img src="${ret(a)}" alt="${a}"></button>`).join('')}</div>
      <div class="amNomes">${nomes.map(n => `<button class="btn peq azul" data-a="nome" data-v="${n}">${n}</button>`).join('')}</div>
      <div class="botoes"><button class="btn peq cinza" data-a="outros">🎲 Outros apelidos</button></div>`, { rib: 'Meu perfil', acao: async (a, b) => {
      if (a === 'av') { escolhaAv = b.dataset.v; telaCriar(); }
      else if (a === 'outros') { nomes = sugestoes(); telaCriar(); }
      else if (a === 'nome') {
        try { const token = seg(), r = await rpc('rr_registrar', { p_token: token, p_apelido: b.dataset.v, p_avatar: escolhaAv }); S.am = { token, codigo: r.codigo, apelido: r.apelido, avatar: r.avatar }; guardar(); som('construir'); abrir('amigos'); }
        catch (e) { falhou(); }
      }
    } });
  }

  /* ---------- janela principal ---------- */
  async function abrir(novaAba) {
    if (!am()) { telaCriar(); return; }
    aba = novaAba || aba;
    const abas = [['amigos', '👥'], ['caixa', `🎁${caixaN ? ' ' + caixaN : ''}`], ['rank', '🏆'], ['turma', '🏫']];
    const NA = { amigos: 'Amigos', caixa: 'Caixa', rank: 'Campeonato', turma: 'Turma' };
    const topo = `<div class="amTopo">${abas.map(([k, n]) => `<button class="btn peq ${aba === k ? '' : 'cinza'}" data-a="aba" data-v="${k}" aria-label="${NA[k]}" style="font-size:22px">${n}</button>`).join('')}</div><p class="amDica" style="margin:0 2px 6px;text-align:center;font-size:15px">${NA[aba]}</p>`;
    janela(topo + '<div class="amCorpo"><p class="amDica">Carregando…</p></div>', { rib: 'Amigos', acao: tratar });
    try {
      let h = '';
      if (aba === 'amigos') { const l = await rpc('rr_amigos', { p_token: am().token }); cache.amigos = l; h = htmlAmigos(l); }
      else if (aba === 'caixa') { const l = await rpc('rr_caixa', { p_token: am().token }); cache.caixa = l; caixaN = l.length; h = htmlCaixa(l); }
      else if (aba === 'turma') { const t = await rpc('rr_turma', { p_token: am().token }); cache.turma = t; h = htmlTurma(t); }
      else { const l = await rpc('rr_ranking', { p_token: am().token }); cache.rank = l; h = htmlRank(l); }
      const c = document.querySelector('.amCorpo'); if (c) c.innerHTML = h;
    } catch (e) { const c = document.querySelector('.amCorpo'); if (c) c.innerHTML = '<p class="amDica">Sem conexão. Verifique a internet e tente de novo.</p>'; }
  }
  const htmlAmigos = l => `<div class="amMeu"><img src="${ret(am().avatar)}" alt=""><div><small>Seu código de amigo</small><b class="amCod">${cod(am().codigo)}</b><small>${am().apelido}</small></div><button class="btn peq laranja" data-a="comp">Compartilhar</button></div>
    <div class="amAdd"><input id="amIn" maxlength="7" placeholder="Código do amigo" autocomplete="off" autocapitalize="characters"><button class="btn peq" data-a="add">Adicionar</button></div>
    ${l.length ? `<div class="amLista">${l.map(f => `<div class="amLin"><img src="${ret(f.avatar)}" alt=""><div><b>${f.apelido}</b><small>Fase ${f.prog} · ${f.pontos.toLocaleString('pt-BR')} pts na semana</small></div>
      <button class="btn peq ${f.enviou_vida ? 'cinza' : 'verde'}" data-a="env" data-id="${f.id}" data-t="vida" ${f.enviou_vida ? 'disabled' : ''}>❤️ Vida</button>
      <button class="btn peq ${f.enviou_moedas ? 'cinza' : 'azul'}" data-a="env" data-id="${f.id}" data-t="moedas" ${f.enviou_moedas ? 'disabled' : ''}>🪙 50</button></div>`).join('')}</div>`
      : '<p class="amDica" style="text-align:center">Você ainda não tem amigos aqui. Peça o código de um colega e toque em <b>Adicionar</b>!</p>'}
    <p class="amNota">Você pode mandar 1 vida e 1 presente de moedas por amigo, por dia.</p>`;
  const NOME_T = { vida: '❤️ 1 vida', moedas: '🪙 50 moedas', joias: '💎 joias' };
  const htmlCaixa = l => l.length ? `<div class="amLista">${l.map(g => `<div class="amLin"><img src="${ret(g.avatar)}" alt=""><div><b>${g.de}</b><small>mandou ${NOME_T[g.tipo] || g.tipo}</small></div><button class="btn peq" data-a="abrir" data-id="${g.id}" data-t="${g.tipo}" data-q="${g.qtd}">Pegar</button></div>`).join('')}</div>${l.length > 1 ? '<div class="botoes"><button class="btn peq laranja" data-a="todos">Pegar tudo</button></div>' : ''}` : '<p class="amDica" style="text-align:center">Nenhum presente por enquanto. Convide amigos!</p>';
  function tempoRank() { const a = new Date(), d = (8 - (a.getDay() || 7)) % 7 || 7, f = new Date(a); f.setDate(a.getDate() + d); f.setHours(0, 0, 0, 0); const h = Math.floor((f - a) / 36e5); return `${Math.floor(h / 24)}d ${h % 24}h`; }
  const htmlRank = l => { const m = ['🥇', '🥈', '🥉'];
    const pod = l.slice(0, 3).map((p, i) => `<div class="amPod p${i + 1}"><span>${m[i]}</span><img src="${ret(p.avatar)}" alt=""><b>${p.apelido}</b><small>${p.pontos.toLocaleString('pt-BR')}</small></div>`).join('');
    return `<p class="amDica">Termina em <b>${tempoRank()}</b>. Vença fases, faça mais pontos e suba no pódio!</p><div class="amPodio">${pod}</div>
      <div class="amLista">${l.map(p => `<div class="amLin ${p.eu ? 'eu' : ''}"><span class="amPos">${p.pos}º</span><img src="${ret(p.avatar)}" alt=""><div><b>${p.apelido}${p.eu ? ' (você)' : ''}</b></div><b>${p.pontos.toLocaleString('pt-BR')}</b></div>`).join('')}</div>`; };

  const htmlTurma = t => !t.tem ? `<p class="amDica">Professores: criem uma turma e passem o código aos alunos. Alunos: digitem o código da turma. Só aparecem apelidos e pontos da semana.</p>
    <div class="amAdd"><input id="amTurma" maxlength="6" placeholder="Código da turma" autocomplete="off" autocapitalize="characters"><button class="btn peq" data-a="entrarT">Entrar</button></div>
    <div class="amAdd"><input id="amTurmaNome" maxlength="30" placeholder="Nome da turma (ex.: 7º ano A)" style="letter-spacing:0;text-transform:none;font-size:16px"><button class="btn peq laranja" data-a="criarT">Criar turma</button></div>`
    : `<div class="amMeu"><div><small>Sua turma</small><b style="font-size:20px;color:#6b1020">${t.nome}</b><small>${t.membros} aluno(s) · ${t.pontos_turma.toLocaleString('pt-BR')} pts na semana</small><small>Código: <b>${t.codigo}</b></small></div><button class="btn peq laranja" data-a="compT">Compartilhar</button></div>
    <div class="amLista">${t.ranking.map(p => `<div class="amLin ${p.eu ? 'eu' : ''}"><span class="amPos">${p.pos}º</span><img src="${ret(p.avatar)}" alt=""><div><b>${p.apelido}${p.eu ? ' (você)' : ''}</b></div><b>${p.pontos.toLocaleString('pt-BR')}</b></div>`).join('')}</div><div class="botoes"><button class="btn peq cinza" data-a="sairT">Sair da turma</button></div>`;
  async function tratar(a, b) {
    try {
      if (a === 'aba') { abrir(b.dataset.v); return; }
      if (a === 'criarT' || a === 'entrarT') { const M = { codigo_nao_existe: 'Código de turma não encontrado.', turma_cheia: 'Turma cheia.', limite: 'Limite de turmas atingido.', nome: 'Escreva o nome da turma.' };
        const r = a === 'criarT' ? await rpc('rr_criar_turma', { p_token: am().token, p_nome: (document.getElementById('amTurmaNome').value || '').trim() }) : await rpc('rr_entrar_turma', { p_token: am().token, p_codigo: document.getElementById('amTurma').value || '' });
        if (r.ok) { som('coletar'); toast(a === 'criarT' ? 'Turma criada! Passe o código aos alunos.' : `Você entrou na turma ${r.nome}!`); abrir('turma'); } else { som('erro'); toast(M[r.erro] || 'Não deu certo.'); } return; }
      if (a === 'sairT') { await rpc('rr_sair_turma', { p_token: am().token }); abrir('turma'); return; }
      if (a === 'compT') { const t = cache.turma, tx = `Entre na turma "${t.nome}" no Guardiões de Beberibe! Código da turma: ${t.codigo}  https://cincoregioes-star.github.io/guardioes-de-beberibe/`; if (navigator.share) navigator.share({ text: tx }).catch(() => {}); else { navigator.clipboard && navigator.clipboard.writeText(tx); toast('Convite copiado!'); } return; }
      if (a === 'comp') { const t = `Joga comigo no Guardiões de Beberibe! Meu código de amigo: ${cod(am().codigo)}  https://cincoregioes-star.github.io/guardioes-de-beberibe/`; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else { navigator.clipboard && navigator.clipboard.writeText(t); toast('Convite copiado!'); } return; }
      if (a === 'add') { const v = (document.getElementById('amIn').value || '').trim(); if (v.length < 6) { toast('Digite o código de 6 letras.'); return; }
        const r = await rpc('rr_add_amigo', { p_token: am().token, p_codigo: v }); const M = { codigo_nao_existe: 'Código não encontrado.', e_voce: 'Esse é o seu próprio código!', limite: 'Você já tem amigos demais.', sem_conta: 'Crie seu perfil primeiro.' };
        if (r.ok) { som('coletar'); toast(`${r.apelido} agora é seu amigo!`); abrir('amigos'); } else { som('erro'); toast(M[r.erro] || 'Não deu certo.'); } return; }
      if (a === 'env') { const r = await rpc('rr_enviar', { p_token: am().token, p_para: b.dataset.id, p_tipo: b.dataset.t });
        const M = { ok: 'Presente enviado!', ja_enviou_hoje: 'Você já enviou hoje para esse amigo.', limite_do_amigo: 'Esse amigo já recebeu o máximo hoje.' }; if (r === 'ok') som('coletar'); else som('erro'); toast(M[r] || 'Não deu certo.'); abrir('amigos'); return; }
      if (a === 'abrir' || a === 'todos') { const itens = a === 'todos' ? (cache.caixa || []) : [{ id: +b.dataset.id, tipo: b.dataset.t, qtd: +b.dataset.q }]; let v = 0, m = 0, pulou = 0;
        for (const g of itens) { if (g.tipo === 'vida' && S.vidas >= 5) { pulou++; continue; } const r = await rpc('rr_abrir', { p_token: am().token, p_id: g.id }); if (!r || !r.ok) continue; if (r.tipo === 'vida') { S.vidas = Math.min(5, S.vidas + r.qtd); v += r.qtd; } else if (r.tipo === 'moedas') { S.moedas += r.qtd; m += r.qtd; } else if (r.tipo === 'joias') S.cristais += r.qtd; }
        guardar(); renderTopo(); if (v || m) { som('moeda'); toast(`Você pegou ${v ? v + ' vida(s)' : ''}${v && m ? ' e ' : ''}${m ? m + ' moedas' : ''}!`); } if (pulou) toast('Suas vidas já estão cheias: o presente de vida fica na caixa para depois.'); abrir('caixa'); }
    } catch (e) { falhou(); }
  }

  /* ---------- ligações com o jogo ---------- */
  /* prêmio do pódio da semana passada (1º, 2º, 3º; os demais ganham um mimo) */
  async function premio() {
    if (!am() || !navigator.onLine || window.__amPremio) return; window.__amPremio = 1;
    try { const r = await rpc('rr_premio', { p_token: am().token }); if (!r || !r.ok) return;
      const T = { 1: [30, 300, '🥇 1º lugar'], 2: [20, 200, '🥈 2º lugar'], 3: [10, 100, '🥉 3º lugar'] }[r.pos] || [3, 30, `${r.pos}º lugar`];
      S.cristais += T[0]; S.moedas += T[1]; S.deco = S.deco || { tem: {}, pos: {}, ac: {}, eq: {} };
      let extra = ''; if (r.pos <= 3) { RRMinhaIlha.premiar('trofeu'); extra = ' e a <b>Fonte do Campeão</b> para a Minha Ilha'; if (r.pos === 1) { S.deco.ac.campeao = 1; extra += ' e a <b>Coroa da Campeã</b>'; } }
      guardar(); renderTopo(); som('estrela');
      janela(`<div style="text-align:center"><div style="font-size:64px">${r.pos <= 3 ? ['🥇', '🥈', '🥉'][r.pos - 1] : '🎖️'}</div><h3>Campeonato da semana: ${T[2]}!</h3><p>Você fez <b>${r.pontos.toLocaleString('pt-BR')}</b> pontos entre ${r.participantes} jogadores.</p><p>Prêmio: 💎 ${T[0]} e 🪙 ${T[1]}${extra}.</p></div><div class="botoes"><button class="btn" data-a="ok">Oba!</button></div>`, { rib: 'Prêmio do campeonato', ribCor: 'verde', acao: () => fecharJanela() });
    } catch (e) { window.__amPremio = 0; } }
  function pontuar(fase, pts) { if (!am()) return; rpc('rr_pontuar', { p_token: am().token, p_fase: fase, p_pts: Math.round(pts) }).catch(() => {}); }
  async function atualizaAviso() { if (!am() || !navigator.onLine) return; try { const l = await rpc('rr_caixa', { p_token: am().token }); caixaN = l.length; const b = document.querySelector('.evBt[data-ev=amigos] .evAv'); if (b) { b.textContent = caixaN || ''; b.style.display = caixaN ? '' : 'none'; } window.__amAviso = caixaN; } catch (e) {} }
  window.RRAmigos = { abrir, pontuar, aviso: () => caixaN };
  setInterval(() => { if (typeof telaAtual !== 'undefined' && telaAtual === 'sReino') atualizaAviso(); }, 60000); setTimeout(atualizaAviso, 4000); setTimeout(premio, 6000);

  const st = document.createElement('style'); st.textContent = `
.amTopo{display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap}.amTopo .btn{flex:1;font-size:14px;padding:6px 8px}
.amDica{margin:4px 2px 8px;font-size:14px;font-weight:800;color:#274a73}.amNota{margin:8px 2px 0;font-size:12px;font-weight:800;color:#6a5a40;text-align:center}
.amAvs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0}.amAv{width:58px;height:58px;border-radius:50%;border:3px solid #fff;padding:0;overflow:hidden;background:#fff;box-shadow:0 2px 0 #7d5a1e}.amAv img{width:100%;height:100%;object-fit:cover}.amAv.sel{border-color:#ffcf3f;box-shadow:0 0 0 3px #ff8a1f,0 0 14px #ffe36a}
.amNomes{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}.amNomes .btn{font-size:14px;white-space:normal;height:auto;padding:8px 6px}
.amMeu{display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;background:linear-gradient(#fff6c8,#ffe08a);border:3px solid #c98a00;margin-bottom:8px}.amMeu img{width:54px;height:54px;border-radius:50%;border:3px solid #fff;object-fit:cover}.amMeu div{flex:1;display:flex;flex-direction:column;line-height:1.1}.amMeu small{font-size:11px;font-weight:800;color:#6a4a10}.amCod{font-family:"Lilita One","Nunito",sans-serif;font-weight:400;font-size:28px;color:#6b1020;letter-spacing:2px}
.amAdd{display:flex;gap:6px;margin-bottom:8px}.amAdd input{flex:1;min-width:0;border:3px solid #c98a00;border-radius:12px;padding:8px 10px;font:900 18px "Nunito",sans-serif;text-transform:uppercase;letter-spacing:2px;text-align:center}
.amLista{display:flex;flex-direction:column;gap:6px;max-height:42vh;overflow-y:auto}.amLin{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:12px;background:#f7f0dc;border:2px solid #d6b86a}.amLin.eu{background:#fff3b0;border-color:#ff8a1f}.amLin img{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #fff;flex:none}.amLin div{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.1;color:#3a2a10}.amLin b{font-size:14px}.amLin small{font-size:11px;font-weight:800;color:#7a6a40}.amLin .btn.peq{font-size:13px;padding:5px 8px;flex:none}.amPos{font-family:"Lilita One","Nunito",sans-serif;font-size:18px;color:#6b1020;min-width:30px}
.amPodio{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:6px 0 10px}.amPod{display:flex;flex-direction:column;align-items:center;width:30%;padding:6px 4px;border-radius:14px 14px 0 0;color:#3a2a10;text-align:center;line-height:1.1}.amPod span{font-size:26px}.amPod img{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid #fff}.amPod b{font-size:12px}.amPod small{font-size:12px;font-weight:900}
.amPod.p1{background:linear-gradient(#ffe36a,#e6a800);min-height:130px}.amPod.p2{background:linear-gradient(#f2f6fa,#b6c2d2);min-height:108px}.amPod.p3{background:linear-gradient(#f3c28f,#c9753a);min-height:92px}`;
  document.head.appendChild(st);
})();
