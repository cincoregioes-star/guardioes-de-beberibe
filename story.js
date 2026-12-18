/* =====================================================================
   REINO DO RESPEITO · HISTÓRIA
   Cenas, conversas, capítulos (um por ilha) e créditos. Para mudar um texto, edite aqui.
   ===================================================================== */
const CENAS = {
  inicio: [
    ['01-reino', 'Havia um reino que brilhava como ouro: o Reino do Respeito. O Rei Benício e a Rainha Aurora cuidavam de cada escola, de cada praça e de cada rede, para que todo mundo se sentisse seguro.'],
    ['02-nuvem', 'Mas o Vizir Cochicho, conselheiro do rei, tinha inveja de quem era querido. Ele sussurrou boatos, espalhou apelidos e invadiu o Mural Real, a rede mágica do reino. Uma nuvem de sombras cobriu as ilhas e as construções douradas viraram pó.'],
    ['03-coroa', 'O Rei chamou o Mestre Ravi, a coruja mais sábia do reino. Ele entregou a Coroa da Coragem a um aluno gentil da Escola Horizonte Azul, que um dia viu o colega Davi ser cercado no pátio e decidiu não ficar só olhando: Léo.'],
    ['04-amigos', '"Reconstruir o reino não é só juntar peças", disse o Mestre Ravi. "É juntar Respeito, Empatia, Amizade, Diálogo, Proteção e Paz." Com a Bia e o Davi ao lado, Léo parte para erguer cada construção dourada de volta.']
  ],
  rei_pedido: [
    { fundo: 'ilha-1', quem: ['rei', 'leo'], q: 'rei', texto: 'Léo, o reino precisa de você. Cada fase que você vencer faz uma construção dourada se erguer sozinha neste distrito.' },
    { fundo: 'ilha-1', quem: ['rei', 'leo'], q: 'leo', texto: 'E quando todas estiverem de pé?' },
    { fundo: 'ilha-1', quem: ['rainha', 'leo'], q: 'rainha', texto: 'A última fase de cada distrito ergue uma Ponte Dourada até o próximo, e um baú real se abre. Boa sorte, Guardião!' }
  ],
  vizir1: [
    { fundo: 'ilha-1', quem: ['vizir', 'leo'], q: 'vizir', texto: 'Hehe... um boatinho aqui, uma risadinha ali. Quem vai se importar com tantas Torres da Fofoca?' },
    { fundo: 'ilha-1', quem: ['lia', 'leo'], q: 'lia', texto: 'Esse é o Vizir Cochicho! Ele usou o Mural Real para espalhar fofoca. Derrube as torres, Léo!' }
  ],
  vizir2: [
    { fundo: 'ilha-1', quem: ['vizir', 'trolinho'], q: 'vizir', texto: 'Se ninguém quer me ouvir, vão ouvir meu Troll! Vá, Troll das Sombras: faça todo mundo apenas assistir.' },
    { fundo: 'ilha-1', quem: ['leo', 'davi'], q: 'davi', texto: 'Quem só assiste também escolhe um lado. Dessa vez a gente muda a história!' }
  ],
  rede: [['05-troll-na-rede', 'Derrotado na Arena dos Esportes, o Troll foge para dentro da internet. Agora ele quer se espalhar por grupos de mensagens, comentários e jogos online.']],
  virada: [
    ['06-leo-isolado', 'O Troll criou um perfil falso do próprio Léo, e um vídeo dele circula sem permissão. Léo se isola, falta às aulas e quase tira a coroa.'],
    ['07-avo', 'Dona Lúcia percebe a tristeza do neto e conversa com carinho. Léo descobre que pedir ajuda também é coragem.']
  ],
  protecao: [['08-rede', 'No Porto da Proteção, Léo une a rede: família, escola, Conselho Tutelar e canais de denúncia. Juntos, eles são mais fortes que o Troll.']],
  batalha: [['09-batalha', 'No Castelo do Respeito, o Vizir Cochicho solta o Grande Troll das Sombras, feito de todos os boatos que ele espalhou. Léo, Bia e Davi enfrentam a batalha final da Parte 1!']],
  final: [
    ['10-festival', 'A nuvem se desfaz e o Grande Troll vira pó. O Vizir Cochicho, sem seus boatos, aparece pequeno e assustado. O Rei Benício não o humilha: "Quem machuca precisa reparar o que fez", diz ele. O Vizir foge pelo mar, mas deixa para trás a chave do Mural Real.'],
    ['10-festival', 'No Festival da Paz, a Rainha Aurora acende as luzes douradas do reino. Léo tira a coroa e a passa para a turma: "Todo mundo pode ser guardião do respeito." Mas o mar ainda guarda sombras. A aventura continua.']
  ]
};
const PERS_SVG = ['rei', 'rainha', 'lia', 'ravi', 'vizir'];   // elenco do Reino desenhado em SVG (construcoes.js)
const persSrc = q => PERS_SVG.includes(q) ? IMG('personagens/' + q) : IMG('personagens/' + PERS[q]);
const PERS = { leo: 'leo-corpo', bia: 'bia', davi: 'davi', ana: 'professora-ana', lucia: 'dona-lucia', tito: 'tito', trolinho: 'trolinho', troll: 'troll-corpo' };
const NOME_PERS = { rei: 'Rei Benício', rainha: 'Rainha Aurora', lia: 'Princesa Lia', ravi: 'Mestre Ravi', vizir: 'Vizir Cochicho', leo: 'Léo', bia: 'Bia', davi: 'Davi', ana: 'Professora Ana', lucia: 'Dona Lúcia', tito: 'Tito', trolinho: 'Trolinho', troll: 'Troll das Sombras' };
const fala = (fundo, quem, q, texto) => ({ fundo, quem, q, texto });
Object.assign(CENAS, {
  meio1: [fala('ilha-1', ['ana', 'leo'], 'ana', 'Uma briga isolada pode ser um conflito. Quando os ataques se repetem e a pessoa não consegue se defender, é bullying.'),
          fala('ilha-1', ['ana', 'leo'], 'leo', 'Então quem só assiste também ajuda a coisa continuar... Eu não quero mais ficar parado.')],
  ilha2: [fala('ilha-2', ['leo', 'davi'], 'davi', 'Obrigado por não ficar só olhando, Léo. Agora eu também quero ajudar!'),
          fala('ilha-2', ['leo', 'davi'], 'leo', 'O rastro do Troll vai para a Vila das Diferenças. Lá, apelidos e exclusão viraram rotina. Vamos juntos!')],
  meio2: [fala('ilha-2', ['bia', 'leo'], 'bia', 'Ninguém escolhe o sotaque, a cor da pele ou o corpo que tem. Diferença não é defeito!'),
          fala('ilha-2', ['bia', 'leo'], 'leo', 'E piada que humilha não tem graça nenhuma. Se só um lado ri, não é brincadeira.')],
  ilha3: [fala('ilha-3', ['davi', 'leo'], 'davi', 'Na Arena dos Esportes, o Troll humilha quem "não joga bem". Lá eu conheço bem o jogo.'),
          fala('ilha-3', ['davi', 'leo'], 'leo', 'Então vamos mostrar o que é espírito esportivo: todo mundo joga, todo mundo respeita.')],
  meio3: [fala('ilha-3', ['bia', 'davi'], 'bia', 'Menina joga, sim! No time, todo mundo tem lugar.'),
          fala('ilha-3', ['bia', 'davi'], 'davi', 'E ganhar humilhando o outro não é vitória. Rival não é inimigo.')],
  meio4: [fala('ilha-4', ['bia', 'trolinho', 'leo'], 'bia', 'Antes de compartilhar, pense: é verdade? É gentil? É necessário?'),
          fala('ilha-4', ['bia', 'trolinho', 'leo'], 'leo', 'Se não for, o ataque para em mim. Não curto, não comento e não passo adiante.')],
  ilha5: [fala('ilha-5', ['bia', 'davi'], 'bia', 'Na Torre dos Games, o Troll cria perfis falsos e espalha vídeos sem permissão.'),
          fala('ilha-5', ['bia', 'davi'], 'davi', 'Já sei: não compartilhar, guardar as provas, bloquear e avisar um adulto.')],
  meio5: [fala('ilha-5', ['leo', 'bia'], 'leo', 'Pegaram a senha do Nico e postaram ofensas no nome dele. Senha não se empresta, nem para o melhor amigo.'),
          fala('ilha-5', ['leo', 'bia'], 'bia', 'E se acontecer, troque a senha na hora e conte para um adulto. A culpa nunca é de quem foi atacado.')],
  meio7: [fala('ilha-7', ['lucia', 'ana'], 'lucia', 'Quando a família e a escola conversam, a criança fica protegida dos dois lados.'),
          fala('ilha-7', ['lucia', 'ana'], 'ana', 'Juntas, a gente faz um plano, acompanha de perto e não deixa ninguém sozinho.')],
  ilha8: [fala('ilha-8', ['bia', 'leo', 'davi'], 'leo', 'Chegamos ao Castelo do Respeito. O Grande Troll está lá dentro.'),
          fala('ilha-8', ['bia', 'leo', 'davi'], 'bia', 'Ele está mais forte, mas agora a gente é uma turma inteira!')],
  meio8: [fala('ilha-8', ['davi', 'trolinho', 'leo'], 'davi', 'Os trolinhos estão fugindo para espalhar a última fofoca!'),
          fala('ilha-8', ['davi', 'trolinho', 'leo'], 'leo', 'Fofoca que chega até mim para em mim. Vamos atrás deles!')]
});
/* conversas que aparecem antes da primeira vez em uma fase */
const CENA_ANTES = { [INICIO[1]]: 'ilha2', [INICIO[2]]: 'ilha3', [INICIO[4]]: 'ilha5', [INICIO[7]]: 'ilha8' };
CENAS.tudo = [].concat(CENAS.inicio, CENAS.meio1, CENAS.ilha2, CENAS.meio2, CENAS.ilha3, CENAS.meio3, CENAS.rede, CENAS.meio4, CENAS.ilha5, CENAS.meio5, CENAS.virada, CENAS.protecao, CENAS.meio7, CENAS.ilha8, CENAS.meio8, CENAS.batalha, CENAS.final);
/* cena que aparece depois de vencer pela primeira vez a fase de índice L */
const CENA_APOS = { 2: 'meio1', [INICIO[1] + 3]: 'meio2', [INICIO[2] + 3]: 'meio3', [INICIO[3] - 1]: 'rede', [INICIO[3] + 3]: 'meio4', [INICIO[4] + 3]: 'meio5', [INICIO[5] - 1]: 'virada', [INICIO[6] - 1]: 'protecao', [INICIO[6] + 3]: 'meio7', [INICIO[7] + 3]: 'meio8', [49]: 'final', [FINAL2]: 'final2' };

