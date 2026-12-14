// Without scripts all figures and PDF sources remain available, in order.
for (const gallery of document.querySelectorAll('.study-gallery')) {
  const bar = gallery.querySelector('.sequence-bar');
  const full = bar.querySelector('.original');
  const buttons = [...bar.querySelectorAll('button')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));

  function show(index) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      panels[i].hidden = i !== index;
    });
    full.href = panels[index].querySelector('.study-image').href;
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => show(index));
    button.addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const next = (index + step + buttons.length) % buttons.length;
      buttons[next].focus();
      show(next);
    });
  });

  function indexFromHash() {
    return panels.findIndex(panel => '#' + panel.id === location.hash);
  }
  show(Math.max(0, indexFromHash()));
  bar.hidden = false;
  window.addEventListener('hashchange', () => {
    const index = indexFromHash();
    if (index < 0) return;
    show(index);
    gallery.scrollIntoView({block: 'start'});
  });
}
