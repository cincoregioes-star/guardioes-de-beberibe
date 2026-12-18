/* Guardiões de Beberibe · segundo lote de fases extras (6 por ilha). Mesmo formato de fases-extra.js */
(function () {
  const L = [
    /* 1 · Morro Branco */
    [
      ['Os bugios e as aves', 'Aves e outros bichos vivem entre as dunas e as falésias. Junte as peças e deixe a bicharada em paz.', 'Observe de longe: animais silvestres não são brinquedo.', 'Ao ver um animal silvestre, o certo é...', 'Observar de longe e não alimentar', 'Dar comida', 'Tentar pegar'],
      ['O passeio de buggy', 'Passear de buggy é divertido, mas só nos caminhos permitidos. Junte as peças e abra as caixas.', 'Fora da trilha, o veículo destrói a vegetação das dunas.', 'Nas dunas, o buggy deve andar...', 'Só nos caminhos permitidos', 'Em qualquer lugar', 'Por cima da vegetação'],
      ['A barraca de praia', 'A barraca vende comida e emprega gente da comunidade. Quebre as caixas e atenda os clientes.', 'Pagar o preço justo valoriza o trabalho de quem atende.', 'Valorizar o trabalho de quem atende é...', 'Tratar bem e pagar o preço justo', 'Ignorar o atendente', 'Exigir sem agradecer'],
      ['O protetor solar e a sombra', 'Sol forte pede boné, sombra e bastante água. Junte as peças e proteja os banhistas.', 'Beber água e passar protetor evita queimaduras.', 'Para se proteger do sol forte, devemos...', 'Usar sombra, boné e protetor', 'Ficar o dia todo sem água', 'Dormir no sol'],
      ['O guia de turismo', 'Um bom guia conta a história do lugar e cuida do visitante. Junte as peças e solte as correntes.', 'Conhecer a história de um lugar faz a gente cuidar mais dele.', 'Um bom guia ajuda a...', 'Conhecer e respeitar o lugar', 'Pisar nas dunas', 'Esconder a história'],
      ['A noite de lua cheia', 'À noite, a maré sobe e o mar parece prata. Junte as peças com calma e atenção.', 'À noite, na praia, vá sempre acompanhado de um adulto.', 'Ir à praia à noite pede...', 'Companhia de um adulto', 'Ir sozinho', 'Nadar longe'],
    ],
    /* 2 · Centro */
    [
      ['O Conselho Tutelar', 'O Conselho Tutelar cuida dos direitos de crianças e adolescentes. Junte os Abraços e proteja quem precisa.', 'Em caso de violência contra criança, procure um adulto de confiança ou o Conselho.', 'O Conselho Tutelar existe para...', 'Proteger os direitos de crianças e adolescentes', 'Vender material escolar', 'Organizar festas'],
      ['A praça e o coreto', 'A praça é a sala de visitas da cidade, onde todos se encontram. Junte as peças e cuide do espaço.', 'Cuidar do espaço público é cuidar de todos.', 'Espaço público é...', 'De todos, e todos devem cuidar', 'De ninguém', 'Só de quem paga'],
      ['A escola de música', 'Banda, violão e coral: a música junta gente de todas as idades. Junte as peças e afine o ritmo.', 'Aprender música ajuda na concentração e na convivência.', 'Tocar em grupo ensina...', 'A ouvir e a trabalhar em equipe', 'A competir sempre', 'A tocar mais alto'],
      ['O correio e a carta', 'Cartas e encomendas ligam famílias distantes. Quebre as caixas e entregue tudo.', 'Escrever uma carta é um jeito de mostrar carinho.', 'O correio serve para...', 'Levar cartas e encomendas', 'Só vender selos para colecionar', 'Fechar a cidade'],
      ['O banco de alimentos', 'Quem tem sobra pode doar para quem precisa. Junte as peças e distribua as cestas.', 'Doar com respeito é cuidar do outro.', 'Doar alimento é um gesto de...', 'Solidariedade', 'Vergonha', 'Competição'],
      ['A quadra de esportes', 'No esporte, perder também ensina. Junte as peças e jogue em equipe.', 'Ganhar ou perder, cumprimente o adversário.', 'Depois de perder uma partida, o melhor é...', 'Cumprimentar e aprender', 'Brigar com o juiz', 'Ir embora sem falar'],
    ],
    /* 3 · Sítio Lucas */
    [
      ['O galinheiro', 'Quem cria galinhas cuida do ninho, da água e da limpeza. Junte as peças e proteja as aves.', 'Cuidar bem dos animais dá ovos e leite saudáveis.', 'Para cuidar de galinhas, precisa-se de...', 'Limpeza, água e comida', 'Só de barulho', 'Só de gaiola fechada'],
      ['A ordenha do leite', 'O leite sai cedo e precisa de higiene para não estragar. Junte as peças e quebre o gelo.', 'Lavar as mãos antes de lidar com alimento evita doenças.', 'Antes de lidar com alimento, devemos...', 'Lavar bem as mãos', 'Pular a limpeza', 'Usar a mesma roupa suja'],
      ['O forno de barro', 'No forno de barro, o pão e o bolo ganham gosto de casa. Junte as peças e abra as caixas.', 'Cozinhar junto fortalece a família.', 'Cozinhar em família ensina...', 'Cuidado, divisão e carinho', 'Só pressa', 'Que cozinha é só tarefa de uma pessoa'],
      ['A cerca e o limite', 'A cerca marca onde começa e termina cada terra. Junte as peças e solte as correntes.', 'Respeitar o limite do outro evita brigas.', 'Respeitar o espaço do vizinho é...', 'Convivência e respeito', 'Perda de tempo', 'Fraqueza'],
      ['A noite de histórias', 'À noite, os mais velhos contam histórias do lugar. Junte as peças e escute com atenção.', 'As histórias dos mais velhos guardam a memória da comunidade.', 'Quem guarda a memória de uma comunidade são...', 'Os mais velhos e suas histórias', 'Só os prefeitos', 'Os visitantes'],
      ['O trator e a colheita', 'Colheita boa é fruto de trabalho de muita gente. Junte as peças e quebre as caixas.', 'Agradeça a quem planta o seu alimento.', 'O alimento chega à mesa graças ao trabalho de...', 'Muitas pessoas, do campo à cozinha', 'Ninguém', 'Só do mercado'],
    ],
    /* 4 · Praia das Fontes e Uruaú */
    [
      ['A bica d’água', 'A água limpa que brota das bicas precisa de cuidado. Junte as peças e solte as correntes.', 'Água limpa é para beber, lavar e viver bem.', 'Para cuidar de uma fonte de água, devemos...', 'Mantê-la limpa e protegida', 'Jogar lixo perto', 'Lavar carro dentro dela'],
      ['O artesão da lagoa', 'À beira da lagoa, o artesão faz peças com palha e sementes. Junte as peças e abra as caixas.', 'Artesanato com material natural valoriza a cultura local.', 'Comprar artesanato local ajuda...', 'A comunidade e a cultura', 'Só empresas de fora', 'Ninguém'],
      ['A barraca de caldinho', 'Caldinho quente depois do mar: sabor e convivência. Quebre as caixas e sirva todos.', 'Lixo da barraca vai para a lixeira, nunca para a areia.', 'O lixo da barraca deve ir...', 'Para a lixeira', 'Para o mar', 'Para a areia'],
      ['A pista do kite', 'O vento forte atrai velejadores. Junte as peças e deixe a pista livre para todos.', 'Em esporte de vento, respeite os horários e as áreas de banhistas.', 'Quem pratica esporte na praia deve...', 'Respeitar os banhistas e a área segura', 'Passar perto de todo mundo', 'Ignorar as regras'],
      ['O manguezal', 'O mangue é berçário de peixes e caranguejos. Junte as peças e proteja a lama fértil.', 'Mangue preservado protege a costa e dá alimento.', 'O mangue é importante porque...', 'Protege a costa e abriga a vida', 'Dá lixo', 'Atrapalha os peixes'],
      ['O mirante das dunas', 'Lá de cima, vê-se o mar e o rio ao mesmo tempo. Junte as peças com calma.', 'Suba só em lugares autorizados para não destruir as dunas.', 'Nas dunas, o melhor é...', 'Usar só as trilhas marcadas', 'Cavar buracos', 'Arrancar plantas'],
    ],
    /* 5 · Litoral */
    [
      ['O mestre de jangada', 'O mestre de jangada conhece vento e maré como ninguém. Junte as peças e vire a vela.', 'Respeitar quem sabe mais é aprender de verdade.', 'O mestre de jangada aprendeu a navegar...', 'Com o tempo e a experiência', 'Só lendo um livro', 'Sem nunca ir ao mar'],
      ['A salga do peixe', 'Salgar o peixe é um jeito antigo de guardar o alimento. Junte as peças e quebre o gelo.', 'Alimento bem guardado não estraga nem é desperdiçado.', 'Salgar o peixe ajuda a...', 'Conservá-lo por mais tempo', 'Deixá-lo azedo', 'Fazê-lo voar'],
      ['A igrejinha da praia', 'A igrejinha olha para o mar e reúne a comunidade. Junte as peças e proteja o lugar.', 'Respeitar os lugares de fé é respeitar as pessoas.', 'Para conviver bem, devemos respeitar...', 'As crenças e os lugares de cada um', 'Só a nossa crença', 'Nenhuma'],
      ['O farol e a segurança', 'Quem navega usa sinais para chegar bem em casa. Junte as peças e acenda a luz.', 'Bandeira vermelha na praia: perigo, não entre no mar.', 'Bandeira vermelha na praia significa...', 'Perigo: não entrar no mar', 'Mar liberado', 'Festa na areia'],
      ['A associação de pescadores', 'Unidos, os pescadores conseguem barcos, preço justo e apoio. Junte as peças e solte as correntes.', 'Juntos somos mais fortes.', 'Uma associação reúne pessoas para...', 'Defender interesses em comum', 'Brigar sempre', 'Esconder informações'],
      ['A noite do forró', 'Forró, sanfona e alegria. Junte as peças e dance com respeito.', 'Divertir-se sem machucar ninguém é o melhor da festa.', 'Em uma festa, devemos...', 'Respeitar todos', 'Empurrar as pessoas', 'Gritar no ouvido dos outros'],
    ],
    /* 6 · Interior */
    [
      ['O cata-vento de água', 'O cata-vento puxa água do poço para o roçado. Junte as peças e solte as correntes.', 'Não desperdice a água: ela é de todos.', 'Para economizar água, podemos...', 'Fechar a torneira ao escovar os dentes', 'Deixar a torneira aberta', 'Lavar a calçada todo dia'],
      ['A serra e a trilha', 'A trilha da serra pede água, boné e companhia. Junte as peças e suba com calma.', 'Leve o lixo de volta e não saia da trilha.', 'Em uma trilha, o certo é...', 'Não deixar lixo e seguir o caminho', 'Cortar árvores', 'Fazer fogueira'],
      ['O artesão do couro', 'O couro vira chapéu, sandália e bolsa nas mãos do artesão. Junte as peças e abra as caixas.', 'Cada ofício tem seu valor e sua história.', 'Valorizar um ofício tradicional é...', 'Reconhecer o trabalho de quem faz', 'Desprezar quem trabalha com as mãos', 'Esquecer a tradição'],
      ['A escola da comunidade', 'A escola reúne crianças de vários sítios. Junte as peças e ajude todos a chegarem.', 'Toda criança tem direito de estudar.', 'Estudar é um direito de...', 'Toda criança e adolescente', 'Só quem mora na cidade', 'Só quem tem dinheiro'],
      ['A cooperativa', 'Na cooperativa, os agricultores vendem juntos e ganham mais. Junte as peças e quebre o gelo.', 'Cooperar é somar forças.', 'Cooperar é...', 'Trabalhar junto por um objetivo', 'Trabalhar contra os outros', 'Esperar os outros fazerem'],
      ['O pôr do sol da serra', 'No fim da tarde, a serra se pinta de laranja. Junte as peças e feche a jornada.', 'Quem cuida do lugar deixa-o melhor para os que vêm depois.', 'Ser guardião de Beberibe é...', 'Cuidar do lugar e das pessoas', 'Só passear', 'Só ver os outros fazerem'],
    ]
  ];
  window.RR_EXTRA = (window.RR_EXTRA || []).map((a, i) => a.concat(L[i] || []));
})();