let hLista = [], hPos = 0, hDepois = null;
function historia(nome, depois) {
  hLista = CENAS[nome]; hPos = 0; hDepois = depois || null; S.cenas[nome] = 1; guardar();
  $('historia').classList.add('on'); tocarMusica(nome === 'final' || nome === 'final2' ? 'encerramento' : nome === 'batalha' || nome === 'batalha2' ? 'chefeFinal' : 'menu'); mostrarCena();
}
function mostrarCena() {
  const c = hLista[hPos];
  if (Array.isArray(c)) {
    $('hQuadro').innerHTML = `<img src="${IMG('cenas/' + c[0])}" alt=""${c[2] ? ` style="filter:${c[2]}"` : ''}>`;
    $('hTexto').textContent = c[1];
  } else {
    const n = c.quem.length, xs = n === 1 ? [50] : n === 2 ? [15, 85] : n === 3 ? [13, 50, 87] : Array.from({ length: n }, (_, k) => 9 + k * 82 / (n - 1)), mt = n > 3;
    $('hQuadro').innerHTML = `<img src="${IMG('cenarios/' + c.fundo)}" alt="" style="object-fit:cover;filter:blur(14px) brightness(.7);transform:scale(1.1);animation:none">` + `<div class="cenaConv"><img src="${IMG('cenarios/' + c.fundo)}" alt="" style="object-position:center 5%;object-fit:cover">` +
      c.quem.map((q, i) => `<img class="pers ${q === c.q ? 'fala' : ''} ${xs[i] > 50 ? 'vira' : ''}" src="${persSrc(q)}" alt="${NOME_PERS[q]}" style="left:${xs[i]}%;${mt ? `height:${n > 5 ? 33 : 38}%!important;bottom:${i % 2 ? 2 : -4}%!important;` : ''}${q === 'trolinho' ? 'height:34%;bottom:46%' : ''}">`).join('') + '</div>';
    $('hTexto').innerHTML = `<span class="quemFala">${NOME_PERS[c.q]}</span>${c.texto}`;
  }
  $('hPontos').innerHTML = hLista.length > 1 ? hLista.map((_, k) => `<i class="${k === hPos ? 'on' : ''}"></i>`).join('') : '';
  $('hBtn').textContent = hPos < hLista.length - 1 ? 'Continuar' : 'Vamos lá!';
  $('hPular').style.display = hLista.length > 1 ? '' : 'none';
}
function fimHistoria() { $('historia').classList.remove('on'); if (telaAtual !== 'sJogo') tocarMusica('exploracao'); const d = hDepois; hDepois = null; if (d) d(); }
$('hBtn').onclick = () => { som('click'); if (++hPos < hLista.length) mostrarCena(); else fimHistoria(); };
$('hPular').onclick = () => { som('click'); fimHistoria(); };

