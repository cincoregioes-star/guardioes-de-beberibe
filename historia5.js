/* Guardiões de Beberibe · conversas curtas a cada 5 fases (fase 5, 10, 15, 20...). Entram os seis amigos em rodízio e, de vez em quando, o Sheldon.
   Para as ilhas novas, acrescente 3 pares de falas em TEXTOS (um par por conversa). Se faltar, entra uma fala geral. */
(function () {
  const FR = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim'];
  const TEXTOS = [
    [['As falésias têm camadas de cores que levaram milhões de anos para se formar.', 'Então a gente não raspa nem leva areia para casa. Só admira e cuida.'],
     ['Cada ponto do labirinto é uma história que passa de mãe para filha.', 'Se a gente não escutar essas histórias, elas somem.'],
     ['A jangada só anda com o vento e com a ajuda de todos.', 'Por isso o mapa só se completa com a turma toda junta.']],
    [['Na Prefeitura e nas secretarias trabalha gente que cuida da cidade.', 'E a gente também cuida: respeitando a praça e os espaços de todos.'],
     ['A escola e a Assistência Social existem para garantir direitos.', 'Direito de estudar, de ser ajudado e de ser escutado.'],
     ['No esporte, o importante é todo mundo poder jogar.', 'E cumprimentar quem perdeu também é ser campeão.']],
    [['A casa de farinha ainda cheira a mandioca. Dá para sentir a história.', 'Quem trabalhou aqui merece ser lembrado.'],
     ['O engenho juntava a família toda no trabalho.', 'Isso é mutirão: muita gente ajudando no mesmo serviço.'],
     ['A horta e o pomar dão comida fresca e sombra.', 'Cuidar da terra é cuidar de quem vem depois.']],
    [['A água doce brota bem na beira da praia, é quase mágica.', 'Mágica frágil: sem cuidado ela acaba.'],
     ['Lixo jogado perto do rio vai parar no mar.', 'Então cada papel no lugar certo é uma proteção.'],
     ['As dunas são casa de plantas e de bichos.', 'Brinque onde é permitido e não arranque a vegetação.']],
    [['Em Parajuru fica a igreja de Bom Jesus dos Navegantes.', 'Os pescadores agradecem e pedem proteção antes de ir ao mar.'],
     ['O vento forte do litoral move velas e também geradores de energia.', 'Energia limpa, que não acaba!'],
     ['Redes e linhas perdidas no mar machucam peixes e tartarugas.', 'Por isso a gente leva sempre o lixo de volta.']],
    [['Itapeim já se chamou Cruzeiro.', 'Nome antigo também é história para guardar.'],
     ['Lá da Serra do Félix a vista é enorme.', 'Daqui dá para ver como Beberibe é grande e cheia de lugares.'],
     ['Em Forquilha, a roça depende da chuva.', 'Cuidar da água e do solo ajuda a plantação a crescer.']]
  ];
  const GERAL = [['Cada lugar de Beberibe tem uma história para contar.', 'E cada história lembrada deixa o Troll mais fraco.'],
    ['A gente aprende mais quando escuta quem chegou antes.', 'E cuida melhor quando conhece o lugar.'],
    ['Falta pouco para o chefe desta ilha.', 'Então vamos guardar os boosters para a batalha!']];
  const SHELDON = ['Au! Au!'];
  const REACAO = ['Boa dica! Vou lembrar disso.', 'Então vamos cuidar disso juntos!', 'Faz sentido. Vamos em frente!', 'Agora entendi melhor este lugar.'];
  const parNova = (i, L) => { const f = FASES[L - 1] || FASES[L]; return [f.dica || GERAL[0][0], REACAO[(L + i) % REACAO.length]]; };
  const cont = {}; let n = 0;
  for (let L = 4; L < NF - 1; L += 5) {
    const i = ilhaDe(L); if (L === INICIO[i] + QTD[i] - 1) continue;   // a última fase da ilha é a batalha do chefe, com cena própria
    const k = cont[i] = (cont[i] || 0) + 1, par = TEXTOS[i] ? TEXTOS[i][(k - 1) % 3] : parNova(i, L);
    const A = FR[n % 6], B = FR[(n + 3) % 6], fi = 'ilha-' + (Math.min(i, 7) + 1), nome = 'c5_' + (L + 1);
    const com = n % 4 === 3;
    CENAS[nome] = com ? [fala(fi, [A, 'sheldon', B], A, par[0]), fala(fi, [A, 'sheldon', B], 'sheldon', SHELDON[0]), fala(fi, [A, 'sheldon', B], B, par[1])]
               : [fala(fi, [A, B], A, par[0]), fala(fi, [A, B], B, par[1])];
    if (!CENA_APOS[L]) CENA_APOS[L] = nome;
    n++;
  }
  PERS.sheldon = PERS.sheldon || 'sheldon';
})();
