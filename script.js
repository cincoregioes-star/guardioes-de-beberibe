/* =====================================================================
   REINO DO RESPEITO · INICIALIZAÇÃO
   Roda por último: prepara o progresso salvo, o salvamento automático, o carregamento
   de imagens e a proteção contra erros. A lógica do jogo está em game.js.
   ===================================================================== */
(function () {
  /* progresso salvo automaticamente a cada ação (guardar) e também ao sair da página */
  RRMeta.iniciar();
  RREfx.iniciar();
  carregarSons();

  /* carrega as imagens das ilhas em segundo plano para as trocas de tela ficarem suaves */
  [1, 2, 3, 4, 5, 6, 7, 8].forEach(n => { const im = new Image(); im.src = IMG('ilhas/ilha-' + n); });

  /* aba escondida ou celular bloqueado: o som para; ao voltar, retoma */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { guardar(); pausarTudo(); }
    else if (telaAtual !== 'sAbertura') retomarTudo();
  });
  addEventListener('pagehide', guardar);

  /* se algo inesperado acontecer, o jogo avisa em vez de travar */
  let avisouErro = false;
  addEventListener('error', e => { console.error('Erro no jogo:', e.message); if (!avisouErro && typeof toast === 'function') { avisouErro = true; toast('Algo deu errado. Seu progresso está salvo.'); } });

  window.RR_VERSAO = 'aventura-1.0';
})();
