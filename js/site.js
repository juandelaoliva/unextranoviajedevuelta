// Un extraño viaje de vuelta
// Cambia textos según la fecha, sin tocar el HTML a mano:
// - [data-estreno]: a partir de esa fecha, cada hijo con data-despues cambia su texto
//   (p. ej. «Hacer pre-save» pasa a «Escuchar»).
// - [data-hasta]: el bloque se oculta cuando pasa esa fecha (p. ej. un concierto).
// Para probar otra fecha: añade ?fecha=2026-12-24 a la dirección.

(function () {
  var prueba = new URLSearchParams(window.location.search).get("fecha");
  var ahora = prueba ? Date.parse(prueba) : Date.now();
  if (Number.isNaN(ahora)) ahora = Date.now();

  document.querySelectorAll("[data-estreno]").forEach(function (bloque) {
    if (ahora < Date.parse(bloque.dataset.estreno)) return;
    bloque.querySelectorAll("[data-despues]").forEach(function (el) {
      el.textContent = el.dataset.despues;
    });
  });

  document.querySelectorAll("[data-hasta]").forEach(function (bloque) {
    if (ahora > Date.parse(bloque.dataset.hasta)) bloque.hidden = true;
  });
})();
