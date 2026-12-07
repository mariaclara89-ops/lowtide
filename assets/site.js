/* Low Tide · shared script: accessible mobile menu */
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;
  var openLabel = toggle.getAttribute('data-label-open');
  var closeLabel = toggle.getAttribute('data-label-close');
  function setMenu(open, restoreFocus) {
    menu.classList.toggle('open', open);
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? closeLabel : openLabel);
    if (open) {
      var first = menu.querySelector('a');
      if (first) first.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true', true);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  document.addEventListener('click', function (e) {
    if (toggle.getAttribute('aria-expanded') === 'true' && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false, false);
  });
  window.addEventListener('resize', function () {
    if (getComputedStyle(toggle).display === 'none' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, false);
  });
})();