/* ================= CAPÍTULOS ================= */
/* Cada ilha é um capítulo: introdução, objetivo, personagens, desafios, recompensa, encerramento e gancho para o próximo. */
const CAPITULOS = [
  { titulo: 'O primeiro dia', objetivo: 'entender o que é bullying e devolver a cor ao pátio',
    intro: 'No primeiro dia de aula, a nuvem do Troll das Sombras cobre a Escola Horizonte Azul. Léo vê o Davi sendo cercado e, como todo mundo, só assiste.',
    personagens: ['leo', 'davi', 'ana'], desafios: 'Caixas, gelo e as primeiras Torres da Fofoca', recompensa: 'Coroa da Coragem e a Ponte para a Vila das Diferenças',
    segredo: 'Atrás do Mural do Respeito existe uma passagem escondida.',
    encerramento: 'O Troll das Sombras é derrotado no pátio, mas escapa deixando um rastro de sombra.', gancho: 'O rastro aponta para a Vila das Diferenças, onde apelidos e exclusão viraram rotina.' },
  { titulo: 'Diferença não é defeito', objetivo: 'enfrentar o preconceito e a exclusão no bairro',
    intro: 'Na Vila das Diferenças, apelidos e piadas se espalham de celular em celular. Quem é diferente fica de fora da festa, do ônibus e da roda.',
    personagens: ['leo', 'davi', 'bia'], desafios: 'Celulares que se multiplicam, correntes e gelo', recompensa: 'Centro Comunitário reconstruído',
    segredo: 'Na Biblioteca Escondida, uma carta antiga guarda histórias de quem já foi excluído.',
    encerramento: 'Sem plateia, o Troll perde força e foge pela ponte.', gancho: 'Ele corre para a Arena dos Esportes, onde humilhar vira "brincadeira".' },
  { titulo: 'Jogo limpo', objetivo: 'mostrar que esporte é para todo mundo',
    intro: 'Na Arena dos Esportes, o Troll transforma a torcida em uma guerra de xingamentos e deixa sempre os mesmos jogadores para trás.',
    personagens: ['leo', 'davi', 'bia'], desafios: 'Torres da Fofoca, castelo de xingamentos e vestiário trancado', recompensa: 'Arquibancada acolhedora',
    segredo: 'Um Tesouro das Joias foi esquecido embaixo da arquibancada.',
    encerramento: 'O espírito esportivo vence: ganhar humilhando não é vitória.', gancho: 'Derrotado, o Troll mergulha na internet para se espalhar por grupos e comentários.' },
  { titulo: 'Rede de gentileza', objetivo: 'enfrentar o cyberbullying nas redes e nos grupos',
    intro: 'Na Cidade Digital, mensagens cruéis chegam até de madrugada. Um grupo da turma foi criado só para falar mal de um colega.',
    personagens: ['leo', 'bia', 'trolinho'], desafios: 'Celulares virais, comentários de ódio e boatos', recompensa: 'Central de Ajuda e Praça Wi-Fi',
    segredo: 'A Maré de Fofocas só termina quando alguém decide quebrar a corrente.',
    encerramento: 'Léo aprende: não curtir, não comentar e não passar adiante.', gancho: 'Um perfil falso com o rosto do Léo aparece na Torre dos Games.' },
  { titulo: 'Quem sou eu na tela?', objetivo: 'proteger identidade, senha e imagem',
    intro: 'Na Torre dos Games, o Troll cria perfis falsos, rouba senhas e espalha vídeos sem permissão.',
    personagens: ['leo', 'bia', 'davi'], desafios: 'Perfis falsos, senhas roubadas e vídeos sem autorização', recompensa: 'Torre da Privacidade',
    segredo: 'No Festival das Cores, a internet também pode ser lugar de festa sem machucar ninguém.',
    encerramento: 'Guardar provas, bloquear e avisar um adulto: a culpa nunca é de quem foi atacado.', gancho: 'Mas o ataque ao Léo deixa marcas e ele começa a se isolar.' },
  { titulo: 'O silêncio que pede ajuda', objetivo: 'reconhecer sinais de alerta e pedir ajuda',
    intro: 'No Vale da Empatia, Léo não sai do quarto, inventa dores para faltar às aulas e para de responder aos amigos.',
    personagens: ['leo', 'lucia', 'ana'], desafios: 'Correntes do isolamento e gelo do medo', recompensa: 'Sala de Escuta e Ponte da Amizade',
    segredo: 'O Jardim dos Segredos guarda mensagens que só aparecem para quem escuta com cuidado.',
    encerramento: 'Com a ajuda de Dona Lúcia e da Professora Ana, Léo descobre que pedir ajuda é coragem.', gancho: 'Agora é preciso unir família, escola e proteção no Porto.' },
  { titulo: 'Ninguém fica sozinho', objetivo: 'conhecer a rede de proteção e agir junto',
    intro: 'No Porto da Proteção, Bia ensina a guardar provas, bloquear e denunciar. A família, a escola e o Conselho Tutelar fazem um plano.',
    personagens: ['bia', 'lucia', 'ana'], desafios: 'Correntes, celulares e a lei: bullying é crime desde 2024', recompensa: 'Farol da Proteção e Casa da Família',
    segredo: 'O farol acende um sinal que só os amigos de verdade enxergam.',
    encerramento: 'A rede unida deixa o Troll sem forças no porto.', gancho: 'O caminho está livre até o Castelo do Respeito.' },
  { titulo: 'O castelo do respeito', objetivo: 'construir cultura de paz e vencer a batalha final',
    intro: 'No Castelo do Respeito, a turma inteira se junta: círculo de diálogo, combinados de convivência e a campanha dos estudantes.',
    personagens: ['leo', 'bia', 'davi', 'tito'], desafios: 'Trolinhos em fuga, o portão do castelo e o Grande Troll das Sombras', recompensa: 'Festival da Paz e Certificado de Guardião(ã) do Respeito',
    segredo: 'Depois da vitória, novos portais se abrem: o Troll Relâmpago e o Troll Espelho querem uma revanche.',
    encerramento: 'A nuvem se desfaz. O Tito pede desculpas e todos reparam o dano juntos.', gancho: 'Todo mundo pode ser guardião do respeito. A aventura continua nas fases especiais.' }
];

