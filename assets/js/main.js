(function () {
  var root = document.documentElement;
  var titles = {
    tr: 'Ahmet Kalenderoğlu | Dijitalleşme & BT Yöneticisi',
    en: 'Ahmet Kalenderoğlu | Digitalization & IT Manager'
  };

  function setLang(lang) {
    if (lang !== 'tr' && lang !== 'en') lang = 'tr';
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  setLang(root.getAttribute('data-lang') || 'tr');

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-set-lang')); });
  });

  // Mobile menu
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('siteNav');
  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
