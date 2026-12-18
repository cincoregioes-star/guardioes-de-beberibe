/* Guardiões de Beberibe · ilhas 7 a 20 (dados). Cada ilha tem 10 fases de construção (na ordem das 10 imagens de assets/img/construcoes20/iNN-01 a 10)
   mais a fase final: a ponte dourada e o chefe da ilha (bosses.js). Formato de cada fase: [nome, texto, dica, pergunta, certa, errada1, errada2].
   ent = chegada [nome na frase, texto, fala final] · cap = capítulo [título, intro, desafios, encerramento, gancho] · film = 4 legendas da transição de chegada. */
window.RR_NOVAS = [
  { nome: 'Parajuru', tema: 'Vento, dunas, jangadas e kitesurf', ceu: ['#3aa7f4', '#ffe3a8'], host: 'pescador',
    ent: ['Parajuru', 'Aqui o vento nunca para: ele move as pás da energia eólica, empurra as dunas e enche as velas das jangadas.', 'Vamos ver como o vento ajuda e como cuidar das dunas!'],
    cap: ['Parajuru', 'Em Parajuru, vento e areia desenham a paisagem todos os dias.', 'Energia eólica, jangadas, dunas e kitesurf', 'O vento trabalhou a favor da turma.', 'Sucatinga vem logo a seguir.'],
    film: ['O Troll da Seca ficou para trás e a chuva voltou ao interior. O mapa se desenrolou de novo.', 'Do outro lado do papel apareceu um segundo caminho: a costa, cheia de vento e de dunas.', 'A jangada zarpou com os seis amigos e o Sheldon, rumo a Parajuru.', 'Um pescador acenou da areia: "Aqui o vento manda! Venham ver!"'],
    fases: [
      ['Estação eólica', 'As hélices giram com o vento e fazem energia sem fumaça. Junte as peças e ligue a estação.', 'Energia do vento é limpa e renovável.', 'A energia eólica vem do...', 'Vento', 'Carvão', 'Petróleo'],
      ['Galpão das jangadas', 'A jangada fica guardada longe da maré. Quebre as caixas e arrume o galpão.', 'A jangada é feita de madeira leve e vai à vela.', 'O que empurra uma jangada?', 'O vento na vela', 'Um motor de avião', 'Trilhos'],
      ['Restaurante da duna', 'Peixe fresco e cuscuz na beira da duna. Junte as peças e atenda os clientes.', 'Comer comida da região ajuda a economia local.', 'Comprar de quem é da região ajuda...', 'A comunidade a ganhar renda', 'Só empresas distantes', 'Ninguém'],
      ['Quiosque do píer', 'No píer da lagoa, o quiosque vende água e lanche. Quebre o gelo e abasteça o quiosque.', 'O lixo do quiosque vai sempre para a lixeira.', 'Onde se joga a garrafa vazia?', 'Na lixeira ou na coleta seletiva', 'Na lagoa', 'Na duna'],
      ['Cabana do sandboard', 'Deslizar nas dunas é divertido, mas só nas áreas permitidas. Solte as correntes e junte as peças.', 'Fora das áreas permitidas, a vegetação das dunas se perde.', 'Nas dunas, a diversão deve ser...', 'Nos locais permitidos', 'Em qualquer canto', 'Por cima das plantas'],
      ['Barraca de água de coco', 'A água de coco refresca o dia quente. Junte os Cocos e abra as caixas.', 'Beber água ajuda a evitar o calor excessivo.', 'No calor forte, o melhor é...', 'Beber bastante água', 'Ficar sem beber', 'Correr ao meio-dia'],
      ['Torre de observação', 'Do alto da torre se vê a costa inteira. Junte as peças e suba os degraus.', 'Observar de longe não machuca os bichos.', 'Para ver aves sem assustar, devemos...', 'Observar de longe e em silêncio', 'Jogar pedras', 'Gritar muito'],
      ['Escola de kitesurf', 'O vento forte do litoral também virou esporte. Quebre o gelo e prepare as pipas.', 'Em esportes de vento, fique longe de banhistas.', 'Praticar esporte na praia exige...', 'Segurança e distância das pessoas', 'Correr para cima de todos', 'Ignorar o vento'],
      ['Colônia de pescadores', 'A colônia reúne famílias que vivem da pesca. Solte as correntes e junte as peças.', 'Pescar só o necessário protege o mar.', 'Por que respeitar o período de defeso?', 'Para os peixes poderem se reproduzir', 'Para o mar ficar vazio', 'Por nada'],
      ['Farol listrado', 'O farol guia os barcos na escuridão. Junte as peças e acenda a luz.', 'A luz do farol mostra onde há perigo para os barcos.', 'Para que serve um farol?', 'Guiar os barcos à noite', 'Enfeitar a praia', 'Assustar peixes']
    ] },
  { nome: 'Sucatinga', tema: 'Areia colorida, coqueirais e jangadas', ceu: ['#3aa7f4', '#ffe3a8'], host: 'rendeira',
    ent: ['Sucatinga', 'Em Sucatinga, o coqueiral dá sombra e renda, e a areia colorida vira arte dentro de garrafas.', 'Vamos conhecer quem vive do coco e do mar!'],
    cap: ['Sucatinga', 'Em Sucatinga, o trabalho do coco e da jangada sustenta famílias inteiras.', 'Coco, jangadas, redes e artesanato', 'A turma aprendeu a valorizar o trabalho das mãos.', 'A lagoa do Uruaú está logo ali.'],
    film: ['O vento de Parajuru ficou mais fraco: o Troll do Vendaval foi vencido.', 'O mapa mostrou coqueirais e areia de muitas cores, o rumo de Sucatinga.', 'Os seis amigos e o Sheldon remaram juntos, cada um com seu remo.', 'Na praia, uma rendeira mostrou um pano bordado: "Venham aprender com a gente!"'],
    fases: [
      ['Loja de areia colorida', 'A areia colorida vira paisagem dentro da garrafa. Junte as peças e abra as caixas.', 'Cada garrafa é feita à mão, com paciência.', 'Quem faz as garrafas de areia colorida?', 'Artesãos da comunidade', 'Máquinas de fábrica', 'Ninguém'],
      ['Mirante', 'Lá de cima, o mar e o coqueiral parecem um desenho. Quebre o gelo e suba.', 'Ver de cima ajuda a entender o que proteger.', 'Do mirante, o que dá para ver?', 'A paisagem inteira da costa', 'Só o céu', 'Nada'],
      ['Secador de coco', 'O coco seca ao sol antes de virar produto. Junte as peças e arrume os cocos.', 'Secar bem evita que o alimento estrague.', 'Por que secar o coco?', 'Para durar mais e não estragar', 'Para ficar mais pesado', 'Para virar pedra'],
      ['Oficina de redes', 'Consertar redes é trabalho em equipe. Solte as correntes e junte as peças.', 'Rede perdida no mar machuca peixes e tartarugas.', 'O que fazer com uma rede velha?', 'Consertar ou descartar direito', 'Jogar no mar', 'Deixar na areia'],
      ['Bar de palha', 'O bar de palha tem sombra e música baixinha. Quebre as caixas e atenda a turma.', 'Palha e madeira são materiais da própria terra.', 'A palha do coqueiro serve para...', 'Fazer telhados e esteiras', 'Fazer vidro', 'Fazer plástico'],
      ['Pátio das jangadas', 'Aqui as jangadas são consertadas antes de voltar ao mar. Junte as peças e lixe a madeira.', 'Cada jangada leva o nome de quem a construiu.', 'Por que consertar a jangada antes de sair?', 'Para navegar com segurança', 'Para ficar mais feia', 'Por nada'],
      ['Parada do buggy', 'O passeio de buggy só vale nos caminhos permitidos. Solte as correntes e junte as peças.', 'Fora da trilha, o veículo destrói a vegetação.', 'Nas dunas, o buggy deve ir...', 'Só pelos caminhos permitidos', 'Em qualquer lugar', 'Por cima das plantas'],
      ['Capela do mar', 'A capela fica de frente para o mar e reúne a comunidade nas festas. Quebre o gelo e acenda as velas.', 'Lugares de encontro mantêm a comunidade unida.', 'Uma festa da comunidade serve para...', 'Reunir e fortalecer a convivência', 'Brigar', 'Esconder as pessoas'],
      ['Barraca de frutos do mar', 'Peixe e camarão frescos vão direto para a mesa. Junte as peças e abra as caixas de gelo.', 'Alimento fresco precisa ficar no gelo.', 'Por que o peixe fica no gelo?', 'Para não estragar', 'Para ficar mais colorido', 'Para ganhar peso'],
      ['Moinho de óleo de coco', 'O coco vira óleo numa prensa de madeira. Solte as correntes e junte as peças.', 'Óleo de coco é um produto tradicional do litoral.', 'O óleo de coco vem do...', 'Coco', 'Milho', 'Peixe']
    ] },
  { nome: 'Lagoa do Uruaú', tema: 'Lagoa, dunas, caiaques e palafitas', ceu: ['#3aa7f4', '#bff1ff'], host: 'duda',
    ent: ['a Lagoa do Uruaú', 'A lagoa é de água calma, cercada de dunas. Barcos, caiaques e palafitas fazem parte do passeio.', 'Vamos cuidar da água para ela continuar limpa!'],
    cap: ['Lagoa do Uruaú', 'A lagoa recebe moradores e visitantes o ano inteiro.', 'Caiaques, barcos, palafitas e dunas', 'A lagoa continuou limpa graças aos guardiões.', 'O mar do Diogo chama a turma.'],
    film: ['As redes foram consertadas e o Troll das Redes Rasgadas ficou para trás.', 'O mapa agora brilhava de azul: uma lagoa cercada de dunas, o Uruaú.', 'Duda, que sempre conhece um bom lugar para parar, apontou o caminho.', 'No cais, um barquinho balançava: "Aqui a água é nossa tesouro!"'],
    fases: [
      ['Casa de barcos', 'Os barcos dormem sobre palafitas, longe da lama. Junte as peças e prenda as cordas.', 'Barco bem preso não se perde na correnteza.', 'Para que servem as cordas do barco?', 'Prender o barco ao cais', 'Enfeitar', 'Assustar peixes'],
      ['Cabana de caiaques', 'Remar em caiaque é calmo e silencioso. Quebre as caixas e separe os remos.', 'Colete salva-vidas é item de segurança.', 'Em passeio de caiaque, devemos usar...', 'Colete salva-vidas', 'Fones altos', 'Sapato de salto'],
      ['Garagem de buggy', 'O buggy descansa na garagem após o passeio. Solte as correntes e junte as peças.', 'Motor desligado em lugar fechado evita fumaça.', 'Ao guardar o veículo, devemos...', 'Desligar o motor', 'Deixar ligado', 'Deixar na lagoa'],
      ['Palhoça das redes', 'A palhoça tem rede de dormir e brisa. Junte as peças e arrume as redes.', 'Descansar também faz parte do bem-estar.', 'Dormir bem ajuda a...', 'Ter saúde e disposição', 'Ficar com sono o dia todo', 'Atrapalhar os estudos'],
      ['Restaurante sobre palafitas', 'Comer perto da água exige cuidado com o lixo. Quebre o gelo e atenda as mesas.', 'Restos de comida na lagoa poluem a água.', 'Onde jogar restos de comida?', 'No lixo ou na compostagem', 'Na lagoa', 'Na areia'],
      ['Escorregador de areia', 'Descer a duna de prancha é divertido. Junte as peças e suba a escada.', 'Cuide para não arrancar a vegetação da duna.', 'A vegetação da duna serve para...', 'Segurar a areia', 'Atrapalhar o vento', 'Esquentar a água'],
      ['Casa do pescador', 'O pescador conhece cada canto da lagoa. Solte as correntes e junte as peças.', 'Quem vive no lugar conhece os seus segredos.', 'Para conhecer um lugar, é bom...', 'Escutar quem vive nele', 'Fingir que sabe', 'Nunca perguntar'],
      ['Quiosque de informações', 'O quiosque tem mapa e regras da lagoa. Quebre as caixas e abra o mapa.', 'Ler as placas evita acidentes.', 'Placas de aviso servem para...', 'Nos avisar e proteger', 'Enfeitar', 'Atrapalhar'],
      ['Pousada bangalô', 'A pousada recebe visitantes de longe. Junte as peças e arrume os quartos.', 'Visitante bom respeita o lugar.', 'Ser um bom visitante é...', 'Respeitar o lugar e as pessoas', 'Fazer barulho à noite', 'Deixar lixo'],
      ['Torre do salva-vidas', 'O salva-vidas vigia a água e ensina segurança. Solte as correntes e junte as peças.', 'Nade só onde há salva-vidas.', 'Onde é mais seguro nadar?', 'Perto do salva-vidas', 'Sozinho e longe', 'Onde não tem ninguém']
    ] },
  { nome: 'Praia do Diogo', tema: 'Quiosques, pranchas, salva-vidas e maré', ceu: ['#3aa7f4', '#ffd9b0'], host: 'vendedora',
    ent: ['a Praia do Diogo', 'No Diogo, o mar é aberto e a maré sobe e desce deixando pequenas piscinas na areia.', 'Vamos aprender a ler a maré!'],
    cap: ['Praia do Diogo', 'No Diogo, a maré e as ondas mandam no passeio.', 'Quiosques, pranchas, salva-vidas e poças de maré', 'A turma aprendeu a ler a maré e a se proteger.', 'Itapeim fica no interior.'],
    film: ['A água da lagoa seguiu limpa: o Troll da Lama foi vencido.', 'O mapa mostrou uma praia longa e aberta, o Diogo.', 'As gaivotas acompanharam a jangada por todo o caminho.', 'Uma vendedora gritou: "Tem coco gelado! Venham conhecer a maré!"'],
    fases: [
      ['Quiosque da praia', 'O quiosque vende lanche e dá sombra. Junte as peças e atenda a turma.', 'Lixo na areia vira lixo no mar.', 'No quiosque, o lixo vai...', 'Para a lixeira', 'Para a areia', 'Para o mar'],
      ['Loja de pranchas', 'Surf pede equilíbrio e respeito pelas ondas. Quebre as caixas e arrume as pranchas.', 'Antes de entrar no mar, observe as ondas.', 'Antes de surfar, devemos...', 'Observar as ondas e correntes', 'Pular sem olhar', 'Entrar de noite'],
      ['Posto salva-vidas', 'O posto tem bandeiras e rádio. Solte as correntes e junte as peças.', 'Bandeira vermelha significa perigo.', 'Bandeira vermelha na praia quer dizer...', 'Perigo: não entre na água', 'Pode entrar', 'Festa'],
      ['Carrinho de sorvete', 'Sorvete gelado refresca a tarde. Quebre o gelo e abra as caixas.', 'Guarde a embalagem até achar a lixeira.', 'A embalagem do sorvete vai...', 'Para a lixeira', 'Para a areia', 'Para o mar'],
      ['Chuveiro da praia', 'Tirar o sal e a areia antes de ir embora é bom para a pele. Junte as peças e abra a torneira.', 'Feche a torneira para não gastar água à toa.', 'Para economizar água, devemos...', 'Fechar a torneira', 'Deixar aberta', 'Jogar água na rua'],
      ['Cabana de mergulho', 'Máscara e snorkel mostram a vida debaixo d\'água. Solte as correntes e junte as peças.', 'No mergulho, não toque nem pegue os bichos.', 'Ao ver um peixe no mergulho...', 'Só observar', 'Pegar e levar', 'Perseguir'],
      ['Barraca de frutos do mar', 'Camarão e peixe vêm do mar e do trabalho dos pescadores. Quebre as caixas e junte as peças.', 'Comprar de quem pesca ajuda a comunidade.', 'Comprar direto do pescador ajuda...', 'A comunidade da pesca', 'Só atravessadores', 'Ninguém'],
      ['Quadra de vôlei', 'No vôlei de praia, a dupla joga junta. Junte as peças e marque o ponto.', 'Jogar em equipe é confiar no parceiro.', 'No esporte em dupla, é importante...', 'Confiar e conversar', 'Brigar', 'Jogar sozinho'],
      ['Pousada beira-mar', 'A pousada recebe quem quer descansar perto do mar. Solte as correntes e arrume os quartos.', 'Visitante cuida do lugar onde se hospeda.', 'Ao sair da pousada, o certo é...', 'Deixar tudo limpo', 'Deixar bagunça', 'Levar as toalhas'],
      ['Deck das poças de maré', 'Quando a maré baixa, aparecem piscinas naturais com vida pequenininha. Junte as peças e olhe sem tocar.', 'Observe as poças sem pisar nem pegar os bichos.', 'Nas poças de maré, o certo é...', 'Observar com cuidado', 'Pisar nos bichos', 'Levar para casa']
    ] },
  { nome: 'Itapeim', tema: 'Sertão, barragem, caju e casa de farinha', ceu: ['#6fc0f4', '#ffe9b8'], host: 'zefa',
    ent: ['Itapeim', 'Itapeim já se chamou Cruzeiro. Aqui o sertão guarda água em barragem, castanha de caju e histórias antigas.', 'Vamos escutar quem guarda essa memória!'],
    cap: ['Itapeim', 'Em Itapeim, o interior ensina a guardar água e histórias.', 'Barragem, caju, manga, farinha e apiário', 'A memória de Itapeim foi escutada.', 'Forquilha vem a seguir.'],
    film: ['O Troll da Maré Suja foi vencido e a praia ficou limpa.', 'O mapa dobrou rumo ao interior: Itapeim, onde a água é guardada com cuidado.', 'Vovó Zefa foi junto na jangada, com o mapa da garrafa no colo.', 'Ela sorriu: "Aqui, cada pedra tem uma história. Vamos escutar!"'],
    fases: [
      ['Casa da comporta', 'A comporta controla a água da barragem. Junte as peças e gire o volante.', 'Água guardada precisa ser dividida com cuidado.', 'Uma barragem serve para...', 'Guardar água para a época seca', 'Assustar peixes', 'Fazer barulho'],
      ['Galpão da castanha', 'A castanha de caju é torrada e embalada aqui. Quebre as caixas e junte as peças.', 'O cajueiro dá fruto e castanha.', 'A castanha vem do...', 'Cajueiro', 'Coqueiro', 'Mandioca'],
      ['Barraca de manga', 'Manga doce da região! Solte as correntes e junte as peças.', 'Frutas da época têm mais sabor.', 'Frutas da época são...', 'Mais saborosas e baratas', 'Piores', 'Venenosas'],
      ['Casa de fazenda', 'A casa de fazenda guarda a vida do sertão. Quebre o gelo e junte as peças.', 'Casas antigas contam a história das famílias.', 'Para saber a história de uma casa antiga, devemos...', 'Perguntar a quem mora lá', 'Esquecer', 'Derrubar'],
      ['Cata-vento da bomba', 'O vento move a bomba que sobe a água do poço. Junte as peças e gire as pás.', 'Energia do vento ajuda onde não há eletricidade.', 'O cata-vento aproveita...', 'O vento', 'A chuva', 'A lua'],
      ['Caixa d\'água', 'A caixa d\'água guarda a água da comunidade. Solte as correntes e junte as peças.', 'Mantenha a caixa tampada e limpa.', 'Caixa d\'água deve ficar...', 'Tampada e limpa', 'Aberta', 'Cheia de lixo'],
      ['Escola rural', 'Na escola rural, a turma é pequena e o aprendizado é grande. Quebre as caixas e junte as peças.', 'Estudar é um direito de todos.', 'Estudar é um...', 'Direito de todas as crianças', 'Castigo', 'Luxo'],
      ['Casa de farinha', 'Mandioca vira farinha em mutirão. Junte as peças e gire o forno.', 'Mutirão é muita gente ajudando no mesmo serviço.', 'Mutirão é...', 'Trabalho coletivo', 'Um tipo de peixe', 'Uma dança'],
      ['Apiário', 'As abelhas fazem mel e ajudam as plantas a dar fruto. Solte as correntes e junte as peças.', 'Abelhas polinizam as flores.', 'As abelhas ajudam as plantas a...', 'Dar frutos', 'Secar', 'Cair'],
      ['Capela rural', 'A capela reúne a comunidade em festas e novenas. Quebre o gelo e junte as peças.', 'Festas fortalecem os laços da comunidade.', 'A festa da comunidade serve para...', 'Unir as pessoas', 'Separar', 'Esconder']
    ] },
  { nome: 'Forquilha', tema: 'Roça, engenho, milho e cooperativa', ceu: ['#6fc0f4', '#e8f5c0'], host: 'raimundo',
    ent: ['Forquilha', 'Em Forquilha a terra é boa de plantar. Milho, banana e mandioca crescem e as famílias trabalham juntas.', 'Vamos conhecer a roça e a cooperativa!'],
    cap: ['Forquilha', 'Em Forquilha, a roça e a cooperativa mostram a força do trabalho junto.', 'Engenho, silo, banana, trator e cooperativa', 'A turma entendeu como a comida chega à mesa.', 'A serra aparece no horizonte.'],
    film: ['A história do sertão foi escutada e o Troll do Silêncio recuou.', 'O mapa trouxe verde: roças e engenhos em Forquilha.', 'Seu Raimundo, que conhece cada plantação, embarcou com uma sacola de milho.', '"Venham! A comida da mesa começa aqui", disse ele, rindo.'],
    fases: [
      ['Engenho com roda d\'água', 'A roda d\'água move o engenho sem gastar energia elétrica. Junte as peças e gire a roda.', 'Água em movimento gera energia limpa.', 'A roda d\'água usa...', 'A força da água', 'Pilhas', 'Gasolina'],
      ['Silo de milho', 'O silo guarda o milho seco. Quebre as caixas e junte as peças.', 'Guardar bem evita desperdício.', 'O silo serve para...', 'Guardar grãos', 'Guardar água suja', 'Guardar lixo'],
      ['Galpão da banana', 'A banana é separada e embalada aqui. Solte as correntes e junte as peças.', 'Embalar bem evita que a fruta amasse.', 'Embalar frutas ajuda a...', 'Proteger a fruta', 'Estragar', 'Escurecer'],
      ['Barraca de mamão', 'Mamão maduro, doce e cheio de vitaminas. Junte as peças e abra as caixas.', 'Fruta fresca faz bem à saúde.', 'Comer frutas ajuda...', 'A ter saúde', 'A ficar doente', 'Em nada'],
      ['Galpão do trator', 'O trator ajuda a arar a terra. Quebre o gelo e junte as peças.', 'Máquina agrícola exige cuidado e segurança.', 'Crianças perto de trator devem...', 'Ficar longe', 'Subir nele', 'Brincar embaixo'],
      ['Casa da bomba', 'A bomba leva água do poço até a plantação. Solte as correntes e junte as peças.', 'Irrigar na hora certa poupa água.', 'Para poupar água ao regar, é melhor...', 'Regar cedo ou ao fim do dia', 'Regar ao meio-dia', 'Nunca regar'],
      ['Estufa de mudas', 'Aqui nascem as mudinhas que vão para a roça. Junte as peças e regue as mudas.', 'Plantar uma árvore ajuda o planeta.', 'Plantar árvores ajuda a...', 'Cuidar do ar e do solo', 'Sujar o ar', 'Secar o rio'],
      ['Barraca de verduras', 'Verduras frescas direto do produtor. Quebre as caixas e junte as peças.', 'Comida sem agrotóxico faz melhor à saúde.', 'Lavar bem as verduras ajuda a...', 'Evitar doenças', 'Estragar', 'Murchar'],
      ['Cooperativa', 'Na cooperativa, os agricultores vendem juntos e ganham mais. Solte as correntes e junte as peças.', 'Cooperar é trabalhar junto por um objetivo.', 'Cooperativa é...', 'Um grupo que trabalha junto', 'Uma briga', 'Um tipo de fruta'],
      ['Terreiro do milho', 'O milho seca ao sol sobre o terreiro. Quebre o gelo e junte as peças.', 'Milho seco dura muito tempo guardado.', 'Secar o milho serve para...', 'Conservar por mais tempo', 'Estragar', 'Dar cor']
    ] },
  { nome: 'Serra do Mirante', tema: 'Serra, orquídeas, café e trilhas', ceu: ['#5ab0f0', '#d6f5ff'], host: 'joaquim',
    ent: ['a Serra do Mirante', 'No alto da serra o ar é fresco e a vista é enorme. Orquídeas, café e trilhas esperam os guardiões.', 'Vamos subir com cuidado e proteger a mata!'],
    cap: ['Serra do Mirante', 'Na serra, a mata e a água nascem juntas.', 'Orquídeas, trilhas, café e ponte de corda', 'A mata da serra ficou protegida.', 'O mangue espera lá embaixo.'],
    film: ['A roça de Forquilha ficou verde de novo. O Troll da Praga foi vencido.', 'O mapa subiu: uma serra coberta de mata, cheia de nascentes.', 'Joaquim, o mais animado, foi o primeiro a pular da jangada e a apontar a trilha.', '"Vamos subir devagar e cuidar da mata!", disse ele.'],
    fases: [
      ['Estufa de orquídeas', 'Orquídeas são delicadas e raras. Junte as peças e proteja as flores.', 'Não arranque plantas da mata.', 'Plantas raras da mata devem ser...', 'Protegidas', 'Arrancadas', 'Vendidas na estrada'],
      ['Casa da roda d\'água', 'A água nascente move a roda de pedra. Quebre as caixas e junte as peças.', 'Nascentes são o começo dos rios.', 'Nascente de rio é...', 'Onde a água começa a brotar', 'Onde o rio acaba', 'Um tipo de pedra'],
      ['Cabana da serra', 'A cabana abriga quem faz a trilha. Solte as correntes e junte as peças.', 'Na trilha, leve o lixo de volta.', 'Na trilha, o lixo vai...', 'De volta na mochila', 'Para a mata', 'Para o rio'],
      ['Gazebo de pedra', 'O gazebo é ponto de descanso com vista. Quebre o gelo e junte as peças.', 'Descanse e beba água na subida.', 'Numa subida longa, é bom...', 'Parar e beber água', 'Correr sem parar', 'Ficar sem beber'],
      ['Terreiro do café', 'O café seca ao sol antes de ser torrado. Junte as peças e espalhe os grãos.', 'Café é plantado em lugares frescos de serra.', 'O café é plantado em lugares...', 'Frescos e altos', 'No fundo do mar', 'Nas dunas'],
      ['Posto do guarda-parque', 'O guarda-parque cuida da mata e orienta os visitantes. Solte as correntes e junte as peças.', 'Siga sempre as orientações do guarda.', 'Quando o guarda-parque orienta, devemos...', 'Obedecer e agradecer', 'Ignorar', 'Fugir'],
      ['Ponte de corda', 'A ponte de corda liga dois lados do vale. Junte as peças e prenda as cordas.', 'Atravesse uma pessoa de cada vez.', 'Na ponte de corda, o certo é...', 'Atravessar com calma e em fila', 'Correr', 'Pular'],
      ['Casa das ervas', 'Chás e ervas fazem parte da tradição. Quebre as caixas e junte as peças.', 'Use ervas só com orientação de um adulto.', 'Antes de tomar um chá novo, devemos...', 'Perguntar a um adulto', 'Experimentar tudo', 'Dar a um bicho'],
      ['Capela de pedra', 'A capela de pedra tem mais de cem anos. Quebre o gelo e junte as peças.', 'Prédios antigos contam a história do lugar.', 'Prédios antigos devem ser...', 'Cuidados e preservados', 'Pichados', 'Derrubados'],
      ['Viveiro de samambaias', 'Samambaias gostam de sombra e umidade. Solte as correntes e junte as peças.', 'Plantas ajudam a limpar o ar.', 'As plantas ajudam a...', 'Limpar o ar', 'Sujar o ar', 'Secar o solo']
    ] },
  { nome: 'Mangue de Paripueira', tema: 'Manguezal, canoas, ostras e aves', ceu: ['#4fb0e8', '#d8f5d0'], host: 'pescador',
    ent: ['o Mangue de Paripueira', 'O manguezal é berçário do mar: caranguejos, peixes e aves vivem entre as raízes.', 'Vamos proteger o mangue!'],
    cap: ['Mangue de Paripueira', 'O mangue é berçário de muitos bichos do mar.', 'Palafitas, canoas, ostras e observação de aves', 'O mangue foi lembrado e protegido.', 'A foz do rio vem a seguir.'],
    film: ['A serra ficou protegida e o Troll da Queimada se desfez em fumaça.', 'O mapa desceu até o mar: raízes de mangue e águas calmas.', 'A jangada deslizou devagar entre as raízes, sem fazer barulho.', 'Um pescador sussurrou: "Aqui nasce a vida do mar. Cuidado onde pisam!"'],
    fases: [
      ['Casa sobre palafitas', 'As palafitas seguram a casa acima da maré. Junte as peças e firme as estacas.', 'Casas na beira da água precisam de cuidado com o lixo.', 'Casa de palafita fica...', 'Sobre estacas na água', 'No fundo do mar', 'Sobre as nuvens'],
      ['Cabana do catador', 'O catador de caranguejo conhece a hora da maré. Quebre as caixas e junte as peças.', 'Respeitar o defeso do caranguejo protege a espécie.', 'Defeso é...', 'Período sem pesca para o bicho se reproduzir', 'Uma festa', 'Um tipo de peixe'],
      ['Cais das canoas', 'As canoas levam pescadores pelo rio. Solte as correntes e junte as peças.', 'Canoa é um barco leve e antigo.', 'A canoa é movida a...', 'Remo ou vela', 'Foguete', 'Trem'],
      ['Estação de pesquisa', 'Cientistas medem a água e contam os bichos. Quebre o gelo e junte as peças.', 'Pesquisar ajuda a proteger o mangue.', 'Cientistas no mangue ajudam a...', 'Entender e proteger', 'Sujar', 'Afugentar'],
      ['Criadouro de ostras', 'Ostras filtram a água e viram alimento. Junte as peças e limpe os cestos.', 'Ostras limpam a água ao filtrá-la.', 'Ostras ajudam a...', 'Limpar a água', 'Sujar a água', 'Aquecer'],
      ['Torre de aves', 'Garças e guarás passam por aqui. Junte as peças e observe em silêncio.', 'Observe as aves de longe.', 'Para ver aves sem assustar...', 'Ficar em silêncio e longe', 'Gritar', 'Correr'],
      ['Barraco do pescador', 'O pescador guarda a rede e os apetrechos no barraco. Solte as correntes e junte as peças.', 'Quem vive do mar depende do mar limpo.', 'Para o pescador, mar limpo significa...', 'Mais peixe e mais renda', 'Menos peixe', 'Nada'],
      ['Viveiro de mudas de mangue', 'Mudas de mangue replantam as margens. Quebre as caixas e junte as peças.', 'Raízes de mangue seguram a terra.', 'O mangue protege a margem porque...', 'Suas raízes seguram a terra', 'Cai fácil', 'Tem espinhos'],
      ['Quiosque do píer', 'O quiosque vende lanche e dá sombra. Quebre o gelo e junte as peças.', 'Leve sempre a sua sacola de lixo.', 'No píer, o lixo vai...', 'Para a lixeira', 'Para a água', 'Para o mangue'],
      ['Pavilhão de educação ambiental', 'Aqui crianças aprendem sobre o mangue. Solte as correntes e junte as peças.', 'Aprender é o primeiro passo para cuidar.', 'Educação ambiental ensina a...', 'Cuidar da natureza', 'Poluir', 'Ignorar']
    ] },
  { nome: 'Barra do Sucatinga', tema: 'Foz do rio, canoas, balsa e mercado de peixe', ceu: ['#3aa7f4', '#ffe3a8'], host: 'tico',
    ent: ['a Barra do Sucatinga', 'Aqui o rio encontra o mar. A água doce e a salgada se misturam e a pesca anda forte.', 'Vamos ver como a foz alimenta a cidade!'],
    cap: ['Barra do Sucatinga', 'Na barra, rio e mar se encontram.', 'Mercado, canoas, balsa e farol da foz', 'A turma aprendeu o caminho da água.', 'Beberibe antiga é o próximo destino.'],
    film: ['O mangue ficou limpo e o Troll do Óleo desapareceu.', 'O mapa mostrou uma foz de rio, com água doce encontrando o mar.', 'Tico foi à proa e avisou: "Cuidado com o banco de areia!"', 'No cais, uma balsa pequena já esperava: "Venham ver a barra!"'],
    fases: [
      ['Mercado de peixe da foz', 'Peixe fresco chega direto do barco. Junte as peças e abra as caixas de gelo.', 'Peixe precisa ficar gelado.', 'O peixe fica no gelo para...', 'Não estragar', 'Ficar mais pesado', 'Mudar de cor'],
      ['Estaleiro de canoas', 'Canoas são feitas de madeira à mão. Quebre as caixas e junte as peças.', 'Madeira de manejo ajuda a proteger a mata.', 'Usar madeira certificada ajuda...', 'A proteger a mata', 'A queimar florestas', 'Em nada'],
      ['Cais da balsa', 'A balsa leva pessoas de um lado ao outro do rio. Solte as correntes e junte as peças.', 'Na balsa, use sempre colete.', 'Na balsa, a segurança pede...', 'Colete e atenção', 'Correr', 'Pular na água'],
      ['Varal de redes', 'As redes secam ao sol no varal. Junte as peças e estique as redes.', 'Rede seca dura mais.', 'Secar a rede ajuda a...', 'Durar mais', 'Estragar', 'Apodrecer'],
      ['Bar do banco de areia', 'No banco de areia o bar aparece na maré baixa. Quebre o gelo e junte as peças.', 'Maré sobe: fique de olho na hora.', 'Na maré cheia, o banco de areia...', 'Fica coberto pela água', 'Cresce', 'Vira montanha'],
      ['Casa de pedra da ponte', 'Quem passava pela ponte parava na casa de pedra. Quebre as caixas e junte as peças.', 'Casas antigas guardam a história.', 'Casa de pedra antiga é...', 'Patrimônio a preservar', 'Lixo', 'Perigo'],
      ['Restaurante de caranguejo', 'Caranguejo fresco da região, só na época certa. Solte as correntes e junte as peças.', 'Respeite o defeso do caranguejo.', 'Respeitar o defeso é...', 'Cuidar da espécie', 'Besteira', 'Perigoso'],
      ['Oficina de jangadas', 'Uma jangada nova nasce em muitos dias de trabalho. Junte as peças e lixe a madeira.', 'Saber fazer jangada é tradição.', 'Tradição é o que...', 'Passa de geração em geração', 'Acaba amanhã', 'Ninguém sabe'],
      ['Farol da foz', 'O farol da barra guia quem chega do mar. Quebre o gelo e junte as peças.', 'Sinais de luz ajudam na navegação.', 'O farol ajuda...', 'Os barcos a se orientar', 'A esquentar', 'A pescar'],
      ['Associação dos pescadores', 'Na associação os pescadores decidem juntos. Solte as correntes e junte as peças.', 'Unidos, os pescadores têm mais força.', 'Associação é...', 'Um grupo que decide junto', 'Um barco', 'Uma festa']
    ] },
  { nome: 'Beberibe Antiga', tema: 'Igreja, mercado, estação e coreto', ceu: ['#f0b070', '#ffe9c8'], host: 'conselheira',
    ent: ['a Beberibe Antiga', 'O centro histórico guarda igreja, prefeitura, mercado e estação. Cada prédio conta um pedaço do passado.', 'Vamos escutar o que as paredes têm a dizer!'],
    cap: ['Beberibe Antiga', 'O centro antigo guarda a memória da cidade.', 'Igreja, mercado, museu, estação e coreto', 'A memória da cidade foi cuidada.', 'A educação é o próximo passo.'],
    film: ['A foz ficou limpa e o Troll do Entulho foi vencido.', 'O mapa rodou e mostrou ruas antigas, de pedra e coreto.', 'A conselheira acenou do cais: "Aqui a história mora nas paredes!"', 'A jangada encostou e a turma ouviu o sino da igreja ao longe.'],
    fases: [
      ['Igreja colonial', 'A igreja é o prédio mais antigo da praça. Junte as peças e acenda as velas.', 'Prédios históricos merecem respeito.', 'Prédio histórico deve ser...', 'Cuidado e visitado com respeito', 'Pichado', 'Derrubado'],
      ['Prefeitura antiga', 'A prefeitura antiga guarda documentos da cidade. Quebre as caixas e junte as peças.', 'Documentos antigos contam a história.', 'Documentos antigos servem para...', 'Saber o passado', 'Fazer fogueira', 'Nada'],
      ['Mercado antigo', 'O mercado reúne gente, frutas e conversa. Solte as correntes e junte as peças.', 'Mercado é lugar de convivência.', 'No mercado, o importante é...', 'Respeitar vendedores e clientes', 'Empurrar', 'Gritar'],
      ['Padaria', 'O cheiro de pão quentinho acorda a rua. Quebre o gelo e junte as peças.', 'Pão sem desperdício: aproveite as sobras.', 'Para evitar desperdício, devemos...', 'Aproveitar as sobras', 'Jogar fora', 'Pisar no pão'],
      ['Farmácia', 'A farmácia vende remédio com receita. Junte as peças e arrume as prateleiras.', 'Só tome remédio com orientação de um adulto ou médico.', 'Remédio deve ser usado...', 'Com orientação médica', 'À vontade', 'Como bala'],
      ['Museu de história', 'O museu guarda objetos antigos. Quebre as caixas e junte as peças.', 'Museu é lugar de aprender o passado.', 'Museu serve para...', 'Conhecer a história', 'Esconder coisas', 'Vender'],
      ['Estação de trem', 'A estação antiga lembra o tempo dos trens. Solte as correntes e junte as peças.', 'Perto dos trilhos, tenha muito cuidado.', 'Perto de trilhos, devemos...', 'Ficar longe', 'Brincar', 'Atravessar correndo'],
      ['Torre do relógio', 'O relógio marca as horas da praça. Quebre o gelo e junte as peças.', 'Chegar na hora é respeito pelo outro.', 'Pontualidade é...', 'Respeitar o tempo dos outros', 'Chato', 'Impossível'],
      ['Coreto', 'No coreto, a banda toca nas festas. Junte as peças e afine os instrumentos.', 'Música junta as pessoas.', 'A música ajuda a...', 'Juntar as pessoas', 'Afastar', 'Calar'],
      ['Biblioteca colonial', 'Livros de muitas épocas dormem nas prateleiras. Solte as correntes e junte as peças.', 'Ler abre portas.', 'Ler livros ajuda a...', 'Aprender e imaginar', 'Dormir mal', 'Esquecer']
    ] },
  { nome: 'Distrito da Educação', tema: 'Escola, biblioteca, ciência e esporte', ceu: ['#3aa7f4', '#d8ecff'], host: 'cantadeli',
    ent: ['o Distrito da Educação', 'Aqui ficam escolas, biblioteca e laboratório. Estudar é o jeito mais forte de proteger a memória.', 'Vamos estudar e ensinar também!'],
    cap: ['Distrito da Educação', 'Aqui a escola é a casa do saber.', 'Escola, biblioteca, laboratório, quadra e horta', 'A turma aprendeu que estudar é um direito e um poder.', 'A cultura vem em seguida.'],
    film: ['A memória da cidade foi protegida e o Troll da Ignorância ficou sem força.', 'O mapa mostrou prédios cheios de janelas e de livros: o Distrito da Educação.', 'Orientador Cantadeli apareceu com uma prancheta e um sorriso enorme.', '"Aqui cada pergunta é bem-vinda!", disse ele, abrindo os braços.'],
    fases: [
      ['Escola fundamental', 'A escola é lugar de aprender e de conviver. Junte as peças e toque o sino.', 'Respeito é a base da convivência na escola.', 'Na escola, a convivência pede...', 'Respeito e gentileza', 'Zoeira que machuca', 'Bagunça'],
      ['Biblioteca', 'Na biblioteca, qualquer pessoa pode ler. Quebre as caixas e junte as peças.', 'Devolva o livro no prazo.', 'Livro emprestado deve...', 'Voltar no prazo', 'Ficar para sempre', 'Ser riscado'],
      ['Laboratório de ciências', 'Experimentos mostram como o mundo funciona. Solte as correntes e junte as peças.', 'Siga as regras de segurança no laboratório.', 'No laboratório, devemos...', 'Seguir as regras de segurança', 'Provar tudo', 'Correr'],
      ['Sala de informática', 'Computadores ajudam a pesquisar e criar. Quebre o gelo e junte as peças.', 'Na internet, não compartilhe dados pessoais.', 'Na internet, não devemos compartilhar...', 'Senha e dados pessoais', 'Piadas', 'Fotos de paisagem'],
      ['Quadra de esportes', 'No esporte a gente aprende a jogar junto. Junte as peças e marque o ponto.', 'Ganhar ou perder, cumprimente.', 'Depois do jogo, o certo é...', 'Cumprimentar o adversário', 'Brigar', 'Zombar'],
      ['Refeitório', 'A merenda faz parte da aprendizagem. Quebre as caixas e junte as peças.', 'Comida não se joga fora.', 'Sobras do prato devem ser...', 'Evitadas, servindo só o que vai comer', 'Jogadas', 'Escondidas'],
      ['Horta da escola', 'A horta ensina a plantar e a cuidar. Solte as correntes e junte as peças.', 'Compostagem transforma sobra em adubo.', 'Cascas de legumes podem virar...', 'Adubo', 'Veneno', 'Plástico'],
      ['Ateliê de artes', 'Pintar e criar solta a imaginação. Quebre o gelo e junte as peças.', 'Cada pessoa tem um jeito de criar.', 'A arte ajuda a...', 'Expressar sentimentos', 'Esconder emoções', 'Atrapalhar'],
      ['Auditório', 'No auditório acontecem peças, palestras e feiras. Junte as peças e abra o palco.', 'Ouvir com atenção também é respeitar.', 'Numa apresentação, o público deve...', 'Ouvir em silêncio e aplaudir', 'Conversar alto', 'Sair correndo'],
      ['Bicicletário', 'Ir de bicicleta é saudável e não polui. Solte as correntes e junte as peças.', 'Capacete protege a cabeça.', 'Ao andar de bicicleta, devemos usar...', 'Capacete', 'Chapéu de palha', 'Nada']
    ] },
  { nome: 'Distrito da Cultura', tema: 'Música, festa junina, teatro e artesanato', ceu: ['#ff9a5a', '#ffe0a8'], host: 'rendeira',
    ent: ['o Distrito da Cultura', 'Aqui moram samba, forró, capoeira e festa junina. Cultura é o jeito de um povo contar quem é.', 'Vamos cantar, dançar e respeitar todas as culturas!'],
    cap: ['Distrito da Cultura', 'Cada festa conta um pedaço de quem somos.', 'Palcos, forró, capoeira, teatro e murais', 'A turma aprendeu a valorizar cada cultura.', 'O porto fica logo adiante.'],
    film: ['A escola ficou aberta e o Troll do Desânimo ainda não tinha chegado.', 'O mapa se encheu de cores e de tambores: o Distrito da Cultura.', 'A turma ouviu zabumba, sanfona e triângulo antes mesmo de atracar.', 'Uma rendeira mostrou fitas coloridas: "Aqui ninguém fica de fora da festa!"'],
    fases: [
      ['Palco de samba', 'O samba nasceu da mistura de muitos povos. Junte as peças e afine os tambores.', 'Cultura é feita por todas as pessoas.', 'O samba é...', 'Patrimônio cultural brasileiro', 'Um tipo de peixe', 'Uma comida'],
      ['Salão de forró', 'Sanfona, zabumba e triângulo fazem o forró. Quebre as caixas e junte as peças.', 'Dançar junto é conviver.', 'O forró é típico da região...', 'Nordeste', 'Sul', 'Polo Norte'],
      ['Pavilhão de capoeira', 'Capoeira é luta, dança e música. Solte as correntes e junte as peças.', 'Capoeira nasceu da resistência de pessoas escravizadas.', 'Capoeira é...', 'Luta, dança e música', 'Só um esporte', 'Um prato'],
      ['Feira de artesanato', 'Cada peça é feita à mão, com carinho. Quebre o gelo e junte as peças.', 'Valorizar o artesão é valorizar a cultura.', 'Comprar do artesão ajuda...', 'A manter a tradição viva', 'A acabar com ela', 'Ninguém'],
      ['Teatro', 'No teatro a gente conta histórias com o corpo e a voz. Junte as peças e abra as cortinas.', 'Plateia respeitosa desliga o celular.', 'No teatro, devemos...', 'Ficar em silêncio e atentos', 'Gritar', 'Usar o celular'],
      ['Casa dos murais', 'Os murais mostram Beberibe em cores. Solte as correntes e junte as peças.', 'Arte de rua se faz só onde é permitido.', 'Pintar muros é arte quando...', 'Há permissão', 'Sem avisar', 'Em casa alheia'],
      ['Escola de música', 'Violão, tambor e violino ensinam a ouvir. Quebre as caixas e junte as peças.', 'Tocar em grupo é ouvir os outros.', 'Tocar em grupo ensina a...', 'Escutar e cooperar', 'Competir sempre', 'Tocar mais alto'],
      ['Cinema', 'O cinema da comunidade mostra filmes feitos na região. Quebre o gelo e junte as peças.', 'No cinema, respeite a classificação indicativa.', 'Classificação indicativa serve para...', 'Indicar a idade adequada', 'Enfeitar', 'Atrapalhar'],
      ['Palco da festa junina', 'Fogueira, quadrilha e milho: a festa junina é de todos. Solte as correntes e junte as peças.', 'Fogos e fogueira só com adultos por perto.', 'Fogueira de festa junina exige...', 'Adulto por perto e segurança', 'Crianças sozinhas', 'Gasolina'],
      ['Centro de cultura', 'Aqui cabem oficinas, bibliotecas e exposições. Quebre as caixas e junte as peças.', 'A cultura é de todos e para todos.', 'Um centro de cultura é...', 'Um espaço aberto à comunidade', 'Uma fábrica', 'Um clube fechado']
    ] },
  { nome: 'Porto e Mercado do Peixe', tema: 'Leilão de peixe, gelo, estaleiro e farol', ceu: ['#3aa7f4', '#cfe8ff'], host: 'henrique',
    ent: ['o Porto e o Mercado do Peixe', 'No porto, o peixe chega, é leiloado, vai para o gelo e abastece restaurantes e mercados.', 'Vamos entender o caminho do peixe!'],
    cap: ['Porto e Mercado do Peixe', 'O porto é onde o mar vira comida na mesa.', 'Leilão, gelo, estaleiro, redes e cais', 'A turma aprendeu o caminho do peixe.', 'O Morro do Tesouro está perto.'],
    film: ['As cores da cultura ficaram vivas e o Troll do Desânimo fugiu.', 'O mapa se inclinou rumo ao porto, cheio de barcos e redes.', 'Henrique explicou, com a câmera na mão, como o peixe vai do barco à mesa.', 'No cais, um capitão acenou: "Venham ver o leilão!"'],
    fases: [
      ['Leilão de peixe', 'No leilão, o peixe é vendido pelo melhor preço. Junte as peças e abra as caixas.', 'Preço justo vale para quem pesca e para quem compra.', 'Preço justo é aquele que...', 'Respeita quem pesca e quem compra', 'Só ajuda um lado', 'Não existe'],
      ['Fábrica de gelo', 'O gelo mantém o peixe fresco até chegar à mesa. Quebre o gelo e junte as peças.', 'Gelo evita que o peixe estrague.', 'O gelo no peixe serve para...', 'Conservar', 'Dar sabor', 'Pintar'],
      ['Galpão dos pescadores', 'No galpão, os pescadores guardam os equipamentos. Solte as correntes e junte as peças.', 'Equipamento guardado dura mais.', 'Guardar bem o equipamento ajuda a...', 'Durar mais', 'Estragar', 'Sumir'],
      ['Restaurante de frutos do mar', 'O restaurante serve peixe e camarão. Junte as peças e atenda as mesas.', 'Peça só o que vai comer.', 'Para evitar desperdício, devemos...', 'Pedir só o que vamos comer', 'Pedir muito', 'Jogar fora'],
      ['Estaleiro', 'O estaleiro constrói e conserta barcos. Quebre as caixas e junte as peças.', 'Segurança em primeiro lugar nas oficinas.', 'No estaleiro, devemos usar...', 'Equipamento de proteção', 'Chinelo', 'Nada'],
      ['Casa das redes', 'Aqui as redes são costuradas à mão. Quebre o gelo e junte as peças.', 'Rede bem cuidada pesca sem machucar.', 'Redes certas protegem...', 'Peixes pequenos e outros animais', 'Só o fundo do mar', 'Nada'],
      ['Torre do porto', 'A torre orienta quem entra e sai do porto. Solte as correntes e junte as peças.', 'Radar e bandeiras ajudam na navegação.', 'A torre do porto serve para...', 'Orientar os barcos', 'Esconder o mar', 'Pescar'],
      ['Cais de combustível', 'O combustível é guardado e usado com cuidado. Quebre as caixas e junte as peças.', 'Combustível derramado polui o mar.', 'Combustível no mar causa...', 'Poluição', 'Mais peixes', 'Ondas'],
      ['Barraca de peixe', 'Peixe fresquinho direto do barco. Junte as peças e arrume as caixas.', 'Olhos brilhantes: sinal de peixe fresco.', 'Peixe fresco tem...', 'Olhos brilhantes e cheiro de mar', 'Cheiro forte', 'Olhos opacos'],
      ['Abrigo das jangadas', 'Aqui as jangadas descansam à sombra. Solte as correntes e junte as peças.', 'A jangada é patrimônio do litoral.', 'A jangada é símbolo de...', 'Tradição e trabalho', 'Moda', 'Tempo ruim']
    ] },
  { nome: 'Morro do Tesouro', tema: 'Exploradores, tesouro, cavernas e bússola', ceu: ['#6a4bd8', '#ffd98a'], host: 'zefa',
    ent: ['o Morro do Tesouro', 'No alto do morro mora o último segredo do mapa: o Búzio de Ouro, escondido por uma caverna de cristais.', 'Vamos juntar tudo o que aprendemos!'],
    cap: ['Morro do Tesouro', 'O último capítulo: a turma toda reúne tudo o que aprendeu.', 'Mapas, caverna, bússola, tesouro e o Grande Troll', 'O Búzio de Ouro foi encontrado.', 'Agora é abrir o Álbum e cumprir as missões.'],
    film: ['O porto ficou em ordem e o Troll da Pesca Predatória foi vencido.', 'O mapa mostrou um X dourado no alto de um morro: o fim do caminho.', 'Vovó Zefa entregou a garrafa à turma: "Agora é com vocês, meus filhos."', 'A jangada subiu o último rio, e a lanterna dourada acendeu lá em cima.'],
    fases: [
      ['Cabana dos exploradores', 'Exploradores guardam mapas e lanternas na cabana. Junte as peças e arrume o canto.', 'Explorar também é cuidar do lugar.', 'Um bom explorador...', 'Respeita e cuida do lugar', 'Quebra tudo', 'Leva embora'],
      ['Tenda dos mapas', 'Mapas mostram onde estamos e para onde ir. Quebre as caixas e junte as peças.', 'Mapas ajudam a nos localizar.', 'Um mapa serve para...', 'Mostrar caminhos e lugares', 'Enfeitar', 'Assustar'],
      ['Museu do tesouro', 'O museu guarda objetos preciosos de Beberibe. Solte as correntes e junte as peças.', 'Tesouro de verdade é a memória do lugar.', 'O maior tesouro de um lugar é...', 'Sua história e sua gente', 'O dinheiro', 'O lixo'],
      ['Portão de pedra', 'O portão antigo marca a entrada do morro. Quebre o gelo e junte as peças.', 'Marcos antigos devem ser preservados.', 'Marcos antigos devem ser...', 'Preservados', 'Pichados', 'Roubados'],
      ['Estátua guardiã', 'A estátua guarda o caminho do tesouro. Junte as peças e acenda a gema.', 'Todo guardião cuida do que é de todos.', 'Um guardião...', 'Cuida do que é de todos', 'Só cuida do que é seu', 'Foge'],
      ['Acampamento', 'À noite, a fogueira reúne os exploradores. Quebre as caixas e junte as peças.', 'Apague a fogueira antes de ir embora.', 'Ao sair do acampamento, a fogueira deve...', 'Estar bem apagada', 'Ficar acesa', 'Ser deixada à toa'],
      ['Santuário da caverna', 'A caverna tem cristais que brilham. Solte as correntes e junte as peças.', 'Cavernas são frágeis: não quebre os cristais.', 'Numa caverna, devemos...', 'Não quebrar nem levar nada', 'Colher cristais', 'Riscar as paredes'],
      ['Monumento da bússola', 'A bússola sempre aponta o norte. Quebre o gelo e junte as peças.', 'A bússola funciona com o campo magnético da Terra.', 'A bússola aponta para...', 'O norte', 'O mar', 'O sol'],
      ['Torre da lanterna dourada', 'A lanterna ilumina o caminho no escuro. Junte as peças e suba a escada.', 'Luz é segurança, mas gasta energia: apague quando não precisar.', 'Para economizar energia, devemos...', 'Apagar a luz quando sair', 'Deixar tudo ligado', 'Quebrar a lâmpada'],
      ['Cofre do tesouro', 'O cofre guarda as moedas e as joias do morro. Solte as correntes e junte as peças.', 'O verdadeiro tesouro é o que aprendemos juntos.', 'O que a turma ganhou nessa aventura?', 'Conhecimento e amizade', 'Só moedas', 'Nada']
    ] }
];