/* ================= CRÉDITOS ================= */
const CREDITOS = [
  { t: 'REINO DO RESPEITO', h: 'h2' }, { t: 'Edição Aventura', h: 'h4' },
  { t: 'Idealização e projeto pedagógico', h: 'h4' }, 'Prof. Carlos André Tavares de Lima',
  { t: 'Personagens e cenários', h: 'h4' }, 'Léo, Bia, Davi, Tito, Professora Ana, Dona Lúcia, Rei Benício, Rainha Aurora, Princesa Lia, Mestre Ravi, Vizir Cochicho e o Troll das Sombras',
  { t: 'Músicas e efeitos', h: 'h4' }, 'Pixabay (Licença de Conteúdo) e sons de transição gerados para este projeto',
  { t: 'Vozes', h: 'h4' }, 'Português do Brasil',
  { t: 'Uma mensagem', h: 'h4' }, 'Na escola e na internet, o respeito vence.', 'Todo mundo pode ser guardião do respeito.',
  { t: 'A Escola Municipal Horizonte Azul é fictícia.', h: 'h5' }
];

/* ===== PARTE 2: o arquipélago vizinho (fases 51–200) ===== */
CAPITULOS.push(...(RRFases.CAP_EXTRA || []));
Object.assign(CENAS, {
  parte2: [
    fala('ilha-8', ['ana', 'leo'], 'ana', 'Léo, o Grande Troll caiu, mas sombras pequenas escaparam pelo mar. Elas chegaram às ilhas vizinhas.'),
    fala('ilha-8', ['ana', 'leo'], 'leo', 'Então a história não acabou. Se o respeito foi preciso aqui, também vai ser lá.'),
    fala('ilha-1', ['bia', 'davi', 'leo'], 'bia', 'Dessa vez vamos aprender mais: ouvir, pedir ajuda, checar notícias, proteger dados e reparar erros.'),
    fala('ilha-1', ['bia', 'davi', 'leo'], 'davi', 'E vamos conhecer gente nova: Nina, Kauã, Malu e a Capitã Rosa. Vamos zarpar!')
  ],
  p2_coragem: [
    fala('ilha-3', ['leo', 'davi'], 'davi', 'Aqui no Monte da Coragem, a Capitã Rosa protege quem pede ajuda.'),
    fala('ilha-3', ['leo', 'davi'], 'leo', 'Eu quase não contei do vídeo falso. Hoje eu sei: contar é proteção, não "dedurar".')
  ],
  p2_cores: [
    fala('ilha-2', ['bia', 'leo'], 'bia', 'Kauã, o contador de histórias, tem um mural com todas as cores da pele e das culturas.'),
    fala('ilha-2', ['bia', 'leo'], 'leo', 'O Troll-Mor pintou tudo de cinza, mas cada cor tem um lugar. Vamos devolver!')
  ],
  p2_nina: [
    fala('ilha-4', ['bia', 'ana'], 'ana', 'Nina joga basquete em cadeira de rodas e quer entrar na quadra. A rampa é o primeiro passo.'),
    fala('ilha-4', ['bia', 'ana'], 'bia', 'Inclusão não é favor: é direito. Vamos construir juntas!')
  ],
  p2_malu: [
    fala('ilha-5', ['bia', 'tito'], 'bia', 'Malu é jornalista mirim e descobriu que o Troll-Mor está espalhando notícias falsas.'),
    fala('ilha-5', ['bia', 'tito'], 'tito', 'Eu já fui vítima de boato. Dessa vez, vamos checar tudo antes de repassar.')
  ],
  p2_tito: [
    fala('ilha-1', ['tito', 'leo', 'lucia'], 'tito', 'Eu errei e também fui machucado. Hoje eu sei: pedir desculpas e reparar o erro é o caminho.'),
    fala('ilha-1', ['tito', 'leo', 'lucia'], 'lucia', 'Quem erra pode recomeçar, desde que repare o dano. É assim que a gente cuida do reino.')
  ],
  batalha2: [
    fala('ilha-8', ['leo', 'bia', 'davi'], 'leo', 'Todas as sombras viraram uma só: o Troll Supremo. Ele reuniu cada ofensa, cada boato e cada medo.'),
    fala('ilha-8', ['leo', 'bia', 'davi'], 'bia', 'E a gente reuniu tudo o que aprendeu. Juntos, ninguém fica sozinho!')
  ],
  final2: [
    fala('ilha-8', ['leo', 'tito', 'ana'], 'tito', 'Quando a sombra se desfez, ela falou baixinho: "ninguém me ouviu". Era mais uma criança que nunca recebeu ajuda.'),
    fala('ilha-8', ['leo', 'tito', 'ana'], 'ana', 'A gente não vence o bullying vencendo pessoas. A gente vence com acolhimento, regras claras e reparação.'),
    fala('ilha-8', ['leo', 'tito', 'ana'], 'leo', 'O reino agora é de todos. Cada dia, cada um de nós é guardião do respeito.')
  ]
});
Object.assign(CENA_ANTES, { [INICIO[8]]: 'parte2', [INICIO[11]]: 'p2_coragem', [INICIO[13]]: 'p2_cores', [INICIO[14]]: 'p2_nina', [INICIO[16]]: 'p2_malu', [INICIO[18]]: 'p2_tito' });
CENAS.tudo = CENAS.tudo.concat(CENAS.parte2, CENAS.p2_coragem, CENAS.p2_cores, CENAS.p2_nina, CENAS.p2_malu, CENAS.p2_tito, CENAS.batalha2, CENAS.final2);



