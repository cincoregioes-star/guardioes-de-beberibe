/* =====================================================================
   REINO DO RESPEITO · INIMIGOS E COMPORTAMENTOS
   Cada inimigo tem um comportamento próprio. A lógica de peças fica em core.js;
   aqui ficam o catálogo, as fases de combate dos chefes (muda conforme a energia) e as falas.
   ===================================================================== */
(function (root) {
  /* catálogo: aparece na aba "Inimigos" da tela de Prêmios (cada um é revelado na primeira vez que aparece) */
  const CATALOGO = [
    { id: 'troll', nome: 'Troll do Esquecimento', img: 'personagens/troll-corpo', comp: ['Ataque: a cada poucas jogadas, lança caixas sobre o tabuleiro.', 'Defesa: peças da cor do ponto fraco causam dano em dobro.', 'Reação: quando perde energia, muda de comportamento (3 fases de combate).'], dica: 'Concentre as combinações na cor do ponto fraco e use reforços no começo da luta.' },
    { id: 'trolinho', nome: 'Trolinhos', img: 'personagens/trolinho', comp: ['Fuga: tentam escapar com a última fofoca.', 'Reação a obstáculos: se dividem quando o Troll Gigante é atingido.'], dica: 'Quebre os filhotes antes que se espalhem.' },
    { id: 'gigante', nome: 'Troll Gigante', img: 'ui/troll-gigante', comp: ['Defesa: aguenta vários golpes.', 'Reação: a cada golpe se divide em trolls menores.'], dica: 'Ataque pelas bordas e use foguetes e dinamites.' },
    { id: 'celular', nome: 'Celulares da Fofoca', img: 'obstaculos/celular1', comp: ['Perseguição: se espalham pelas colunas.', 'Se passarem 3 jogadas sem quebrar nenhum, se multiplicam.'], dica: 'Quebre os celulares combinando peças ao lado deles.' },
    { id: 'torre', nome: 'Torres da Fofoca', img: 'obstaculos/caixa2', comp: ['Defesa: protegem amigos presos, uma torre à frente da outra.', 'Cada combinação lança um foguete na torre da coluna.'], dica: 'Faça combinações nas colunas das torres.' },
    { id: 'gelo', nome: 'Gelo do Medo', img: 'obstaculos/gelo3', comp: ['Defesa: congela peças e aguenta 3 batidas.', 'Quebra com combinações ao lado.'], dica: 'Combine peças ao lado dos blocos para quebrar o gelo.' },
    { id: 'corrente', nome: 'Correntes da Exclusão', img: 'obstaculos/corrente', comp: ['Prendem peças e impedem a troca.', 'Se soltam quando a peça presa participa de uma combinação.'], dica: 'Combine as peças presas para libertá-las.' }
  ];
  /* fases de combate do chefe, conforme a energia que ainda resta (1 cheia, 2 abaixo de 66%, 3 abaixo de 33%) */
  const FASES_CHEFE = [
    { fase: 1, ate: 1.01, fala: '', cor: '' },
    { fase: 2, ate: .66, fala: 'O Troll ficou furioso! A música acelera.', cor: 'hue-rotate(-20deg) saturate(1.25)' },
    { fase: 3, ate: .33, fala: 'Última fase da batalha! O Troll está desesperado!', cor: 'hue-rotate(-45deg) saturate(1.6) brightness(1.1)' }
  ];
  const faseDoChefe = pct => pct <= .33 ? 3 : pct <= .66 ? 2 : 1;
  /* chefes que ficam mais agressivos na fase 3 de combate (lançam uma caixa a mais por ataque) */
  const ENFURECE = ['C1', 'C2', 49];
  const enfurece = L => ENFURECE.includes(L) || (typeof L === 'number' && root.RRFases && root.RRFases.FASES[L] && root.RRFases.FASES[L].chefeIlha !== undefined) || (typeof L === 'number' && L >= 50 && L % 10 === 9);

  root.RREnemies = { CATALOGO, FASES_CHEFE, faseDoChefe, enfurece };
})(window);
