// Caravan — scripts próprios.
// Depende de jQuery + Bootstrap, carregados antes deste arquivo (com defer,
// na mesma ordem em que aparecem no HTML).

$(function () {
  // Ativa os tooltips do Bootstrap (usado em planos.html, no item "30 dias").
  // Se a página não tiver tooltip, o seletor não acha nada e não quebra.
  $('[data-toggle="tooltip"]').tooltip();

  // Carrossel da home: troca de slide a cada 5 segundos.
  // Antes era 2s — rápido demais para ler o título do destino.
  $('.carousel').carousel({
    interval: 5000
  });
});