/* ===== REINO DOURADO: roteiro ao estilo de reconstrução do reino (elenco original) ===== */
Object.assign(CENAS, {
  parte2: [
    fala('ilha-8', ['rei', 'leo'], 'rei', 'Léo, o Grande Troll caiu, mas o Vizir Cochicho fugiu pelo mar. Ele quer espalhar sombras pelos distritos vizinhos.'),
    fala('ilha-8', ['ravi', 'leo'], 'ravi', 'Cada distrito ensina uma lição: ouvir, pedir ajuda, checar notícias, proteger dados, reparar erros. Aprenda e erga tudo de novo em ouro!'),
    fala('ilha-1', ['lia', 'bia', 'leo'], 'lia', 'Eu transmito tudo pelo Mural Real. Vocês vão conhecer a Nina, o Kauã, a Malu e a Capitã Rosa!'),
    fala('ilha-1', ['lia', 'bia', 'leo'], 'bia', 'Então vamos zarpar! Ninguém fica sozinho neste reino.')
  ],
  final2: [
    fala('ilha-8', ['vizir', 'rei', 'leo'], 'vizir', 'Eu... só queria que alguém me ouvisse. Ninguém me escutou quando eu era pequeno, e eu transformei a minha dor em maldade.'),
    fala('ilha-8', ['rei', 'vizir', 'leo'], 'rei', 'Isso explica, mas não desculpa. Você vai reparar cada dano ao lado da turma. É assim que a gente vence o bullying.'),
    fala('ilha-8', ['rainha', 'lia', 'ana'], 'rainha', 'O Mural Real volta a ser um lugar de gentileza. E esta é a promessa do reino: ninguém fica sozinho.'),
    fala('ilha-8', ['leo', 'tito', 'ana'], 'leo', 'O reino agora é de todos. Cada dia, cada um de nós é guardião do respeito.')
  ]
});
/* o Mestre Ravi apresenta cada reforço quando ele aparece pela primeira vez */
const RAVI = [
  [2, 'ravi_foguete', 'Foguete', 'Junte 4 peças em linha e nasce um Foguete: ele limpa uma linha ou coluna inteira. Você também pode começar a fase com um!'],
  [7, 'ravi_martelo', 'Martelo', 'O Martelo quebra uma peça ou obstáculo, sem gastar jogada. Ótimo para o último caixote teimoso.'],
  [9, 'ravi_dinamite', 'Bomba e Dinamite', 'Junte 5 peças em L ou T e nasce a Bomba, que explode uma área grande. A Dinamite (que você leva para a fase) explode em volta e, junto com um Foguete, abre 3 linhas de uma vez.'],
  [13, 'ravi_ariete', 'Aríete', 'O Aríete limpa uma linha inteira, sem gastar jogada.'],
  [15, 'ravi_bola', 'Bola da Amizade', 'Junte 5 peças em linha e nasce a Bola da Amizade: ela some com todas as peças de uma cor.'],
  [19, 'ravi_broca', 'Broca', 'A Broca limpa uma coluna inteira, sem gastar jogada.'],
  [27, 'ravi_varinha', 'Varinha Mágica', 'A Varinha Mágica cria 3 peças especiais no tabuleiro. Guarde para as fases difíceis!'],
  [35, 'ravi_aviao', 'Avião de Papel', 'O Avião de Papel solta 3 bombas, de preferência nos obstáculos. É o meu reforço favorito.']
];
RAVI.forEach(([L, id, nome, txt]) => {
  CENAS[id] = [fala('ilha-' + (ARTE(ilhaDe(L)) + 1), ['ravi', 'leo'], 'ravi', `Léo, tenho um presente do reino: o ${nome}! ${txt}`),
               fala('ilha-' + (ARTE(ilhaDe(L)) + 1), ['ravi', 'leo'], 'leo', `Obrigado, Mestre Ravi! ${nome} liberado nas próximas fases.`)];
  CENA_ANTES[L] = id;
});
Object.assign(CENA_ANTES, { 0: 'rei_pedido', 3: 'vizir1', 5: 'vizir2' });
/* cada distrito começa com um pedido da realeza; se já havia uma conversa do distrito, ela vem logo depois */
const REAIS = ['rainha', 'rei', 'lia', 'ravi'];
for (let i = 1; i < NI; i++) {
  if (!CAPITULOS[i]) continue;
  const cap = CAPITULOS[i], L0 = INICIO[i], quem = REAIS[i % 4], antiga = CENA_ANTES[L0] ? CENAS[CENA_ANTES[L0]] : [], fundo = 'ilha-' + (ARTE(i) + 1);
  const pedido = { rainha: 'Léo, o distrito', rei: 'Guardião, o distrito', lia: 'Léo, trago notícias: o distrito', ravi: 'Léo, as sombras chegaram ao distrito' }[quem];
  CENAS['dist' + i] = [fala(fundo, [quem, 'leo'], quem, `${pedido} ${ILHAS[i].nome} precisa de você. ${cap.intro}`),
                       fala(fundo, [quem, 'leo'], 'leo', `Vamos erguer as construções douradas daqui. Nossa missão: ${cap.objetivo}.`)].concat(antiga);
  CENA_ANTES[L0] = 'dist' + i;
}

