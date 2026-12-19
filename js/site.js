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

  // Recorrido de la portada con el scroll (ver «Recorrido» en css/site.css).
  // Los navegadores con animaciones ligadas al scroll lo hacen solo con CSS;
  // aquí solo se calcula --p para los demás.
  var portada = document.querySelector(".portada");
  var conRecorrido = document.documentElement.classList.contains("recorrido");
  var sinScroll = !(window.CSS && CSS.supports("animation-timeline: view()"));
  if (portada && conRecorrido && sinScroll) {
    var alto = portada.offsetHeight - window.innerHeight;
    var pendiente = false;
    var pintar = function () {
      pendiente = false;
      var p = alto > 0 ? Math.min(Math.max(window.scrollY / alto, 0), 1) : 1;
      portada.style.setProperty("--p", p.toFixed(4));
    };
    window.addEventListener("scroll", function () {
      if (!pendiente) { pendiente = true; window.requestAnimationFrame(pintar); }
    }, { passive: true });
    window.addEventListener("resize", function () { alto = portada.offsetHeight - window.innerHeight; pintar(); });
    pintar();
  }
})();
