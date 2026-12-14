(() => {
  function setupPlayer(viewer) {
    const video = viewer.querySelector('video');
    const controls = viewer.querySelector('.growth-controls');
    const play = controls.querySelector('.run-sequence');
    const expand = controls.querySelector('.expand-film');
    const times = [...controls.querySelectorAll('[data-frame]')];
    const status = viewer.querySelector('[role="status"]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;
    let pending = null;

    function fallback() {
      started = true;
      video.hidden = true;
      controls.hidden = true;
      viewer.querySelector('.film-fallback').hidden = false;
    }

    const sources = [...video.querySelectorAll('source')];
    if (!sources.some(s => video.canPlayType(s.type))) return fallback();
    video.addEventListener('error', fallback);
    sources[sources.length - 1].addEventListener('error', fallback);

    function label(button, value) {
      button.title = value;
      button.setAttribute('aria-label', value);
    }

    // Both encodes are 20 fps. The opening and closing stills are held
    // for multiple frames. Seek to the middle of each requested frame.
    const fps = 20;
    const last = Number(times[times.length - 1].dataset.frame);
    function sync() {
      const playing = !video.paused && !video.ended;
      play.classList.toggle('running', playing);
      label(play, playing ? 'Pause grain growth' : 'Play grain growth');
      const frame = Math.floor(video.currentTime * fps);
      const shown = pending ?? (frame < 15 ? 0 : Math.min(frame, last));
      times.forEach(b => {
        b.setAttribute('aria-pressed', String(!playing && shown === Number(b.dataset.frame)));
      });
    }

    function seek() {
      if (pending === null || !video.readyState) return;
      video.currentTime = pending === 0 ? 0 : (pending + 0.5) / fps;
      pending = null;
    }
    video.addEventListener('loadedmetadata', seek);
    for (const event of ['play', 'pause', 'ended', 'seeked']) video.addEventListener(event, sync);
    for (const button of times) {
      button.addEventListener('click', () => {
        started = true;
        video.pause();
        const {frame, br, bc} = button.dataset;
        pending = Number(frame);
        if (video.readyState) seek();
        else video.load();
        status.textContent = button.textContent + '. Random: ' + br + ' grain IDs. Clustered: ' + bc + ' grain IDs.';
        sync();
      });
    }

    function start() {
      started = true;
      if (pending === last || video.currentTime >= last / fps) {
        pending = null;
        video.currentTime = 0;
      }
      status.textContent = '';
      video.play().catch(error => {
        if (error.name === 'NotSupportedError') fallback();
        else sync();
      });
    }
    function toggle() {
      if (video.paused || video.ended) start();
      else video.pause();
    }
    play.addEventListener('click', toggle);
    video.addEventListener('click', toggle);
    video.controls = false;
    video.muted = true;
    controls.hidden = false;

    if (document.fullscreenEnabled && viewer.requestFullscreen) {
      expand.hidden = false;
      expand.addEventListener('click', async () => {
        try {
          if (document.fullscreenElement === viewer) await document.exitFullscreen();
          else await viewer.requestFullscreen();
        } catch {
          video.controls = true;
          expand.hidden = true;
        }
      });
      document.addEventListener('fullscreenchange', () => {
        label(expand, document.fullscreenElement === viewer ? 'Exit fullscreen' : 'Enter fullscreen');
      });
    } else if (video.webkitEnterFullscreen) {
      expand.hidden = false;
      expand.addEventListener('click', () => {
        if (video.readyState) video.webkitEnterFullscreen();
        else {
          video.addEventListener('loadedmetadata', () => video.webkitEnterFullscreen(), {once: true});
          video.load();
        }
      });
    }

    // Start only on the first view. Respect explicit selections, reduced
    // motion and data-saving preferences, and never loop in the background.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) video.pause();
        if (!started && entry.intersectionRatio >= 0.55 && !document.hidden &&
            !motion.matches && !navigator.connection?.saveData) start();
      }, {threshold: [0, 0.55]});
      observer.observe(viewer);
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
    motion.addEventListener('change', () => { if (motion.matches) video.pause(); });
  }

  function setupFigure(plate) {
    const group = plate.querySelector('.sequence-switch');
    const choices = group.querySelectorAll('button');
    const views = {
      sequence: plate.querySelector('.sequence-view'),
      initial: plate.querySelector('.initial-view'),
      video: plate.querySelector('video')
    };
    const original = plate.querySelector('.original');
    for (const button of choices) {
      button.addEventListener('click', () => {
        const key = button.dataset.view;
        choices.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        for (const [name, view] of Object.entries(views)) view.hidden = name !== key;
        if (key === 'video') {
          const movie = views.video;
          original.href = movie.currentSrc || movie.querySelector('source').src;
          movie.play().catch(() => { /* Native playback controls remain available. */ });
        } else {
          views.video.pause();
          original.href = views[key].href;
        }
      });
    }
    views.video.addEventListener('loadedmetadata', () => {
      if (!views.video.hidden) original.href = views.video.currentSrc;
    });
    group.hidden = false;
  }

  const viewer = document.querySelector('.growth');
  if (viewer) setupPlayer(viewer);
  const plate = document.getElementById('grain-growth');
  if (plate) setupFigure(plate);
})();
