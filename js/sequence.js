export function attachSequence(ritual, options, renderStory) {
  const stage = ritual.querySelector('.stage');
  const canvas = ritual.querySelector('canvas');
  const poster = ritual.querySelector('#poster');
  const status = ritual.querySelector('.status');
  const context = canvas.getContext('2d', { alpha: false });
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!context) return;

  canvas.width = options.width;
  canvas.height = options.height;
  ritual.style.setProperty('--travel', options.travel);
  ritual.style.setProperty('--scene-ratio', options.width / options.height);

  const images = new Map();
  const attempted = new Set();
  let active = false;
  let requested = false;
  let remaining = 0;
  let target = 1;
  let shown = 0;
  let priming = false;
  let failed = false;
  const initialFrames = [...new Set([
    1, options.frames, ...Array.from({ length: 8 }, (_, i) =>
      1 + Math.round((options.frames - 1) * (i + 1) / 9))
  ])];

  function render() {
    requested = false;
    if (!active) return;

    const travel = Math.max(1, ritual.offsetHeight - stage.offsetHeight);
    const progress = Math.max(0, Math.min(1, -ritual.getBoundingClientRect().top / travel));
    target = 1 + Math.round(progress * (options.frames - 1));

    if (images.size) {
      // Nearby decoded frames keep the stage visible during quick jumps on slow connections.
      let nearest = shown || images.keys().next().value;
      for (const frame of images.keys()) {
        if (Math.abs(frame - target) < Math.abs(nearest - target)) nearest = frame;
      }
      if (nearest !== shown) {
        context.drawImage(images.get(nearest), 0, 0, canvas.width, canvas.height);
        shown = nearest;
        canvas.hidden = false;
      }
    }

    const visibleProgress = (Math.max(shown, 1) - 1) / Math.max(options.frames - 1, 1);
    renderStory(visibleProgress, progress);
    fill();
  }

  function schedule() {
    if (requested || !active) return;
    requested = true;
    requestAnimationFrame(render);
  }

  async function load(frame) {
    attempted.add(frame);
    remaining++;
    const image = new Image();
    image.src = options.frameUrl(frame);
    try {
      await image.decode();
      images.set(frame, image);
    } catch {
      // Keep the nearest successful frame when an individual file is unavailable.
    } finally {
      remaining--;
      if (!priming) schedule();
    }
  }

  function fill() {
    if (priming) return;
    const queue = [];
    for (let frame = 1; frame <= options.frames; frame++) {
      if (!attempted.has(frame)) queue.push(frame);
    }
    queue.sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
    for (const frame of queue.slice(0, Math.max(0, 4 - remaining))) load(frame);
  }

  async function activate() {
    if (preference.matches || priming || failed) return;
    if (!attempted.size) {
      priming = true;
      status.textContent = 'Loading the bloom…';
      status.hidden = false;
      const firstFrame = load(1);
      const keyFrames = initialFrames.filter((frame) => frame !== 1);
      // Start from the poster while a small set of frames prepares scroll jumps.
      async function loadKeyFrames() {
        while (keyFrames.length) await load(keyFrames.shift());
      }
      await Promise.all([firstFrame, loadKeyFrames(), loadKeyFrames(), loadKeyFrames()]);
      priming = false;
      status.hidden = true;
      if (images.size !== initialFrames.length) {
        failed = true;
        return;
      }
      if (preference.matches) return;
    }
    active = true;
    ritual.classList.add('is-animated');
    schedule();
  }

  function syncPreference() {
    if (!preference.matches) {
      activate();
      return;
    }
    active = false;
    shown = 0;
    ritual.classList.remove('is-animated');
    canvas.hidden = true;
    status.hidden = true;
    poster.src = options.frameUrl(1);
    renderStory(0, 0);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  preference.addEventListener('change', syncPreference);
  syncPreference();
}
