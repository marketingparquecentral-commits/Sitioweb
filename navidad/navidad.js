/* Parque Central · Navidad 2026 (capa aparte; para quitarla, borra las líneas de navidad.css y navidad.js en index.html y la carpeta navidad/).
   Portada con el frente del centro comercial, árbol, letrero y Robi siguiendo la luz del mouse. */
(function () {
  /* Se apaga sola: desde este día (hora de Colombia) vuelve la portada normal. */
  var HASTA = '2027-01-07';
  var hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());   /* AAAA-MM-DD */
  if (hoy >= HASTA) return;
  var html = document.documentElement; html.classList.add('navidad');
  var BOLA = '<svg viewBox="0 0 46 44"><rect x="17" y="0" width="12" height="8" rx="2" fill="#e7b63c"/><circle cx="23" cy="25" r="18" fill="#d81f26"/><path d="M5.6 21a18 18 0 0 0 0 8Q23 37 40.4 29a18 18 0 0 0 0-8Q23 29 5.6 21z" fill="#ffd36b" opacity=".7"/><ellipse cx="16" cy="16" rx="4" ry="5.5" fill="#fff" opacity=".55" transform="rotate(28 16 16)"/></svg>';
  ['escena', 'robi'].forEach(function (n) { var s = document.createElement('script'); s.src = './navidad/' + n + '.js'; s.async = false; document.head.appendChild(s); });
  /* En celular y tableta la luz sigue al dedo. Se escucha sin frenar nada: la página se desliza normal. */
  function luzConDedo(hero) {
    function mover(e) { var t = e.touches[0]; if (t && e.touches.length === 1) hero.dispatchEvent(new PointerEvent('pointermove', { clientX: t.clientX, clientY: t.clientY, bubbles: true, pointerType: 'touch' })); }
    function soltar() { hero.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'touch' })); }
    hero.addEventListener('touchstart', mover, { passive: true }); hero.addEventListener('touchmove', function (e) { if (html.classList.contains('m-inicio') && e.cancelable) e.preventDefault(); mover(e); }, { passive: false });
    hero.addEventListener('touchend', soltar, { passive: true }); hero.addEventListener('touchcancel', soltar, { passive: true });
  }
  function listo() { var l = document.getElementById('lienzo'); if (l) l.classList.add('activo'); }   /* avisa a la pantalla inicial que ya puede abrir */
  function poner(intentos) {
    var hero = document.getElementById('hero'); if (!hero) return;
    if (!window.navidadFondo || !window.navidadRobi) { if (intentos) setTimeout(poner, 50, intentos - 1); else listo(); return; }
    if (window.PointerEvent) luzConDedo(hero);
    window.navidadRobi(window.navidadFondo(hero), function () { listo(); dispatchEvent(new Event('resize')); });   /* resize: la luz vuelve a medir la portada */
    (function lampara(n) { var p = document.querySelector('.v37-pantalla'); if (p) p.innerHTML = BOLA; else if (n) setTimeout(lampara, 200, n - 1); })(40);
  }
  function empezar() { poner(200); }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', empezar) : empezar();
})();
