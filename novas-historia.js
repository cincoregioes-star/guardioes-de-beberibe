/* Guardiões de Beberibe · história das ilhas 7 a 20: conversas de chegada, capítulos e filmes de transição. Os textos ficam em ilhas-novas.js (RR_NOVAS). */
(function () {
  const AMIGOS = ['dandara', 'nina', 'tico', 'henrique', 'duda', 'joaquim'];
  Object.assign(PERS, { pescador: 'pescador', rendeira: 'rendeira', vendedora: 'vendedora', conselheira: 'conselheira' });
  Object.assign(NOME_PERS, { pescador: 'Pescador', rendeira: 'Rendeira', vendedora: 'Vendedora', conselheira: 'Conselheira' });
  const OUTRO = ['dandara', 'henrique', 'nina', 'tico', 'duda', 'joaquim'];
  (window.RR_NOVAS || []).forEach((N, k) => {
    const i = 6 + k, q = N.host, fundo = 'ilha-' + (i % 6 + 1);
    const turma = AMIGOS.slice().concat(AMIGOS.includes(q) ? [] : [q]), outro = OUTRO[(i + 1) % 6];
    CENAS['dist' + i] = [fala(fundo, turma, q, 'Chegamos a ' + N.ent[0] + '! ' + N.ent[1]), fala(fundo, turma, outro === q ? 'dandara' : outro, N.ent[2])];
    CAPITULOS[i] = Object.assign(CAPITULOS[i] || {}, { titulo: N.cap[0], nome: N.cap[0], intro: N.cap[1], personagens: ['dandara', 'nina', 'tico', 'duda'], desafios: N.cap[2], recompensa: 'Figurinhas do Álbum', encerramento: N.cap[3], gancho: N.cap[4], objetivo: 'conhecer, escutar e cuidar de ' + N.nome });
  });
})();
