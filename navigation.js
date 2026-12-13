// The six links remain visible when JavaScript is disabled.
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const header = toggle.closest('header');
  const compact = matchMedia('(max-width: 55rem)');
  function close() {
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || nav.contains(event.target)) close();
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) close();
  });
  compact.addEventListener('change', close);
  window.addEventListener('pageshow', close);
})();