/* Monta as ilhas novas dentro de levels.js (chamado logo depois das fases extras). Cada fase copia a estrutura (tabuleiro, metas e obstáculos) de uma fase
   das ilhas 1 a 6 e recebe nome, texto, dica e pergunta próprios. A última fase de cada ilha (a ponte) vira chefe em bosses.js. */
window.RR_NOVAS_APLICAR = function (c) {
  const { ILHAS, FASES, QTD, INICIO } = c;
  const F = '11111111';
  /* formas de tabuleiro (as 6 primeiras já existiam) */
  const MASKS = [
    [F, F, F, F, F, F, F, F],
    ['01111110', F, F, F, F, F, F, '01111110'],
    ['00111100', '01111110', F, F, F, F, '01111110', '00111100'],
    [F, '10011001', F, F, F, F, '10011001', F],
    ['00011000', '00111100', '01111110', F, F, '01111110', '00111100', '00011000'],
    ['01100110', F, F, F, F, '01111110', '00111100', '00011000'],
    ['11100111', '11100111', F, F, F, F, '11100111', '11100111'],
    ['00011000', '00011000', F, F, F, F, '00011000', '00011000'],            // cruz
    ['11000011', '11100111', '01111110', '00111100', '00111100', '01111110', '11100111', '11000011'], // ampulheta
    ['11111111', '10000001', '10111101', '10111101', '10111101', '10111101', '10000001', '11111111'].map(r => r.replace(/0/g, '1')), // cheio (reserva)
    [F, '11111111', '01111110', '00111100', '00111100', '01111110', F, F],
    ['10000001', '11000011', '11100111', F, F, '11100111', '11000011', '10000001'],  // losango largo
    ['00111100', F, F, '11000011', '11000011', F, F, '00111100'],               // anel
    ['11011011', F, '01111110', F, F, '01111110', F, '11011011']
  ];
  /* cada ilha tem uma "assinatura": quais obstáculos usa, e em que ordem aparecem como meta */
  const ASSINA = [
    ['c', 'g'], ['g', 'c'], ['c', 'p'], ['g', 'p'], ['k', 'c'], ['c', 'g', 'k'], ['p', 'k'],
    ['g', 'k'], ['c', 'p', 'g'], ['k', 'p'], ['c', 'k', 'g'], ['p', 'g', 'c'], ['g', 'c', 'k', 'p'], ['c', 'g', 'k', 'p']
  ];
  const META = { c: { t: 'caixa' }, g: { t: 'gelo' }, k: { t: 'corrente' }, p: { t: 'celular' } };
  const rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  /* padrões de colocação: cada um devolve uma lista de [linha, coluna] */
  const PAD = [
    (r) => [2, 3, 4, 5].flatMap(rw => [[rw, 0], [rw, 7]]).concat([[3, 3], [3, 4], [4, 3], [4, 4]]),        // laterais + centro
    (r) => { const o = []; for (let c = 1; c < 7; c++) { o.push([3, c]); } return o; },                     // faixa central
    (r) => { const o = []; for (let q = 0; q < 8; q++) { o.push([1 + (q % 6), q]); } return o; },            // diagonal
    (r) => { const o = []; for (let q = 0; q < 8; q++) { o.push([6 - (q % 6), q]); } return o; },            // outra diagonal
    (r) => { const o = []; for (let rw = 2; rw <= 5; rw++) { o.push([rw, 2], [rw, 5]); } return o; },          // duas colunas
    (r) => { const o = []; for (let rw = 1; rw <= 6; rw++) for (let c = 0; c < 8; c++) if ((rw + c) % 3 === 0) o.push([rw, c]); return o; }, // xadrez espaçado
    (r) => { const o = []; for (let c = 0; c < 8; c++) { o.push([1, c], [6, c]); } return o; },               // moldura em cima e embaixo
    (r) => { const o = []; for (let rw = 1; rw <= 6; rw++) for (let c = 0; c < 8; c++) if (r() < .22) o.push([rw, c]); return o; }, // salpicado
    (r) => [[2, 2], [2, 5], [3, 3], [3, 4], [4, 3], [4, 4], [5, 2], [5, 5]],                                 // X pequeno
    (r) => { const o = []; for (let c = 0; c < 8; c++) { o.push([2, c]); if (c % 2 === 0) o.push([5, c]); } return o; } // duas faixas
  ];
  window.RR_NOVAS.forEach((N, k) => {
    const ilha = ILHAS.length, ini = FASES.length, sig = ASSINA[k % ASSINA.length];
    ILHAS.push({ nome: N.nome, tema: N.tema, ceu: N.ceu, cons: [] });
    N.fases.slice(0, 9).forEach((e, j) => {
      const r = rng(104729 * (k + 2) + 977 * (j + 3)), mask = MASKS[(k * 5 + j * 3 + (j > 4 ? 1 : 0)) % MASKS.length];
      const forte = j % 3 === 2, ob = sig[(j + (j > 5 ? 1 : 0)) % sig.length], ob2 = sig[(j + 1) % sig.length];
      const grid = Array.from({ length: 8 }, () => '........'.split(''));
      const pega = (lista, ch, max) => { let n = 0; for (const [rw, cl] of lista) { if (n >= max) break; if (mask[rw] && mask[rw][cl] === '1' && grid[rw][cl] === '.') { grid[rw][cl] = ch; n++; } } return n; };
      const base = PAD[(k * 3 + j * 7) % PAD.length](r);
      let q1 = pega(base, ob, 6 + Math.floor(k / 4) + j % 3);
      if (forte || j > 6) pega(PAD[(k + j * 5 + 2) % PAD.length](r), ob2, 3 + (j > 6 ? 2 : 0) + Math.floor(k / 6));
      if (!q1) q1 = pega(PAD[7](r), ob, 8);
      const metas = [META[ob]];
      if (forte && ob2 !== ob) metas.push(META[ob2]);
      const nc = 5;
      metas.push({ t: 'cor', c: (k + j) % 5, n: 8 + Math.floor(j * .6) + Math.floor(k / 4) }); if (forte && j > 4) metas.push({ t: 'cor', c: (k + j + 2) % 5, n: 8 + Math.floor(j / 2) + Math.floor(k / 4) });
      FASES.push({ nome: e[0], cores: nc, moves: 42 + Math.floor(j / 2) + Math.floor(k / 3) + (forte ? 1 : 0) - (j > 6 ? 2 : 0), mask, obs: grid.map(a => a.join('')), goals: metas,
        txt: e[1], dica: e[2], perg: [e[3], [e[4], e[5], e[6]]], nova: true, extra: false, cons20: 'i' + String(ilha + 1).padStart(2, '0') + '-' + String(j + 1).padStart(2, '0') });
    });
    const b = JSON.parse(JSON.stringify(FASES.find(f => f.troll))); b.nome = 'Ponte Dourada de ' + N.nome; b.nova = true; b.extra = false; FASES.push(b);
    QTD.push(10); INICIO.push(ini);
  });
  FASES.forEach((f, i) => { f.id = i; });
};
