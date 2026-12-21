(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var themeBtn = document.getElementById('theme-toggle');
    function label() {
      if (!themeBtn) return;
      var dark = currentTheme() === 'dark';
      themeBtn.textContent = dark ? 'Light' : 'Dark';
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (themeBtn) {
      label();
      themeBtn.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        label();
      });
    }

    var menuBtn = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.focus();
        }
      });
    }

    // Email is assembled here so it never appears in the page source as plain text.
    var user = ['C', 'C'].join('');
    var domain = ['CCAnton', 'com'].join('.');
    var address = user + '@' + domain;
    var links = document.querySelectorAll('[data-email]');
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      el.setAttribute('href', 'mailto:' + address);
      if (!el.getAttribute('data-keep-text')) el.textContent = address;
    }

    var years = document.querySelectorAll('[data-year]');
    for (var j = 0; j < years.length; j++) years[j].textContent = new Date().getFullYear();
  });
})();
