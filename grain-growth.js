(() => {
  function setupPlayer(viewer) {
    const video = viewer.querySelector('video');
    const controls = viewer.querySelector('.growth-controls');
    const play = controls.querySelector('.run-sequence');
    const expand = controls.querySelector('.expand-film');
    const times = [...controls.querySelectorAll('[data-frame]')];
    const timeline = viewer.querySelector('.growth-times');
    const nav = viewer.querySelector('.slide-nav');
    const slides = [...viewer.querySelectorAll('.growth-slide')];
    const dots = [...viewer.querySelectorAll('.slide-picker button')];
    const link = viewer.querySelector('.growth-title-link');
    const heading = viewer.querySelector('.growth-title-text');
    const note = viewer.querySelector('.growth-note');
    const status = viewer.querySelector('[role="status"]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const canExpand = document.fullscreenEnabled && viewer.requestFullscreen;
    const sources = [...video.querySelectorAll('source')];
    let hasVideo = sources.some(s => video.canPlayType(s.type));
    let index = 0;
    let running = !motion.matches && !navigator.connection?.saveData;
    let inView = !('IntersectionObserver' in window);
    let timer;
    let pending = null;
    const active = () => running && inView && !document.hidden;
    const onFilm = () => index === 0 && hasVideo;

    function label(button, value) {
      button.title = value;
      button.setAttribute('aria-label', value);
    }

    // Both encodes are 20 fps. The opening and closing frames are held.
    const fps = 20;
    const last = Number(times[times.length - 1].dataset.frame);
    function syncTime() {
      const frame = Math.floor(video.currentTime * fps);
      const shown = pending ?? (frame < 15 ? 0 : Math.min(frame, last));
      times.forEach(button => button.setAttribute('aria-pressed',
        String(video.paused && shown === Number(button.dataset.frame))));
    }
    function seek() {
      if (pending === null || !video.readyState) return;
      video.currentTime = pending === 0 ? 0 : (pending + 0.5) / fps;
      pending = null;
    }

    function scheduleStill() {
      clearTimeout(timer);
      timer = setTimeout(() => { if (active()) show(index + 1); }, 6000);
    }

    // Only a still uses a timer. The movie advances on its actual end event.
    function updatePlayback() {
      clearTimeout(timer);
      play.classList.toggle('running', active());
      label(play, active() ? 'Pause research highlights' : 'Play research highlights');
      if (!active() || !onFilm()) video.pause();
      if (!active()) return;
      if (!onFilm()) return scheduleStill();
      if (video.ended) video.currentTime = 0;
      if (!video.paused) return;
      video.play().catch(error => {
        if (!active() || !onFilm() || error.name === 'AbortError') return;
        if (error.name === 'NotSupportedError') fallback();
        else scheduleStill(); // A browser can block even muted autoplay.
      });
    }

    function show(next, manual = false) {
      if (manual) running = false;
      const previous = index;
      index = (next + slides.length) % slides.length;
      if (previous !== index) {
        pending = null;
        if (onFilm() && video.readyState) video.currentTime = 0;
      }
      const slide = slides[index];
      // Load the next plot while this highlight is still visible.
      if (active() && !navigator.connection?.saveData) {
        const nextImage = slides[index + 1]?.querySelector('img');
        if (nextImage) nextImage.loading = 'eager';
      }
      slides.forEach((item, i) => {
        item.hidden = i !== index;
        dots[i].setAttribute('aria-pressed', String(i === index));
      });
      heading.textContent = slide.dataset.title;
      link.href = slide.dataset.href || slide.href;
      note.textContent = slide.dataset.note;
      note.hidden = onFilm();
      timeline.hidden = !onFilm();
      expand.hidden = !canExpand && !(onFilm() && video.webkitEnterFullscreen);
      status.textContent = manual ? (index + 1) + ' of ' + slides.length + '. ' + slide.dataset.title : '';
      updatePlayback();
      syncTime();
    }

    function fallback() {
      hasVideo = false;
      video.hidden = true;
      viewer.querySelector('.film-fallback').hidden = false;
      if (index === 0) show(0);
    }
    video.addEventListener('error', fallback);
    sources[sources.length - 1].addEventListener('error', fallback);
    video.addEventListener('loadedmetadata', seek);
    video.addEventListener('ended', () => {
      if (onFilm() && active()) show(1);
    });
    for (const event of ['play', 'pause', 'seeked']) video.addEventListener(event, syncTime);
    for (const button of times) {
      button.addEventListener('click', () => {
        running = false;
        updatePlayback();
        const {frame, br, bc} = button.dataset;
        pending = Number(frame);
        if (video.readyState) seek();
        else video.load();
        status.textContent = button.textContent + '. Random: ' + br + ' grain IDs. Clustered: ' + bc + ' grain IDs.';
        syncTime();
      });
    }

    function toggle() {
      running = !active();
      if (running) {
        // A visitor can press Play with only part of the card on screen.
        inView = true;
        if (onFilm() && (pending === last || video.currentTime >= last / fps)) {
          pending = null;
          video.currentTime = 0;
        }
      }
      status.textContent = '';
      updatePlayback();
    }
    play.addEventListener('click', toggle);
    video.addEventListener('click', toggle);
    dots.forEach((button, i) => button.addEventListener('click', () => show(i, true)));
    viewer.querySelector('.prev-slide').addEventListener('click', () => show(index - 1, true));
    viewer.querySelector('.next-slide').addEventListener('click', () => show(index + 1, true));
    nav.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1), true);
      dots[index].focus();
    });
    viewer.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible') && running) {
        running = false;
        updatePlayback();
      }
    });

    if (canExpand) {
      expand.addEventListener('click', async () => {
        try {
          if (document.fullscreenElement === viewer) await document.exitFullscreen();
          else await viewer.requestFullscreen();
        } catch {
          if (onFilm()) video.controls = true;
          expand.hidden = true;
        }
      });
      document.addEventListener('fullscreenchange', () => {
        label(expand, document.fullscreenElement === viewer ? 'Exit fullscreen' : 'Enter fullscreen');
      });
    } else if (video.webkitEnterFullscreen) {
      expand.addEventListener('click', () => {
        if (video.readyState) video.webkitEnterFullscreen();
        else {
          video.addEventListener('loadedmetadata', () => video.webkitEnterFullscreen(), {once: true});
          video.load();
        }
      });
    }

    video.controls = false;
    video.muted = true;
    controls.hidden = false;
    nav.hidden = false;
    if (hasVideo) show(0);
    else fallback();

    // Suspend both playback and rotation offscreen. Only resume if the
    // visitor has not paused the carousel or selected a particular frame.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        const visible = entry.isIntersecting && (inView || entry.intersectionRatio >= 0.35);
        if (visible === inView) return;
        inView = visible;
        updatePlayback();
      }, {threshold: [0, 0.35]});
      observer.observe(viewer);
    }
    document.addEventListener('visibilitychange', updatePlayback);
    motion.addEventListener('change', () => {
      if (motion.matches) {
        running = false;
        updatePlayback();
      }
    });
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
