function setupPortrait() {
  const canvas = $('#binary-canvas');
  const frame = $('[data-binary-frame]');
  const context = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = frame.closest('.hero-portrait');
  const source = new Image();
  const sample = document.createElement('canvas');
  const sampleContext = sample.getContext('2d', { willReadFrequently: true });
  const photo = document.createElement('canvas');
  const photoContext = photo.getContext('2d');
  const fullPhoto = document.createElement('canvas');
  const fullPhotoContext = fullPhoto.getContext('2d');
  const mask = document.createElement('canvas');
  const maskContext = mask.getContext('2d');
  const compact = matchMedia('(max-width: 900px)');
  let cols = 46; let rows = 58;
  const BG_CUTOFF = 236;
  const REVEAL_RADIUS = 112;
  const TOUCH_RADIUS = 78;
  const FEATHER = 42;
  const CURSOR_EASE = 0.15;
  const REVEAL_IN = 0.35;
  const REVEAL_OUT = 0.16;
  const TAP_DURATION = 3000;
  const PREVIEW_DURATION = 1500;
  const PREVIEW_ONCE_KEY = 'davin-portrait-preview';

  let width = 0; let height = 0; let ratio = 1; let raf = 0; let tick = 0;
  let cells = []; let ready = false; let visible = true; let portraitReady = false;
  const cursor = { x: -1000, y: -1000, tx: -1000, ty: -1000, inside: false, radius: REVEAL_RADIUS };
  let reveal = 0; let localAlpha = 0;
  let full = false; let tapTimer = 0; let lastDraw = 0;
  let previewStart = 0; let previewActive = false; let previewDone = false;
  let press = null;

  const fit = () => {
    const srcRatio = source.width / source.height;
    const dstRatio = width / height;
    let sx = 0; let sy = 0; let sw = source.width; let sh = source.height;
    if (srcRatio > dstRatio) { sw = source.height * dstRatio; sx = (source.width - sw) / 2; }
    else {
      sh = source.width / dstRatio;
      const available = source.height - sh;
      // Keep room above the head in the shallow portrait frame.
      sy = compact.matches ? Math.min(available, source.height * 0.07) : available / 2;
    }
    return { sx, sy, sw, sh };
  };

  const buildPhoto = () => {
    if (!ready || !width || !height) return;
    photo.width = Math.max(1, Math.round(width * ratio));
    photo.height = Math.max(1, Math.round(height * ratio));
    photoContext.setTransform(1, 0, 0, 1, 0, 0);
    photoContext.clearRect(0, 0, photo.width, photo.height);
    const f = fit();
    // Retain full natural RGB photograph colors for the reveal layer in both themes.
    photoContext.drawImage(source, f.sx, f.sy, f.sw, f.sh, 0, 0, photo.width, photo.height);
    // Fit the entire photograph for a tap, including the edges cropped in the binary frame.
    fullPhoto.width = photo.width;
    fullPhoto.height = photo.height;
    const scale = Math.min(fullPhoto.width / source.width, fullPhoto.height / source.height);
    const fittedWidth = source.width * scale;
    const fittedHeight = source.height * scale;
    fullPhotoContext.fillStyle = '#fff';
    fullPhotoContext.fillRect(0, 0, fullPhoto.width, fullPhoto.height);
    fullPhotoContext.drawImage(source, (fullPhoto.width - fittedWidth) / 2,
      (fullPhoto.height - fittedHeight) / 2, fittedWidth, fittedHeight);
    portraitReady = true;
  };

  const buildCells = () => {
    if (!ready || !width || !height) return;
    sample.width = cols; sample.height = rows;
    sampleContext.clearRect(0, 0, cols, rows);
    const f = fit();
    sampleContext.drawImage(source, f.sx, f.sy, f.sw, f.sh, 0, 0, cols, rows);
    let data;
    try { data = sampleContext.getImageData(0, 0, cols, rows).data; } catch (_) { data = null; }
    cells = [];
    if (!data) return;
    const cellW = width / cols; const cellH = height / rows;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const index = (row * cols + col) * 4;
        const r = data[index]; const g = data[index + 1]; const b = data[index + 2]; const a = data[index + 3];
        if (a < 24) continue;
        if (r > BG_CUTOFF && g > BG_CUTOFF && b > BG_CUTOFF) continue;
        // Brightness calculation for cell generation only.
        const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        const weight = lum * (a / 255);
        const dither = (((col % 2) * 2 + (row % 2)) / 4 - 0.375) * 0.12;
        const tone = Math.max(0, Math.min(1, weight + dither));
        cells.push({
          x: col * cellW + cellW / 2,
          y: row * cellH + cellH / 2,
          col, row,
          base: tone > 0.48 ? '1' : '0',
          tone,
          dx: 0, dy: 0,
          phase: (col * 0.7 + row * 0.35) % Math.PI,
          flip: (col * 13 + row * 7) % 17
        });
      }
    }
  };

  const resize = () => {
    ratio = Math.min(devicePixelRatio || 1, 2);
    width = frame.clientWidth; height = frame.clientHeight;
    // Keep the sampling cells nearly square on short, wide mobile frames.
    const cellSize = Math.max(5.2, width / 88, height / 64);
    cols = compact.matches ? Math.max(1, Math.round(width / cellSize)) : 46;
    rows = compact.matches ? Math.max(1, Math.round(height / cellSize)) : 58;
    canvas.width = width * ratio; canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    buildPhoto();
    buildCells();
    start();
  };

  const drawPhotoReveal = (radius, alpha, cx, cy) => {
    if (!portraitReady || alpha <= 0 || radius <= 0) return;
    const inner = Math.max(0, radius - FEATHER);
    const outer = radius;
    context.save();
    context.beginPath();
    context.arc(cx, cy, outer, 0, Math.PI * 2);
    context.clip();
    const gradient = context.createRadialGradient(cx, cy, inner, cx, cy, outer);
    gradient.addColorStop(0, `rgba(0,0,0,${alpha})`);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    if (mask.width !== Math.round(width * ratio) || mask.height !== Math.round(height * ratio)) {
      mask.width = Math.max(1, Math.round(width * ratio));
      mask.height = Math.max(1, Math.round(height * ratio));
    }
    maskContext.setTransform(1, 0, 0, 1, 0, 0);
    maskContext.clearRect(0, 0, mask.width, mask.height);
    maskContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    maskContext.globalCompositeOperation = 'source-over';
    maskContext.fillStyle = gradient;
    maskContext.fillRect(0, 0, width, height);
    maskContext.globalCompositeOperation = 'source-in';
    maskContext.drawImage(photo, 0, 0, photo.width, photo.height, 0, 0, width, height);
    context.globalAlpha = 1;
    context.drawImage(mask, 0, 0, width, height);
    context.restore();
  };

  const draw = (staticMode = false) => {
    raf = 0;
    if (!cells.length) return;
    const now = performance.now();
    const elapsedFrames = Math.min(3, Math.max(1, (now - lastDraw) / (1000 / 60)));
    lastDraw = now;
    const dark = document.documentElement.dataset.theme === 'dark';

    // Preview sweep: reveals a portion of the face once when the portrait enters view.
    let previewX = null; let previewY = null; let previewRadius = 0;
    if (previewActive) {
      const t = Math.min(1, (now - previewStart) / PREVIEW_DURATION);
      const sweep = Math.sin(t * Math.PI);
      previewRadius = 46 + sweep * 26;
      previewX = width * (0.28 + t * 0.44);
      previewY = height * (0.32 + (1 - sweep) * 0.08);
      if (t >= 1) { previewActive = false; previewDone = true; }
    }

    const ease = (value, target, speed) => {
      const next = value + (target - value) * (1 - (1 - speed) ** elapsedFrames);
      return staticMode || Math.abs(next - target) < 0.005 ? target : next;
    };
    reveal = ease(reveal, full ? 1 : 0, full ? REVEAL_IN : REVEAL_OUT);
    localAlpha = ease(localAlpha, cursor.inside ? 1 : 0, 0.24);
    if (cursor.inside) {
      cursor.x = ease(cursor.x, cursor.tx, CURSOR_EASE);
      cursor.y = ease(cursor.y, cursor.ty, CURSOR_EASE);
    }

    const activeCx = previewActive ? previewX : cursor.x;
    const activeCy = previewActive ? previewY : cursor.y;
    const radius = previewActive ? previewRadius : cursor.radius;
    const strength = previewActive ? Math.sin(Math.PI * (now - previewStart) / PREVIEW_DURATION) : localAlpha;

    if (reveal === 1) {
      if (!tapTimer) tapTimer = setTimeout(() => setFull(false), TAP_DURATION);
      context.drawImage(fullPhoto, 0, 0, width, height);
      return;
    }

    context.clearRect(0, 0, width, height);
    context.fillStyle = dark ? '#080808' : '#f7f7f5'; context.fillRect(0, 0, width, height);
    const ink = dark ? '#f7f7f5' : '#111111';
    const muted = dark ? '#555550' : '#b5b5af';
    const gap = Math.min(width / cols, height / rows);
    const fontSize = compact.matches ? gap * 1.03 : Math.max(8, Math.floor(gap * 0.78));
    context.font = `${compact.matches ? "600 " : ""}${fontSize}px IBM Plex Mono, monospace`;
    context.textAlign = 'center'; context.textBaseline = 'middle';

    // Ambient field stays quiet behind the silhouette.
    context.fillStyle = muted;
    const ambient = Math.floor((cols * rows) / (compact.matches ? 20 : 9));
    for (let i = 0; i < ambient; i += 1) {
      const col = (i * 17 + 3) % cols; const row = (i * 29 + 5) % rows;
      context.globalAlpha = 0.18 + ((i * 7) % 10) / 90;
      context.fillText(i % 2 ? '1' : '0', col * (width / cols) + (width / cols) / 2, row * (height / rows) + (height / rows) / 2);
    }

    // Layer 2: binary cells scatter away from the cursor reveal.
    for (const cell of cells) {
      const dx = activeCx - cell.x; const dy = activeCy - cell.y;
      const distance = strength ? Math.hypot(dx, dy) : 1;
      const influence = strength * Math.max(0, 1 - distance / radius);
      const scatter = influence * 14;
      cell.dx = ease(cell.dx, -dx / (distance || 1) * scatter, 0.3);
      cell.dy = ease(cell.dy, -dy / (distance || 1) * scatter, 0.3);
      const x = cell.x + cell.dx; const y = cell.y + cell.dy;
      const scramblePhase = influence > 0.55 || (influence > 0.18 && ((cell.col + cell.row + Math.floor(tick / 7)) % 2 === 0));
      const digit = scramblePhase ? (cell.base === '1' ? '0' : '1') : cell.base;
      const contrast = compact.matches ? Math.pow(1 - cell.tone, 1.5) : (dark ? 1 - Math.abs(0.58 - cell.tone) : 1 - cell.tone);
      const alpha = staticMode && !compact.matches ? 0.9 : Math.min(1, 0.12 + Math.max(0, contrast) * 1.23 + influence * 0.22);
      // Digits inside the feathered core dissolve so only the photo remains.
      const dissolve = influence > 0.78 ? 1 - (influence - 0.78) / 0.22 : 1;
      context.fillStyle = ink;
      context.globalAlpha = Math.max(0, alpha * dissolve * (1 - reveal));
      context.fillText(digit, x, y);
    }
    context.globalAlpha = 1;

    if (localAlpha > 0 && !previewActive) {
      drawPhotoReveal(cursor.radius, localAlpha, cursor.x, cursor.y);
    }
    if (previewActive) drawPhotoReveal(previewRadius, strength, previewX, previewY);
    if (reveal > 0) {
      context.globalAlpha = reveal;
      context.drawImage(fullPhoto, 0, 0, width, height);
      context.globalAlpha = 1;
    }

    tick += 1;
    if (previewActive || reveal !== Number(full) || localAlpha !== Number(cursor.inside) ||
        (cursor.inside && (cursor.x !== cursor.tx || cursor.y !== cursor.ty)) ||
        cells.some((cell) => cell.dx || cell.dy) && !strength) start();
  };

  const start = () => {
    if (!ready || raf || !visible || document.hidden) return;
    raf = requestAnimationFrame(() => draw(motion.matches));
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  const setFull = (enabled, immediate = false) => {
    clearTimeout(tapTimer);
    tapTimer = 0;
    full = enabled;
    if (immediate) reveal = 0;
    canvas.setAttribute('aria-pressed', String(enabled));
    if (enabled) tapTimer = setTimeout(() => setFull(false), TAP_DURATION);
    start();
  };

  const takeControl = () => { previewActive = false; };
  const isTouchLike = (event) => event.pointerType === 'touch' || event.pointerType === 'pen';
  const endLocal = () => { cursor.inside = false; start(); };
  const moveReveal = (event, touch) => {
    const rect = canvas.getBoundingClientRect();
    cursor.tx = event.clientX - rect.left;
    cursor.ty = event.clientY - rect.top - (touch ? 24 : 0);
    if (!cursor.inside) { cursor.x = cursor.tx; cursor.y = cursor.ty; }
    cursor.inside = true;
    cursor.radius = touch ? TOUCH_RADIUS : REVEAL_RADIUS;
    start();
  };

  frame.addEventListener('pointerdown', (event) => {
    if (press || !event.isPrimary || event.button !== 0) return;
    portrait.dataset.input = isTouchLike(event) ? 'touch' : 'mouse';
    takeControl();
    endLocal();
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false, dragging: false };
    frame.setPointerCapture(event.pointerId);
  });

  frame.addEventListener('pointermove', (event) => {
    if (!isTouchLike(event)) {
      if (press?.id === event.pointerId) {
        if (Math.hypot(event.clientX - press.x, event.clientY - press.y) >= 10) press.moved = true;
        return;
      }
      if (press || event.buttons || event.pointerType !== 'mouse') return;
      portrait.dataset.input = 'mouse';
      takeControl();
      moveReveal(event, false);
      return;
    }
    if (press?.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - press.x);
    const dy = Math.abs(event.clientY - press.y);
    if (!press.moved && Math.hypot(dx, dy) >= 10) {
      press.moved = true;
      press.dragging = dx > dy;
      if (press.dragging) setFull(false, true);
    }
    if (press.dragging) moveReveal(event, true);
  });

  const finishPress = (event) => {
    if (press?.id !== event.pointerId) return;
    const tap = event.type === 'pointerup' && !press.moved &&
      Math.hypot(event.clientX - press.x, event.clientY - press.y) < 10;
    press = null;
    endLocal();
    if (tap) setFull(!full, full);
  };
  frame.addEventListener('pointerup', finishPress);
  frame.addEventListener('pointercancel', finishPress);
  frame.addEventListener('lostpointercapture', finishPress);
  frame.addEventListener('pointerleave', (event) => {
    if (!isTouchLike(event) && !press) endLocal();
  });

  canvas.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (event.repeat) return;
    takeControl();
    endLocal();
    localAlpha = 0;
    setFull(!full, full);
  });

  const maybePreview = () => {
    if (!ready || !visible || document.hidden || motion.matches || previewDone || previewActive || full || press || cursor.inside) return;
    let seen = false;
    try { seen = sessionStorage.getItem(PREVIEW_ONCE_KEY) === '1'; } catch (_) {}
    if (seen) { previewDone = true; return; }
    previewActive = true;
    previewStart = performance.now();
    try { sessionStorage.setItem(PREVIEW_ONCE_KEY, '1'); } catch (_) {}
    start();
  };

  source.onload = () => { ready = true; resize(); maybePreview(); };
  source.onerror = () => { ready = false; };
  source.src = 'assets/jpeg/davin-vatanak-portrait.jpg';

  new ResizeObserver(resize).observe(frame);
  new MutationObserver(start).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  document.fonts.ready.then(start);
  motion.addEventListener('change', () => { if (motion.matches) takeControl(); start(); });
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    visible = entries[0].intersectionRatio >= 0.05;
    if (visible) { maybePreview(); start(); } else stop();
  }, { threshold: 0.05 }) : null;
  if (observer) { visible = false; observer.observe(frame); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else { maybePreview(); start(); } });
  addEventListener('pagehide', stop);
  addEventListener('pageshow', start);
  resize();
}
