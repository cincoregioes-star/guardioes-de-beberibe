/* Guardiões de Beberibe · quando todas as construções de uma ilha estão de pé, os amigos e o Sheldon comemoram (cena "fest0" a "fest19"). */
(function () {
  const TURMA = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim', 'sheldon'];
  const PAR = [['dandara', 'nina'], ['henrique', 'duda'], ['tico', 'joaquim'], ['nina', 'dandara'], ['duda', 'tico'], ['joaquim', 'henrique']];
  ILHAS.forEach((I, i) => {
    const fundo = 'ilha-' + (i % 6 + 1), [a, b] = PAR[i % 6], nome = I.nome;
    CENAS['fest' + i] = [
      fala(fundo, TURMA, a, `Olhem só! Todas as construções de ${nome} estão de pé!`),
      fala(fundo, TURMA, 'sheldon', 'Au! Au! Au!'),
      fala(fundo, TURMA, b, `O Sheldon concorda! Cada lugar de ${nome} agora conta a sua história. Vamos para a próxima!`)
    ];
  });
})();
