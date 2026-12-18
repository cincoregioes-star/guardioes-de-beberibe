/* Guardiões de Beberibe · um chefe diferente no fim de cada ilha.
   Carrega logo depois de levels.js e troca a última fase de cada ilha (a da ponte) por uma batalha de chefe MUITO difícil:
   muitas bombas de contagem regressiva, gelo, caixas e correntes. Sem usar os boosters (foguete, dinamite, bola, martelo...) quase ninguém passa.
   Para criar mais ilhas, basta acrescentar uma linha em BOSSES. */
(function (root) {
  const F = root.RRFases; if (!F) return;
  const MASKS = [
    ['11111111', '11111111', '11111111', '11111111', '11111111', '11111111', '11111111', '11111111'],
    ['01111110', '11111111', '11111111', '11111111', '11111111', '11111111', '11111111', '01111110'],
    ['00111100', '01111110', '11111111', '11111111', '11111111', '11111111', '01111110', '00111100']
  ];
  /* nome, subtítulo da ilha (opcional), texto da fase, dica, cor do filtro (visual do chefe) */
  const BOSSES = [
    ['Troll da Névoa Cinzenta', 'Ele apaga as cores das falésias e da areia. Use os boosters: há bombas, gelo e caixas por todo lado!', 'Peças da cor do ponto fraco machucam o chefe em dobro.', 'hue-rotate(150deg) saturate(.7) brightness(1.15)'],
    ['Troll do Descaso', 'Ele abandona praças, escolas e ruas. Quem cuida do que é de todos precisa de pressa e de ajuda dos boosters.', 'Desarme as bombas antes de atacar o chefe.', 'hue-rotate(25deg) saturate(1.2)'],
    ['Troll da Ferrugem', 'Ele enferruja o engenho e esquece quem trabalhou a terra. Quebre o gelo e as caixas e use os boosters.', 'Um foguete ou dinamite limpa várias bombas de uma vez.', 'hue-rotate(-30deg) saturate(1.4) brightness(.95)'],
    ['Troll do Lixo', 'Ele joga lixo na lagoa e nas bicas. Cada bomba que explode é uma praia suja.', 'Combine peças perto das bombas para desarmá-las.', 'hue-rotate(80deg) saturate(.9) brightness(.9)'],
    ['Troll da Tempestade', 'Ele traz vento e ressaca para o litoral. As caixas caem rápido!', 'Boosters de área ajudam a abrir espaço.', 'hue-rotate(200deg) saturate(1.3)'],
    ['Troll da Seca', 'Ele seca a terra do interior e quer que ninguém lembre da chuva. Cuidado com o tempo das bombas.', 'Quebre o gelo ao lado das combinações.', 'hue-rotate(-60deg) saturate(1.5) brightness(1.05)'],
    ['Troll do Vendaval', 'Ele sopra areia nas dunas de Parajuru e esconde as peças.', 'Use a bola para atingir as peças do ponto fraco.', 'hue-rotate(120deg) saturate(1.1)'],
    ['Troll das Redes Rasgadas', 'Ele rasga as redes e prende tudo em correntes.', 'Solte as correntes combinando as peças presas.', 'hue-rotate(260deg) saturate(1.1)'],
    ['Troll da Lama', 'Ele enche a lagoa de lama e de bombas.', 'Priorize as bombas com menos jogadas.', 'hue-rotate(-10deg) saturate(.8) brightness(.85)'],
    ['Troll da Maré Suja', 'Ele suja a praia do Diogo a cada maré.', 'Foguetes limpam uma linha inteira.', 'hue-rotate(170deg) saturate(1.4)'],
    ['Troll do Silêncio', 'Ele faz Itapeim esquecer as histórias dos mais velhos.', 'Boosters economizam jogadas preciosas.', 'hue-rotate(300deg) saturate(1)'],
    ['Troll da Praga', 'Ele espalha praga pela plantação de Forquilha.', 'Dinamites abrem caminho entre as caixas.', 'hue-rotate(60deg) saturate(1.3)'],
    ['Troll da Queimada', 'Ele solta fogo e fumaça na Serra do Felipe.', 'Não deixe nenhuma bomba chegar a zero.', 'hue-rotate(-45deg) saturate(1.8) brightness(1.05)'],
    ['Troll do Óleo', 'Ele suja o mangue de Paripueira e prende os bichos.', 'Quebre o gelo antes que ele cerque as peças.', 'hue-rotate(220deg) saturate(.9) brightness(.8)'],
    ['Troll do Entulho', 'Ele entope a barra de Sucatinga com entulho.', 'Use o martelo nas caixas mais teimosas.', 'hue-rotate(35deg) saturate(.9)'],
    ['Troll do Pó', 'Ele cobre a Beberibe antiga de poeira para ninguém lembrar dela.', 'Combinações grandes fazem peças especiais.', 'hue-rotate(15deg) saturate(.6) brightness(1.1)'],
    ['Troll da Ignorância', 'Ele quer fechar as escolas e apagar os livros.', 'Cada bomba desarmada é uma aula salva.', 'hue-rotate(190deg) saturate(1.6)'],
    ['Troll do Desânimo', 'Ele cala a música e a festa do Distrito da Cultura.', 'Foco: bombas primeiro, chefe depois.', 'hue-rotate(320deg) saturate(1.3)'],
    ['Troll da Pesca Predatória', 'Ele esvazia o mar e rasga as redes do porto.', 'Boosters juntos fazem estrago grande.', 'hue-rotate(100deg) saturate(1.5) brightness(.9)']
  ];
  const FINAL = ['Grande Troll do Esquecimento', 'O Troll quer que Beberibe esqueça suas histórias, seus lugares e sua gente. Reúna tudo o que aprendeu e todos os boosters!', 'Quem escuta o búzio escuta o mar: acerte o Búzio!', ''];
  /* gerador simples e repetível (a fase é sempre a mesma) */
  const rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  function montar(b, k, ult) {
    const r = rng(7919 * (k + 3)), mask = MASKS[k % 3];
    const nb = Math.min(10, 6 + Math.floor(k / 3)), ng = Math.min(12, 6 + Math.floor(k / 2)), nc = Math.min(12, 6 + Math.floor(k / 2)), nk = Math.min(8, 3 + Math.floor(k / 4));
    const obs = Array.from({ length: 8 }, () => '........'.split('')), livres = [];
    for (let rw = 1; rw <= 6; rw++) for (let c = 0; c < 8; c++) if (mask[rw][c] === '1') livres.push([rw, c]);
    const pega = (n, ch) => { for (let t = 0; t < n && livres.length; t++) { const j = Math.floor(r() * livres.length), [rw, c] = livres.splice(j, 1)[0]; obs[rw][c] = ch; } };
    pega(nb, 'z'); pega(ng, 'g'); pega(nc, 'c'); pega(nk, 'k');
    const moves = 21 + Math.floor(k / 5), ratio = 13 + Math.min(4, k * .25), hp = Math.round(moves * ratio / 10) * 10;
    return { nome: b[0], cores: 5, moves, mask, obs: obs.map(a => a.join('')), bcd: Math.max(6, 8 - Math.floor(k / 6)), goals: [{ t: 'troll' }, { t: 'bomba' }],
      troll: { hp, fraco: k % 5, qtd: 3 + (k > 9 ? 1 : 0), cada: 3 }, txt: b[1], dica: b[2], chefeFiltro: ult ? '' : b[3], chefeIlha: k };
  }
  F.ILHAS.forEach((I, k) => {
    const g = F.INICIO[k] + F.QTD[k] - 1, velho = F.FASES[g], ult = k === F.ILHAS.length - 1;
    const novo = montar(ult ? FINAL : (BOSSES[k] || BOSSES[k % BOSSES.length]), k, ult);
    novo.id = velho.id; if (ult) { novo.moves += 3; novo.troll.hp += 60; }
    F.FASES[g] = Object.assign(novo, { extra: false });
  });
  root.RR_BOSSES = BOSSES;
})(typeof window !== 'undefined' ? window : globalThis);
