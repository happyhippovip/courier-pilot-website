/* Mobiles Menü: Button mit aria-expanded, Escape schließt, Fokus zurück auf den Button.
   Ohne JavaScript bleibt die Navigation auf kleinen Bildschirmen sichtbar. Speichert nichts. */
(function () {
  var root = document.documentElement;
  root.className += (root.className ? ' ' : '') + 'js-nav';
  function init() {
    var btn = document.querySelector('.nav-burger');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('open', open);
    }
    btn.addEventListener('click', function () { setOpen(!isOpen()); });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && isOpen()) { setOpen(false); btn.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', function (e) {
      if (isOpen() && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 760 && isOpen()) setOpen(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
