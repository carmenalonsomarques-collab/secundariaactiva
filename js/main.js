/* ------------------------------------------------------------------
   CONFIGURACIÓN DE CONTACTO
   Escribe aquí el correo del proyecto. Se usa en los enlaces de contacto.
   ------------------------------------------------------------------ */
var CONTACT_EMAIL = 'activaasturias@gmail.com'; // provisional: cambiar a info@secundariaactivaenasturias.es cuando funcione el reenvío

(function () {
  var body = document.body;

  // Menú a pantalla completa
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  var txt = btn.querySelector('.txt');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    if (txt) txt.textContent = open ? 'Cerrar' : 'Menú';
  }
  btn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Fotografías: si existe el archivo se muestra; si no, queda la reserva
  document.querySelectorAll('.ph img').forEach(function (img) {
    var fig = img.closest('.ph');
    function ok() { fig.classList.add('has-img'); }
    function ko() { img.remove(); }
    if (img.complete) { img.naturalWidth ? ok() : ko(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', ko); }
  });

  // Ejes de talleres (pestañas accesibles)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.axis-btn'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var k = e.key, next;
      if (k === 'ArrowDown' || k === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') next = tabs[0];
      if (k === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });

  // Correo directo
  document.querySelectorAll('.js-mail').forEach(function (a) {
    if (CONTACT_EMAIL) { a.href = 'mailto:' + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; }
  });

  // Botón flotante: visible tras la portada y oculto cuando el formulario está a la vista
  var floatCta = document.querySelector('.float-cta');
  var hero = document.querySelector('.hero');
  var join = document.getElementById('familias');
  var heroOut = false, joinIn = false;
  function updFloat() { floatCta.classList.toggle('is-visible', heroOut && !joinIn); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; updFloat(); }).observe(hero);
    new IntersectionObserver(function (e) { joinIn = e[0].isIntersecting; updFloat(); }, { threshold: 0.05 }).observe(join);
  }

  // Aparición suave
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