/* ===== Alerta do Troll na rede: a tela do celular com o Troll e as mensagens, a cada 5 fases (5, 10, 15... 195) ===== */
const ALERTAS = [
  'O Troll entrou no grupo da turma e começou a mandar risadinhas sobre um colega. Quem não ri também faz diferença: saia da brincadeira e avise um adulto.',
  'Chegou um print com uma conversa privada. Compartilhar a intimidade dos outros machuca. Não passe adiante e apoie quem foi exposto.',
  'O Troll criou um apelido e ele já está em todos os comentários. Apelido que humilha não é brincadeira. Responda com respeito ou simplesmente não entre na onda.',
  'Alguém foi removido do grupo de propósito. Excluir para magoar também é cyberbullying. Convide a pessoa de volta e converse.',
  'Mensagens de madrugada, cheias de ofensas. Você não precisa responder: guarde as provas, bloqueie e conte para quem você confia.',
  'O Troll postou uma foto de um colega sem permissão, com legenda maldosa. Não curta, não comente, denuncie e avise a escola.',
  'Um perfil falso está imitando alguém da turma. Avise a pessoa, não interaja com o perfil e denuncie na plataforma.',
  'No jogo online, o Troll xinga quem erra. Errar faz parte. Silencie o chat, denuncie e chame um amigo para jogar em paz.',
  'Alguém pediu a sua senha "só para ajudar". Senha é segredo, nem para o melhor amigo. Troque se já contou e fale com um adulto.',
  'Um meme humilhando um colega viralizou. Cada compartilhamento aumenta a dor. Seja a pessoa que interrompe a corrente.',
  'O Troll adora quem reage com raiva. Quando você não alimenta a provocação, ele perde força. Respire, bloqueie e peça apoio.',
  'Um colega está triste depois de várias mensagens cruéis. Mande uma mensagem gentil: "Estou com você. Quer conversar?"',
  'Uma enquete maldosa perguntou "quem é o mais estranho da turma". Não vote, não compartilhe e denuncie. Enquete assim é bullying.',
  'O Troll marcou alguém em uma foto para ridicularizar. Você pode remover a marcação e pedir que apaguem a publicação.',
  'Chegou um vídeo gravado escondido no vestiário. Filmar e espalhar sem permissão é grave. Não encaminhe e conte a um adulto.',
  'Uma conversa começou como piada e virou ataque. Se só um lado ri, não é brincadeira. Peça para parar.',
  'O Troll escreveu em letras gigantes para chamar atenção. Gritar nas redes não deixa ninguém mais certo. Escute antes de responder.',
  'Um grupo de "fofocas da escola" foi criado. Fofoca vira cyberbullying quando machuca. Saia do grupo e avise a coordenação.',
  'Alguém foi ameaçado por mensagem. Ameaça não é piada. Faça prints com data, mostre a um adulto e procure ajuda.',
  'Você viu uma mensagem cruel sobre um colega e ficou em dúvida. Quem presencia também pode agir: apoie a vítima e denuncie.',
  'O Troll espalhou um boato falso. Antes de repassar, pergunte: é verdade? É gentil? É necessário?',
  'Um desafio perigoso está circulando nas redes. Coragem de verdade é dizer não e avisar um adulto.',
  'Mandaram uma foto íntima de alguém. Não abra de novo, não encaminhe e conte a um adulto: espalhar é crime e a culpa nunca é de quem foi exposto.',
  'O Troll comentou "você é horrível" em uma publicação. Comentário cruel não é opinião. Denuncie, bloqueie e cuide de você.',
  'Um colega com sotaque diferente virou piada em áudios. Zombar de como alguém fala é preconceito. Mande um áudio de apoio.',
  'Alguém postou um boato sobre a família de um colega. Famílias são diferentes e todas merecem respeito.',
  'O Troll se escondeu atrás de um perfil anônimo. Anônimo também deixa rastros: denuncie e mostre as provas a quem pode investigar.',
  'Um vídeo ao vivo foi usado para humilhar alguém. Se você assistiu, saia e denuncie. Plateia também escolhe um lado.',
  'Chegou uma corrente dizendo "mande para 10 pessoas ou algo ruim acontece". Isso é manipulação. Corte a corrente.',
  'O Troll copiou uma mensagem sua para deixar você mal. Guarde os prints originais e converse com um adulto de confiança.',
  'Ficou fora do grupo e se sentiu sozinho? Isso dói, e não é culpa sua. Converse com alguém e procure outros amigos.',
  'O Troll criou um grupo só para falar mal de uma professora. Respeito vale para todos, dentro e fora da sala de aula.',
  'Um colega tirou um print do seu erro e mandou para todo mundo. Errar é humano. Peça para apagarem e mostre que o erro não define ninguém.',
  'Alguém foi excluído de uma brincadeira online porque "joga mal". Todo mundo começa aprendendo. Convide, ensine e jogue junto.',
  'O Troll usou a foto de alguém para criar um adesivo ofensivo. Não use, não envie e peça que o apaguem.',
  'Uma criança contou que sofre ofensas nas redes. Escute sem julgar, acolha e ajude a procurar um adulto. Ninguém precisa enfrentar isso sozinho.',
  'O Troll quer que a rede vire um lugar frio. Cada mensagem gentil que você manda é um escudo contra ele.',
  'Você pode denunciar ofensas na própria plataforma e procurar a escola, a família e o Conselho Tutelar. Pedir ajuda é força, e a rede de proteção existe para você.'
];
const MATIZES_ALERTA = ['', 'hue-rotate(40deg)', 'hue-rotate(-40deg)', 'hue-rotate(90deg)', 'hue-rotate(160deg) saturate(1.1)', 'hue-rotate(-90deg)'];
ALERTAS.forEach((t, k) => { CENAS['alerta' + ((k + 1) * 5 - 1)] = [['05-troll-na-rede', 'Alerta do Troll na rede: ' + t, MATIZES_ALERTA[k % MATIZES_ALERTA.length] || null]]; });
CENAS.tudo = [].concat(CENAS.inicio, CENAS.rei_pedido, CENAS.vizir1, CENAS.vizir2, ...RAVI.map(r => CENAS[r[1]]), CENAS.meio1, ...Array.from({ length: NI - 1 }, (_, k) => CENAS['dist' + (k + 1)]), CENAS.rede, CENAS.virada, CENAS.protecao, CENAS.batalha, CENAS.final, CENAS.parte2, CENAS.batalha2, CENAS.final2);
