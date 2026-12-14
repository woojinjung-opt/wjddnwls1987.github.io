(() => {
  const viewer = document.querySelector('.growth');
  if (viewer) {
    const controls = viewer.querySelector('.growth-controls');
    const play = controls.querySelector('.run-sequence');
    const times = [...controls.querySelectorAll('[data-x]')];
    const pair = viewer.querySelector('.growth-pair');
    const [random, clustered] = pair.querySelectorAll('.specimen');
    const [br, bc] = pair.querySelectorAll('.id-count b');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let timer = null;

    // The source is a 2048 × 1152 plate. Move the two square viewports
    // to the same column, without interpolating snapshots or counts.
    function show(i) {
      index = i;
      const { x, br: countBR, bc: countBC } = times[i].dataset;
      random.setAttribute('viewBox', x + ' 208 416 416');
      clustered.setAttribute('viewBox', x + ' 664 416 416');
      br.textContent = countBR;
      bc.textContent = countBC;
      pair.querySelector('[data-time]').textContent = 'Simulation time ' + times[i].textContent + '.';
      times.forEach((button, n) => button.setAttribute('aria-pressed', String(n === i)));
    }

    function setPlaying(active) {
      clearInterval(timer);
      timer = null;
      play.classList.toggle('running', active);
      const label = active ? 'Pause grain growth' : 'Play grain growth';
      play.setAttribute('aria-label', label);
      play.title = label;
      pair.setAttribute('aria-live', active ? 'off' : 'polite');
      if (active) {
        if (index === times.length - 1) show(0);
        timer = setInterval(() => {
          show(index + 1);
          if (index === times.length - 1) setPlaying(false);
        }, 2400);
      }
    }

    times.forEach((button, i) => button.addEventListener('click', () => {
      setPlaying(false);
      show(i);
    }));
    play.addEventListener('click', () => setPlaying(timer === null));
    controls.hidden = false;
    setPlaying(false);

    // Play once when the panel first appears, unless motion is reduced.
    // An explicit time selection always takes precedence.
    if ('IntersectionObserver' in window && !motion.matches) {
      let started = false;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.55 && !started) {
          started = true;
          if (!document.hidden && !motion.matches) setPlaying(true);
        } else if (!entry.isIntersecting && timer !== null) {
          setPlaying(false);
        }
      }, { threshold: [0, 0.55] });
      controls.addEventListener('click', () => { started = true; });
      observer.observe(viewer);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) setPlaying(false);
    });
    motion.addEventListener('change', () => { if (motion.matches) setPlaying(false); });
  }

  const plate = document.getElementById('grain-growth');
  if (plate) {
    const group = plate.querySelector('.sequence-switch');
    const choices = group.querySelectorAll('button');
    const sequence = plate.querySelector('.sequence-view');
    const initial = plate.querySelector('.initial-view');
    for (const button of choices) {
      button.addEventListener('click', () => {
        const detail = button.dataset.view === 'initial';
        choices.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        sequence.hidden = detail;
        initial.hidden = !detail;
        plate.querySelector('.original').href = (detail ? initial : sequence).href;
      });
    }
    group.hidden = false;
  }
})();
