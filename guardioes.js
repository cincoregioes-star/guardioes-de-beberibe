/* =====================================================================
   GUARDIÕES DE BEBERIBE · Missão Morro Branco
   História, textos, álbum de figurinhas e missões. Carrega por cima do motor do jogo.
   ===================================================================== */
(function () {
  const NOMES = [
    ['Mirante das Falésias', 'Casa da Areia Colorida', 'Porto das Jangadas', 'Casa das Labirinteiras', 'Praça da Praia Limpa', 'Ponte para o Centro'],
    ['Praça Matriz', 'Prefeitura de Beberibe', 'Secretaria de Educação', 'Secretaria de Assistência Social', 'Escola de Futebol BEC', 'Ponte para o Sítio Lucas'],
    ['Casa-grande do Sítio Lucas', 'Engenho', 'Casa de Farinha', 'Capelinha', 'Horta e Pomar', 'Ponte para as Praias'],
    ['Bicas da Praia das Fontes', 'Lagoa do Uruaú', 'Duna do Pôr do Sol', 'Foz do Rio Choró', 'Barraca de Tapioca', 'Ponte para os Distritos do Mar'],
    ['Igreja de Parajuru', 'Mirante do Pontal', 'Barra da Sucatinga', 'Rancho de Paripueira', 'Escola de Kitesurf', 'Ponte para o Interior'],
    ['Cruzeiro de Itapeim', 'Serra do Félix', 'Forquilha', 'Memorial de Beberibe', 'Parque da Cidade', 'Casa dos Guardiões']
  ];
  const txtLugar = [
    ['Do alto, dá para ver o mar e as cores da areia. As falésias são um patrimônio de Beberibe: a gente olha, fotografa e não raspa.',
     'Aqui a areia vira desenho dentro da garrafa. É trabalho de artesão, aprendido com paciência.',
     'A jangada é a casa de trabalho do pescador. Quem escuta um jangadeiro aprende sobre vento, maré e coragem.',
     'O labirinto é um bordado feito fio por fio. Cada peça guarda horas de vida de uma mulher da comunidade.',
     'Praia limpa é responsabilidade de todo mundo: de quem mora, de quem visita e de quem trabalha aqui.',
     'Esta ponte liga Morro Branco ao Centro de Beberibe: dali começam as ruas, as escolas e os serviços da cidade.'],
    ['A Praça Matriz é lugar de encontro, de festa e de conversa. Praça cuidada é praça de todos.',
     'A Prefeitura cuida de ruas, escolas, saúde e serviços. Conhecer como ela funciona é parte de ser cidadão.',
     'A Secretaria de Educação organiza escolas, professores, merenda e transporte escolar para quem estuda no município.',
     'A Assistência Social apoia famílias que precisam de ajuda e garante direitos. Ninguém precisa enfrentar dificuldades sozinho.',
     'No esporte a gente aprende a jogar em equipe, a ganhar, a perder e a respeitar o outro.',
     'Esta ponte liga o Centro aos sítios de Beberibe, onde a vida do campo continua.'],
    ['Casas antigas guardam a memória das famílias. Perguntar a quem mora lá é a melhor forma de conhecer essa história.',
     'O engenho lembra o tempo em que a cana marcava a vida da região. O nome Beberibe, segundo a tradição, vem daí.',
     'Na casa de farinha o trabalho é feito em mutirão: muita gente junta deixa o serviço leve.',
     'A capelinha reúne a comunidade em festas e novenas. É lugar de encontro e de memória.',
     'A horta e o pomar mostram que cuidar da terra é cuidar de todos.',
     'Esta ponte leva do sítio até as praias de Beberibe.'],
    ['Na Praia das Fontes, a água doce brota nas bicas, junto às falésias. Água é riqueza: use com cuidado.',
     'A Lagoa do Uruaú atrai moradores e visitantes. Lagoa limpa é vida para os peixes e lazer para todos.',
     'As dunas se movem com o vento e são frágeis. A gente aproveita onde é permitido e não destrói a vegetação.',
     'O Rio Choró chega ao mar nesta foz. Rio limpo é mar limpo: lixo na rua um dia vai parar na água.',
     'Tapioca, coco e caldo de cana: comida da nossa terra que sustenta famílias do litoral.',
     'Esta ponte leva das praias aos distritos à beira-mar: Parajuru, Sucatinga e Paripueira.'],
    ['Parajuru tem a Igreja de Bom Jesus dos Navegantes, de frente para o mar e para os pescadores.',
     'Do mirante se enxerga a costa de longe. Ver de cima ajuda a entender o que precisamos proteger.',
     'Em Sucatinga, o rio encontra o mar e a pesca sustenta muitas famílias.',
     'Em Paripueira, pescadores consertam redes e jangadas juntos. Ninguém faz tudo sozinho.',
     'O vento forte do litoral também virou esporte e turismo, com escolas de kitesurf.',
     'Esta ponte leva do litoral ao interior de Beberibe.'],
    ['Itapeim, antes conhecida como Cruzeiro, guarda no nome a lembrança da cruz da praça.',
     'A Serra do Félix mostra o outro lado de Beberibe: o interior, com outro clima e outras histórias.',
     'Forquilha é um dos distritos do município. Cada distrito tem escola, praça e gente que cuida.',
     'Um memorial guarda a memória da cidade para quem ainda vai nascer.',
     'Um parque cuidado é lugar de encontro para todas as idades.',
     'Ser guardião é conhecer o lugar, escutar quem chegou antes e cuidar do que é de todos.']
  ];
  NOMES.forEach((arr, i) => arr.forEach((n, k) => {
    const cs = ILHAS[i] && ILHAS[i].cons; if (!cs) return;
    const kk = k === arr.length - 1 ? cs.length - 1 : k;      // a última (ponte ou casa final) fica no fim, depois das fases extras
    if (cs[kk]) { cs[kk][0] = n; LUGARES[n] = [txtLugar[i][k]]; }
  }));
  ILHAS.forEach((I, i) => I.cons.forEach((c, k) => { const f = FASES[INICIO[i] + k]; if (f && (f.extra || f.nova)) LUGARES[c[0]] = [f.txt]; }));
  ELOGIOS.splice(0, ELOGIOS.length, 'Boa!', 'Muito bem!', 'Arretado!', 'Que equipe!', 'Eita, coisa linda!', 'Guardião em ação!', 'Excelente!');
  TITULOS.splice(0, TITULOS.length, [0, 'Curioso'], [2, 'Explorador'], [4, 'Aprendiz de Guardião'], [6, 'Guardião de Morro Branco'], [12, 'Guardião do Centro'], [18, 'Guardião do Sítio'], [24, 'Guardião do Litoral'], [30, 'Guardião do Interior'], [36, 'Guardião de Beberibe']);

  /* ---------- história ---------- */
  const f = (quem, q, texto) => fala('ilha-1', quem, q, texto);
  const fi = n => (quem, q, texto) => fala('ilha-' + n, quem, q, texto);
  Object.keys(CENAS).forEach(k => { delete CENAS[k]; });
  Object.assign(PERS, { dandara: 'dandara', nina: 'nina', tico: 'tico', henrique: 'henrique', duda: 'duda', joaquim: 'joaquim', cantadeli: 'cantadeli', zefa: 'zefa', raimundo: 'raimundo', lia2: 'lia2', sheldon: 'sheldon', augusto: 'augusto', valdomiro: 'valdomiro', biab: 'biab',
    leo: 'dandara', bia: 'nina', davi: 'henrique', ana: 'cantadeli', lucia: 'zefa' });
  Object.assign(NOME_PERS, { dandara: 'Dandara', nina: 'Nina', tico: 'Tico', henrique: 'Henrique', duda: 'Duda', joaquim: 'Joaquim', cantadeli: 'Orientador Cantadeli', zefa: 'Vovó Zefa', raimundo: 'Seu Raimundo', lia2: 'Lia', sheldon: 'Sheldon', augusto: 'Dr. Augusto', valdomiro: 'Sr. Valdomiro', biab: 'Bia Brilhante',
    leo: 'Dandara', bia: 'Nina', davi: 'Henrique', ana: 'Orientador Cantadeli', lucia: 'Vovó Zefa' });
  CENAS.inicio = [
    f(['joaquim', 'nina', 'dandara'], 'joaquim', 'Gente, olhem! Achei uma garrafa de areia colorida, com um mapa dentro!'),
    f(['joaquim', 'nina', 'dandara'], 'nina', 'Esse desenho é daqui de Beberibe. Mas falta um pedaço. Vamos mostrar para a Vovó Zefa?'),
    f(['zefa', 'joaquim'], 'zefa', 'Esse mapa... Faz tempo que não vejo. Cuidado, meus filhos: tem gente que quer que essa história seja esquecida.'),
    f(['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim'], 'dandara', 'Então a gente não deixa! Somos seis, e juntos vamos achar esse tesouro. Bora!')
  ];
  CENAS.batalha = [f(['duda', 'trolinho', 'dandara'], 'trolinho', 'Pra que lembrar coisa velha? Deixa tudo sumir... deixa tudo sumir...'),
                   f(['duda', 'trolinho', 'dandara'], 'dandara', 'O que a gente escuta, a gente não esquece. Juntos, a gente lembra!')];
  CENAS.sheldon = [
    f(['sheldon', 'joaquim', 'duda'], 'duda', 'Olha! Um cachorro de coleira azul está cheirando a garrafa!'),
    f(['sheldon', 'joaquim', 'duda'], 'joaquim', 'Ele sentiu o cheiro do mapa. Parece que quer vir com a gente.'),
    f(['sheldon', 'tico', 'dandara'], 'dandara', 'Seja bem-vindo, Sheldon! Agora a turma tem um farejador de tesouros.')
  ];
  const f6 = fi(6);
  CENAS.final = [f6(['zefa', 'joaquim'], 'zefa', 'Vocês escutaram, perguntaram e lembraram. A memória de Beberibe está a salvo.'),
                 f6(['dandara', 'nina', 'joaquim'], 'dandara', 'Mas o Búzio de Ouro ainda espera por nós. Agora é abrir o Álbum e cumprir as missões!')];
  const ENTRADAS = [null,
    ['Centro de Beberibe', 'Aqui no Centro ficam a Praça Matriz, a Prefeitura, as secretarias e a escola de futebol. Quem cuida da cidade também precisa ser escutado.', 'Vamos conhecer quem faz a cidade funcionar!'],
    ['Sítio Lucas', 'No sítio, a casa-grande, o engenho e a casa de farinha guardam a vida de quem plantou e trabalhou aqui.', 'Vamos escutar a história de quem trabalhou a terra!'],
    ['Praia das Fontes e Uruaú', 'Água doce brotando na praia, lagoa, dunas e o rio chegando ao mar. É lindo, e é frágil.', 'Vamos cuidar de cada pedacinho!'],
    ['os distritos do litoral', 'Parajuru, Sucatinga e Paripueira vivem do mar, do vento e da pesca.', 'Vamos aprender com os pescadores!'],
    ['os distritos do interior', 'Itapeim, Serra do Félix e Forquilha mostram outro jeito de viver em Beberibe. Falta pouco para encontrar o Troll.', 'Vamos reunir tudo o que aprendemos!']];
  ENTRADAS.forEach((e, i) => {
    if (!e) return;
    const g = fi(i + 1);
    const q = ['', 'cantadeli', 'raimundo', 'tico', 'duda', 'joaquim'][i], adulto = ['cantadeli', 'raimundo'].includes(q);
    /* a turma toda chega junta; o anfitrião do lugar (adulto que espera no cais, ou o amigo que conhece a região) conta a primeira parte */
    const turma = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim'].concat(adulto ? [q] : []), outro = ['', 'dandara', 'henrique', 'nina', 'tico', 'dandara'][i];
    CENAS['dist' + i] = [g(turma, q, 'Chegamos a ' + e[0] + '! ' + e[1]), g(turma, outro, e[2])];
  });
  [CENA_ANTES, CENA_APOS].forEach(o => Object.keys(o).forEach(k => { delete o[k]; }));
  CENA_APOS[NF - 1] = 'final';
  for (let i = 1; i < NI; i++) CENA_ANTES[INICIO[i]] = 'dist' + i;
  CENA_ANTES[3] = 'sheldon';
  Object.assign(CAPITULOS[0], { titulo: 'Morro Branco', nome: 'Morro Branco', intro: 'Seis amigos acham um mapa e descobrem que o lugar onde vivem tem histórias que podem sumir.', personagens: ['dandara', 'nina', 'joaquim', 'zefa'], desafios: 'Falésias, areia colorida, jangadas, labirinto e praia limpa', recompensa: 'Certificado de Guardião(ã) de Beberibe', encerramento: 'As histórias voltaram. Agora é cumprir as missões do Álbum.', gancho: 'Outras regiões de Beberibe esperam pelos guardiões.' });
  [['Centro de Beberibe', 'A turma descobre como a cidade funciona: praça, prefeitura, escolas, assistência e esporte.', 'Praça Matriz, Prefeitura, Educação, Assistência Social e Escola de Futebol BEC', 'Quem cuida da cidade também precisa ser escutado.', 'Os sítios de Beberibe guardam histórias antigas.'],
    ['Sítio Lucas', 'No sítio, a casa-grande, o engenho e a casa de farinha guardam a vida de quem trabalhou a terra.', 'Casa-grande, engenho, casa de farinha, capelinha e horta', 'A memória do campo foi escutada e protegida.', 'Mais adiante, a água doce brota na praia.'],
    ['Praia das Fontes e Uruaú', 'Bicas, lagoa, dunas e rio: a água e a areia precisam de cuidado.', 'Bicas, lagoa, dunas, foz do Choró e tapioca', 'As praias ficaram mais limpas e protegidas.', 'Os distritos do mar estão logo adiante.'],
    ['Litoral de Beberibe', 'Parajuru, Sucatinga e Paripueira vivem do mar, do vento e da pesca.', 'Igreja, mirante, barra, rancho e escola de kitesurf', 'Os pescadores contaram suas histórias e a turma aprendeu com eles.', 'O interior de Beberibe espera os guardiões.'],
    ['Interior de Beberibe', 'Itapeim, Serra do Félix e Forquilha mostram outro jeito de viver em Beberibe.', 'Cruzeiro, serra, escola rural, memorial e parque', 'Beberibe está a salvo. As histórias voltaram.', 'Agora é cumprir as missões do Álbum.']
  ].forEach((c, k) => {
    CAPITULOS[k + 1] = Object.assign(CAPITULOS[k + 1] || {}, { titulo: c[0], nome: c[0], intro: c[1], personagens: ['dandara', 'nina', 'tico', 'duda'], desafios: c[2], recompensa: 'Figurinhas do Álbum', encerramento: c[3], gancho: c[4], objetivo: 'conhecer, escutar e cuidar de ' + c[0] });
  });
  CREDITOS.splice(0, CREDITOS.length,
    { t: 'GUARDIÕES DE BEBERIBE', h: 'h2' }, { t: 'Missão Beberibe', h: 'h4' },
    { t: 'Idealização e projeto pedagógico', h: 'h4' }, 'Prof. Carlos André Tavares de Lima',
    { t: 'Uma mensagem', h: 'h4' }, 'Conhecer, escutar e cuidar.', 'Todo mundo pode ser guardião do seu lugar.',
    { t: 'Protótipo feito sobre o motor do Reino do Respeito · Edição Aventura.', h: 'h5' });

  /* ---------- álbum e missões ---------- */
  const FIGS = [['', 'As falésias'], ['', 'Areia na garrafa'], ['', 'A jangada'], ['', 'O labirinto'], ['', 'Praia limpa'], ['', 'A memória']];
  const QUIZ = [
    ['Por que Morro Branco é conhecido no Brasil inteiro?', ['Pelas falésias de areias coloridas', 'Pela neve no inverno', 'Pelos prédios altos'], 0],
    ['Como se chama o bordado tradicional feito por mulheres da região?', ['Crochê de ferro', 'Labirinto', 'Mosaico'], 1],
    ['O que move uma jangada tradicional?', ['Motor de avião', 'Trilhos', 'O vento na vela'], 2],
    ['O que um guardião faz nas falésias?', ['Raspa para levar areia para casa', 'Admira e ajuda a preservar', 'Escreve o nome na parede'], 1],
    ['O que a Secretaria de Educação organiza?', ['Só festas de rua', 'Escolas, professores, merenda e transporte escolar', 'Apenas obras de estrada'], 1],
    ['Para que serve a Assistência Social?', ['Apoiar famílias e garantir direitos', 'Vender ingressos', 'Fechar escolas'], 0],
    ['O que é mutirão?', ['Um tipo de peixe', 'Muita gente junta ajudando no mesmo trabalho', 'Uma festa de aniversário'], 1],
    ['Como a gente deve tratar as dunas?', ['Arrancar as plantas delas', 'Brincar onde é permitido e não destruir a vegetação', 'Deixar lixo por lá'], 1],
    ['Para onde pode ir o lixo jogado perto de um rio?', ['Para o rio e depois para o mar', 'Ele some sozinho', 'Vira areia'], 0],
    ['Em qual distrito fica a Igreja de Bom Jesus dos Navegantes?', ['Forquilha', 'Serra do Félix', 'Parajuru'], 2],
    ['Qual distrito era conhecido antes como Cruzeiro?', ['Itapeim', 'Paripueira', 'Sucatinga'], 0]
  ];
  S.missoes = S.missoes || {};
  const M = S.missoes, limpa = t => String(t || '').replace(/[&<>"']/g, '');
  const tudo = () => S.prog >= NF && M.conhecer && M.escutar && M.cuidar;
  /* ícones desenhados em SVG (sem emoji) */
  const SV = {
    lupa: '<svg viewBox="0 0 48 48" width="34" height="34"><circle cx="20" cy="20" r="12" fill="#dff3ff" stroke="#1d4f9c" stroke-width="4"/><path d="M29 29l12 12" stroke="#1d4f9c" stroke-width="6" stroke-linecap="round"/><path d="M14 18a7 7 0 0 1 6-6" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
    ouvir: '<svg viewBox="0 0 48 48" width="34" height="34"><path d="M8 10h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H26l-8 8v-8H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#fff3d6" stroke="#9a4a00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="16" cy="22" r="2.8" fill="#9a4a00"/><circle cx="24" cy="22" r="2.8" fill="#9a4a00"/><circle cx="32" cy="22" r="2.8" fill="#9a4a00"/></svg>',
    muda: '<svg viewBox="0 0 48 48" width="34" height="34"><path d="M24 44V24" stroke="#2c7a1f" stroke-width="4" stroke-linecap="round"/><path d="M24 26C10 28 6 18 7 9c10-1 18 3 17 17z" fill="#8be06a" stroke="#2c7a1f" stroke-width="3" stroke-linejoin="round"/><path d="M24 30c0-9 6-15 17-14 1 10-5 17-17 14z" fill="#5cc23f" stroke="#2c7a1f" stroke-width="3" stroke-linejoin="round"/><path d="M14 44h20" stroke="#6b3e0c" stroke-width="4" stroke-linecap="round"/></svg>',
    ok: '<svg viewBox="0 0 48 48" width="34" height="34"><circle cx="24" cy="24" r="20" fill="#43c85a" stroke="#1d7a2e" stroke-width="3.5"/><path d="M14 25l7 7 13-15" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 48 48" width="38" height="38"><rect x="9" y="21" width="30" height="22" rx="6" fill="#ffd34d" stroke="#8a5a00" stroke-width="3.5"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#8a5a00" stroke-width="4"/><circle cx="24" cy="32" r="3.5" fill="#8a5a00"/></svg>',
    livro: '<svg viewBox="0 0 48 48" width="46" height="46"><path d="M6 8h15a5 5 0 0 1 3 1 5 5 0 0 1 3-1h15v32H27a4 4 0 0 0-3 1.5A4 4 0 0 0 21 40H6z" fill="#fff6dc" stroke="#6b3e0c" stroke-width="3" stroke-linejoin="round"/><path d="M24 9v32" stroke="#6b3e0c" stroke-width="3"/><path d="M11 16h8M11 22h8M29 16h8M29 22h8" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/></svg>',
    estrela: '<svg viewBox="0 0 48 48" width="22" height="22"><path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="#ffd23f" stroke="#8a5a00" stroke-width="3" stroke-linejoin="round"/></svg>'
  };
  let aba = -1;
  const figUrl = (t, k) => {
    const g = INICIO[t] + k, f = FASES[g];
    if (t === 0 && !f.extra) return ['assets/img/figurinhas/' + (k === QTD[0] - 1 ? 6 : k + 1) + '.webp', 0];
    const cc = ILHAS[t].cons[k];
    if (cc && cc[3] !== 'ponte') { const u = RRConst.url(cc, IMG); if (u && /\.webp/.test(u)) return [u, 1]; }
    return ['assets/img/ilhas/ilha-' + (t + 1) + '.webp', 0];
  };
  function album() {
    if (aba < 0) aba = ilhaDe(Math.min(S.prog, NF - 1));
    const n = Math.min(S.prog, NF), t = aba;
    const nomeFig = (t, k) => t === 0 ? FIGS[k][1] : ILHAS[t].cons[k][0];
    const chips = ILHAS.map((I, i) => { const done = Math.max(0, Math.min(QTD[i], S.prog - INICIO[i])); return `<button class="gbChip${i === t ? ' on' : ''}" data-a="t${i}"><b>${i + 1}</b><small>${done}/${QTD[i]}</small></button>`; }).join('');
    const fig = Array.from({ length: QTD[t] }, (_, k) => {
      const g = INICIO[t] + k, on = S.prog > g, tilt = [-2.2, 1.6, -1.2][k % 3], [src, cons] = figUrl(t, k), nome = nomeFig(t, k);
      return `<div class="gbFig${on ? ' on' : ''}${cons ? ' c' : ''}" style="--t:${tilt}deg"><img src="${src}" alt="${on ? nome : 'Figurinha bloqueada'}"><i class="num">${g + 1}</i>${on ? '' : `<span class="lk">${SV.lock}<b>Fase ${g + 1}</b></span>`}<small>${on ? nome : 'Bloqueada'}</small></div>`;
    }).join('');
    const mis = (k, cor, ic, t, d) => `<button class="gbMis ${cor}${M[k] ? ' ok' : ''}" data-a="${k}"><span class="ic">${M[k] ? SV.ok : ic}</span><div><b>${t}</b><small>${M[k] ? 'Missão cumprida! Toque para rever' : d}</small></div></button>`;
    const feitas = ['conhecer', 'escutar', 'cuidar'].filter(k => M[k]).length;
    janela(`<div class="gbAlb"><div class="gbE"><div class="gbTopo"><b>${n} de ${NF} figurinhas</b><span class="gbBarra"><i style="width:${n / NF * 100}%"></i></span><small>${ILHAS[t].nome}</small></div>
      <div class="gbChips">${chips}</div><div class="gbFigs">${fig}</div></div><div class="gbD">
      <h4 class="gbSub">Missões do guardião · ${feitas}/3</h4>
      <div class="gbMissoes">${mis('conhecer', 'azul', SV.lupa, 'Conhecer', 'Acerte o quiz de Beberibe')}${mis('escutar', 'laranja', SV.ouvir, 'Escutar', 'Converse com uma pessoa mais velha')}${mis('cuidar', 'verde', SV.muda, 'Cuidar', 'Faça uma ação de cuidado')}</div>
      <button class="gbCert${tudo() ? ' pronto' : ''}" data-a="cert">${tudo() ? 'Ver meu certificado' : `Certificado · ${S.prog >= NF ? '' : `vença as ${NF} fases e `}cumpra as 3 missões`}</button></div></div>`,
      { rib: 'Meu Álbum', gb: true, acao: a => { if (/^t\d$/.test(a)) { aba = +a[1]; album(); } else if (a === 'conhecer') quiz(0); else if (a === 'escutar') escutar(); else if (a === 'cuidar') cuidar(); else if (a === 'cert') { if (tudo()) certificado(); else toast('Falta: ' + (S.prog < NF ? `vencer as ${NF} fases` : 'cumprir as 3 missões')); } } });
  }
  function quiz(n, aviso) {
    if (n >= QUIZ.length) { M.conhecer = 1; guardar(); album(); toast('Missão Conhecer cumprida!'); return; }
    const [p, ops, c] = QUIZ[n];
    janela(`<h3>Pergunta ${n + 1} de ${QUIZ.length}</h3>${aviso ? `<p style="color:#b3261e;font-weight:900">${aviso}</p>` : ''}<p>${p}</p><div class="gbOps">${ops.map((o, i) => `<button class="gbMis azul" data-a="${i}"><div><b>${o}</b></div></button>`).join('')}</div>`,
      { rib: 'Conhecer', gb: true, acao: a => { if (a === '0' || a === '1' || a === '2') { +a === c ? quiz(n + 1) : quiz(n, 'Quase! Tente outra resposta.'); } } });
  }
  function escutar() {
    janela(`<h3>Escutar</h3><p>Com um adulto por perto, converse com uma avó, um pescador, uma labirinteira ou um vizinho antigo. Pergunte:<br><b>Como era aqui quando você era criança?</b></p>
      <textarea id="gbTxt" rows="4" maxlength="600" placeholder="Escreva o que você aprendeu...">${limpa(M.escutaTxt)}</textarea><p style="font-size:12.5px">Não escreva nome completo, telefone ou endereço. O texto fica só neste aparelho.</p>
      <div class="botoes"><button class="btn" data-a="ok">Guardar a história</button></div>`,
      { rib: 'Escutar', gb: true, acao: a => { if (a !== 'ok') return; const t = $('gbTxt').value.trim(); if (t.length < 20) { toast('Conte um pouco mais do que você ouviu.'); return; } M.escutaTxt = t; M.escutar = 1; guardar(); album(); toast('Missão Escutar cumprida!'); } });
  }
  function cuidar() {
    janela(`<h3>Cuidar</h3><p>Escolha uma ação e faça com a turma ou a família, sempre com um adulto:</p><div class="gbOps">${['Recolher lixo da praia ou da praça', 'Plantar e regar uma muda', 'Fazer um cartaz sobre o nosso lugar', 'Visitar a Biblioteca Pública e ler sobre Beberibe'].map(o => `<button class="gbMis verde" data-a="c"><div><b>${o}</b></div></button>`).join('')}</div><p style="font-size:12.5px">Toque na ação só depois que ela for feita e o professor ou responsável confirmar.</p>`,
      { rib: 'Cuidar', gb: true, acao: a => { if (a === 'c') { M.cuidar = 1; guardar(); album(); toast('Missão Cuidar cumprida!'); } } });
  }
  certificado = function () {
    if (!tudo()) { album(); return; }
    janela(`<div class="cert"><p style="margin:0;font-weight:900;color:#8a5a00">Certificado</p><h3 class="t" style="font-size:27px">Guardião(ã) de Beberibe</h3>
      <input id="certNome" value="${limpa(S.cert)}" placeholder="Digite seu nome" aria-label="Seu nome" maxlength="40">
      <p>completou a <b>Missão Guardiões de Beberibe</b>, do Morro Branco aos distritos do interior: conheceu o seu lugar, escutou quem chegou antes e cuidou do que é de todos.</p>
      <p style="font-size:13px;color:#24365f">Guardiões de Beberibe · Prof. Carlos André Tavares de Lima</p></div>
      <div class="botoes"><button class="btn" data-a="ok">Guardar meu nome</button></div>`,
      { rib: 'Parabéns!', ribCor: 'verde', acao: a => { if (a === 'ok') { S.cert = $('certNome').value.trim(); guardar(); fecharJanela(); toast('Certificado guardado!'); } } });
    festaFogos(45);
  };
  /* janelas do álbum: largas, com rolagem em vez de encolher */
  const janela0 = janela;
  janela = function (html, o) { $('mCard').classList.toggle('gbCard', !!(o && o.gb)); return janela0(html, o); };
  const cabrr = caberJanela;
  caberJanela = function () { const c = $('mCard'); if (c.classList.contains('gbCard')) { c.style.zoom = ''; c.style.maxHeight = '92vh'; c.style.overflowY = 'auto'; return; } cabrr(); };
  const css = document.createElement('style');
  css.textContent = `#sAbertura{background:url("assets/img/interface/abertura.webp") center bottom/cover !important}@media (orientation:portrait){#sAbertura{justify-content:space-between !important}}@media (orientation:landscape){#sAbertura{background-position:center 58% !important}}#heroIlha{visibility:hidden}
  #gbAlbum{position:absolute;right:10px;top:132px;z-index:6;width:74px;padding:8px 2px 6px;border-radius:20px;border:3px solid #ffc629;background:linear-gradient(#e2663f,#b9381f);color:#fff;font-weight:900;font-size:13px;box-shadow:0 5px 0 #7a2e0e;cursor:pointer}
  #gbAlbum span{display:block;font-size:34px;line-height:1.1}
  #btPasse,#btRel,.secEsp{display:none !important}
  .gbCard{width:min(780px,96vw) !important}
  @media (min-width:820px){.gbCard{width:min(1040px,96vw) !important}.gbAlb{display:grid;grid-template-columns:1.15fr 1fr;gap:26px;align-items:start}.gbSub{margin-top:4px !important}.gbMis{min-height:64px}.gbCert{margin-top:16px}}
  .gbCard h3,.gbCard h4,.gbCard p{color:#fff3d0;text-shadow:0 2px 0 rgba(60,10,0,.5)}
  .gbCard h3{font-size:26px;margin:4px 0 10px}.gbCard p{font-size:18px;line-height:1.35}
  .gbTopo{text-align:center;margin:2px 0 14px;color:#fff3d0}.gbTopo b{font-size:20px;display:block;text-shadow:0 2px 0 rgba(60,10,0,.5)}
  .gbTopo small{display:block;margin-top:6px;font-size:14px;opacity:.9}
  .gbBarra{display:block;height:16px;margin:8px auto 0;max-width:420px;border-radius:99px;background:rgba(0,0,0,.35);border:2px solid #ffc629;overflow:hidden}
  .gbBarra i{display:block;height:100%;background:linear-gradient(#ffe27a,#ff9b2f);border-radius:99px;transition:width .5s}
  .gbFigs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 16px;padding:6px 8px 4px}
  .gbFig{position:relative;aspect-ratio:3/4;border-radius:16px;border:6px solid #fffaf0;background:#fffaf0;overflow:hidden;transform:rotate(var(--t));box-shadow:0 6px 0 #8a5a00,0 12px 18px rgba(0,0,0,.35);transition:transform .15s}
  .gbFig.on:hover{transform:rotate(0) scale(1.04)}
  .gbFig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
  .gbFig.on::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%);pointer-events:none}
  .gbFig:not(.on) img{filter:grayscale(1) blur(5px) brightness(.55)}
  .gbFig .lk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;font-size:17px;text-shadow:0 2px 0 #000}
  .gbFig small{position:absolute;left:0;right:0;bottom:0;padding:8px 4px 7px;text-align:center;font-weight:900;font-size:16px;color:#5a2a0a;background:linear-gradient(#fff3c9,#ffd467);border-top:3px solid #c98a12}
  .gbFig:not(.on) small{color:#fff;background:rgba(40,20,10,.8);border-top-color:#6b4b20}
  .gbFig .num{position:absolute;left:6px;top:6px;z-index:2;min-width:28px;height:28px;border-radius:50%;background:#e2663f;border:3px solid #fff;color:#fff;font:900 15px/22px inherit;font-style:normal;text-align:center;box-shadow:0 2px 0 #7a2e0e}
  .gbChips{display:flex;gap:6px;justify-content:center;margin:0 0 10px;flex-wrap:wrap}
  .gbChip{min-width:46px;padding:4px 8px;border-radius:14px;border:3px solid #ffc629;background:rgba(0,0,0,.3);color:#fff3d0;font:inherit;cursor:pointer;line-height:1.1}
  .gbChip b{display:block;font-size:18px}.gbChip small{font-size:11px}.gbChip.on{background:linear-gradient(#e2663f,#b9381f);box-shadow:0 3px 0 #7a2e0e}
  .gbFig.c img{object-fit:contain;padding:8px 6px 38px;background:linear-gradient(#bfe6ff,#ffe9b0)}
  .gbSub{margin:20px 0 8px;font-size:20px;text-align:center}
  .gbMissoes{display:flex;flex-direction:column;gap:12px}
  .gbMis{display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:12px 16px;min-height:72px;border-radius:20px;border:4px solid;color:#fff;font:inherit;cursor:pointer;transition:transform .1s}
  .gbMis:active{transform:translateY(3px)}
  .gbMis .ic{flex:none;width:54px;height:54px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
  .gbMis b{display:block;font-size:22px;text-shadow:0 2px 0 rgba(0,0,0,.35)}.gbMis small{display:block;font-size:15px;margin-top:2px;opacity:.97;text-shadow:0 1px 0 rgba(0,0,0,.3)}
  .gbMis.azul{background:linear-gradient(#6fb8ff,#2f86e8 55%,#1f5fbf);border-color:#164a96;box-shadow:0 6px 0 #164a96}
  .gbMis.laranja{background:linear-gradient(#ffc766,#ff9b2f 55%,#e8740c);border-color:#8a4200;box-shadow:0 6px 0 #8a4200}
  .gbMis.verde{background:linear-gradient(#8bf06a,#3fc22a 55%,#2fa51e);border-color:#1d7a12;box-shadow:0 6px 0 #1d7a12}
  .gbMis.ok{background:linear-gradient(#ffe27a,#f0b429 55%,#d98c0a);border-color:#8a5a00;box-shadow:0 6px 0 #8a5a00}
  .gbMis.ok b,.gbMis.ok small{color:#4a2a00;text-shadow:none}
  .gbOps{display:flex;flex-direction:column;gap:12px;margin:12px 0}
  .gbCert{display:block;width:100%;margin-top:20px;padding:16px 14px;border-radius:20px;border:4px solid #4a2a8a;background:linear-gradient(#b48cff,#7a4ad8 55%,#5b2fb8);box-shadow:0 6px 0 #3a1c78;color:#fff;font:900 20px/1.2 inherit;text-shadow:0 2px 0 rgba(0,0,0,.4);cursor:pointer}
  .gbCert.pronto{border-color:#8a5a00;background:linear-gradient(#ffe27a,#f0b429 55%,#d98c0a);box-shadow:0 6px 0 #8a5a00;color:#4a2a00;text-shadow:none;font-size:24px}
  .gbCert:active{transform:translateY(3px)}
  @media (max-width:560px){.gbFigs{gap:12px 10px}.gbFig{border-width:4px}.gbFig small{font-size:13px;padding:5px 2px}.gbMis b{font-size:19px}.gbMis small{font-size:13.5px}.gbMis .ic{width:46px;height:46px}.gbCard p{font-size:16px}}
  #gbTxt{box-sizing:border-box;width:100%;border-radius:14px;border:2px solid #e3c995;padding:10px;font:inherit;user-select:text;-webkit-user-select:text}`;
  document.head.appendChild(css);
  const bt = document.createElement('button'); bt.id = 'gbAlbum'; bt.innerHTML = '<span>'+SV.livro+'</span>Álbum';
  bt.onclick = () => { som('click'); album(); };
  document.getElementById('sReino').appendChild(bt);
  /* toque em qualquer lugar: encerra a leitura da fase e começa o jogo; na história, avança a cena */
  $('modal').addEventListener('click', e => {
    if (!$('mCard').classList.contains('preCard')) return;
    if (e.target.closest('[data-a="pre"],[data-a="fechar"],[data-a="jogar"]')) return;
    const j = $('mCard').querySelector('[data-a="jogar"]'); if (j) j.click();
  });
  $('modal').addEventListener('click', e => {
    const c = $('mCard').querySelector('[data-a="cont"]'); if (!c || e.target.closest('[data-a]')) return;
    c.click();
  });
  $('historia').addEventListener('click', e => {
    if (e.target.closest('#hBtn,#hPular')) return;
    const b = $('hBtn'); if (b) b.click();
  });
  window.GB = { album };
})();
