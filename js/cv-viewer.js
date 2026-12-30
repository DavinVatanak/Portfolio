(() => {
  const dialog = document.querySelector('[data-cv-viewer]');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const previewLinks = [...document.querySelectorAll('[data-view-cv]')];
  const scrollArea = dialog.querySelector('[data-cv-scroll]');
  const pagesElement = dialog.querySelector('[data-cv-pages]');
  const loading = dialog.querySelector('[data-cv-loading]');
  const error = dialog.querySelector('[data-cv-error]');
  const close = dialog.querySelector('[data-cv-close]');
  const zoomOut = dialog.querySelector('[data-cv-zoom-out]');
  const zoomIn = dialog.querySelector('[data-cv-zoom-in]');
  const fit = dialog.querySelector('[data-cv-fit]');
  const scaleText = dialog.querySelector('[data-cv-scale]');
  const pageText = dialog.querySelector('[data-cv-page]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pdfUrl = previewLinks[0].href;
  const cssUnits = 96 / 72;
  const jobs = new Set();
  let filePromise;
  let viewer;
  let entry;
  let scale = 1;
  let fitWidth = true;
  let revision = 0;
  let session = 0;
  let closing = false;
  let returning = false;
  let scrollYBeforeOpen = 0;
  let resizeTimer = 0;
  let counterQueued = false;
  let pinch = null;
  let backdropPress = false;

  function loadFile() {
    if (filePromise) return filePromise;
    filePromise = (async () => {
      const pdf = await import('./vendor/pdfjs/pdf.min.mjs');
      pdf.GlobalWorkerOptions.workerSrc = new URL('js/vendor/pdfjs/pdf.worker.min.mjs', document.baseURI).href;
      const file = await pdf.getDocument({ url: pdfUrl, useWasm: false, isEvalSupported: false }).promise;
      const pages = await Promise.all(Array.from({ length: file.numPages }, async (_, index) => {
        const page = await file.getPage(index + 1);
        const [text, links] = await Promise.all([
          page.getTextContent({ includeMarkedContent: true }),
          page.getAnnotations({ intent: 'display' })
        ]);
        return { page, text, links, width: page.getViewport({ scale: cssUnits }).width };
      }));
      return { pdf, file, pages };
    })().catch((reason) => {
      filePromise = null;
      throw reason;
    });
    return filePromise;
  }

  function cancelRendering() {
    revision += 1;
    for (const job of jobs) job.cancel();
    jobs.clear();
  }

  function updateCounter() {
    counterQueued = false;
    if (!dialog.open || !viewer || !pagesElement.children.length) return;
    const bounds = scrollArea.getBoundingClientRect();
    const top = bounds.top;
    const bottom = bounds.bottom;
    let best = 0;
    let pageNumber = 1;
    for (const [index, page] of [...pagesElement.children].entries()) {
      const rect = page.getBoundingClientRect();
      const visible = Math.min(bottom, rect.bottom) - Math.max(top, rect.top);
      if (visible > best) {
        best = visible;
        pageNumber = index + 1;
      }
    }
    const value = `${localNumber(pageNumber)} / ${localNumber(viewer.pages.length)}`;
    if (pageText.textContent !== value) pageText.textContent = value;
    scaleText.textContent = `${localNumber(Math.round(scale * 100))}%`;
  }

  function scheduleCounter() {
    if (counterQueued) return;
    counterQueued = true;
    requestAnimationFrame(updateCounter);
  }

  function addLinks(container, viewport, annotations) {
    for (const item of annotations) {
      if (item.subtype !== 'Link' || !item.rect || (!item.url && !item.dest)) continue;
      const link = document.createElement('a');
      if (item.url) {
        const url = new URL(item.url, pdfUrl);
        if (!['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol)) continue;
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', item.overlaidText || url.href);
      } else {
        link.href = '#cv-title';
        link.setAttribute('aria-label', item.overlaidText || t('cv.page'));
        link.addEventListener('click', async (event) => {
          event.preventDefault();
          try {
            const destination = typeof item.dest === 'string' ? await viewer.file.getDestination(item.dest) : item.dest;
            if (!destination || !dialog.open) return;
            const target = destination[0];
            const index = Number.isInteger(target) ? target : await viewer.file.getPageIndex(target);
            pagesElement.children[index]?.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' });
          } catch (_) { /* An invalid PDF destination has no target to reveal. */ }
        });
      }
      const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(item.rect);
      Object.assign(link.style, {
        left: `${Math.min(x1, x2)}px`, top: `${Math.min(y1, y2)}px`,
        width: `${Math.abs(x2 - x1)}px`, height: `${Math.abs(y2 - y1)}px`
      });
      container.append(link);
    }
  }

  function anchorAt(x, y) {
    const bounds = scrollArea.getBoundingClientRect();
    const clientX = x ?? bounds.left + bounds.width / 2;
    const clientY = y ?? bounds.top + bounds.height / 2;
    const candidates = [...pagesElement.children];
    const index = candidates.findIndex((page) => page.getBoundingClientRect().bottom >= clientY);
    const page = candidates[index];
    if (!page) return null;
    const rect = page.getBoundingClientRect();
    return { index, clientX, clientY, x: (clientX - rect.left) / rect.width, y: (clientY - rect.top) / rect.height };
  }

  async function renderPages(anchor) {
    cancelRendering();
    const timer = revision;
    const layouts = viewer.pages.map(({ page, text, links }, index) => {
      const viewport = page.getViewport({ scale: scale * cssUnits });
      const box = document.createElement('section');
      const canvas = document.createElement('canvas');
      const textLayer = document.createElement('div');
      const annotations = document.createElement('div');
      box.className = 'cv-page';
      box.style.width = `${viewport.width}px`;
      box.style.height = `${viewport.height}px`;
      box.style.setProperty('--total-scale-factor', String(viewport.scale));
      box.style.setProperty('--scale-round-x', '1px');
      box.style.setProperty('--scale-round-y', '1px');
      if (text.items.some((item) => item.str?.trim())) {
        canvas.setAttribute('aria-hidden', 'true');
      } else {
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', t('cv.imagePage').replace('{page}', localNumber(index + 1)));
      }
      textLayer.className = 'cv-text-layer';
      annotations.className = 'cv-document-links';
      addLinks(annotations, viewport, links);
      box.append(canvas, textLayer, annotations);
      return { page, viewport, box, canvas, textLayer, text };
    });
    pagesElement.replaceChildren(...layouts.map(({ box }) => box));
    if (anchor && layouts[anchor.index]) {
      const rect = layouts[anchor.index].box.getBoundingClientRect();
      scrollArea.scrollLeft += rect.left + rect.width * anchor.x - anchor.clientX;
      scrollArea.scrollTop += rect.top + rect.height * anchor.y - anchor.clientY;
    }
    updateCounter();

    try {
      for (const { page, viewport, canvas, textLayer, text } of layouts) {
        if (timer !== revision) return;
        const ratio = Math.min(devicePixelRatio || 1, 3, Math.sqrt(12_000_000 / (viewport.width * viewport.height)));
        canvas.width = Math.max(1, Math.floor(viewport.width * ratio));
        canvas.height = Math.max(1, Math.floor(viewport.height * ratio));
        const transform = [canvas.width / viewport.width, 0, 0, canvas.height / viewport.height, 0, 0];
        const draw = page.render({ canvas, viewport, transform });
        const selection = new viewer.pdf.TextLayer({ textContentSource: text, container: textLayer, viewport });
        jobs.add(draw);
        jobs.add(selection);
        try {
          await Promise.all([draw.promise, selection.render()]);
        } finally {
          jobs.delete(draw);
          jobs.delete(selection);
        }
      }
      if (timer === revision) {
        loading.hidden = true;
        scrollArea.setAttribute('aria-busy', 'false');
        updateCounter();
      }
    } catch (_) {
      if (timer === revision) showFailure();
    }
  }

  function showFailure() {
    cancelRendering();
    loading.hidden = true;
    error.hidden = false;
    pagesElement.replaceChildren();
    scrollArea.setAttribute('aria-busy', 'false');
    zoomOut.disabled = zoomIn.disabled = fit.disabled = true;
    scaleText.textContent = pageText.textContent = '—';
    viewer = null;
  }

  function setZoom(requested, fitMode, anchor = anchorAt()) {
    if (!viewer || !dialog.open || closing) return;
    fitWidth = fitMode;
    const room = scrollArea.clientWidth - 2 * parseFloat(getComputedStyle(pagesElement).paddingInlineStart);
    const maxWidth = Math.max(...viewer.pages.map(({ width }) => width));
    const next = Math.max(.2, Math.min(4, fitMode ? room / maxWidth : requested));
    zoomOut.disabled = next <= .2;
    zoomIn.disabled = next >= 4;
    fit.disabled = false;
    fit.setAttribute('aria-pressed', String(fitWidth));
    if (pagesElement.children.length && Math.abs(next - scale) < .002) return;
    scale = next;
    renderPages(anchor);
  }

  async function openPreview(opener, push = true) {
    if (dialog.open || document.querySelector('dialog[open]')) return;
    entry = opener;
    viewer = null;
    scrollYBeforeOpen = scrollY;
    closing = returning = false;
    const id = ++session;
    if (push) history.pushState({ ...history.state, cvPreview: true }, '');
    pagesElement.replaceChildren();
    scrollArea.scrollTop = scrollArea.scrollLeft = 0;
    loading.hidden = false;
    error.hidden = true;
    zoomOut.disabled = zoomIn.disabled = fit.disabled = true;
    scaleText.textContent = pageText.textContent = '—';
    scrollArea.setAttribute('aria-busy', 'true');
    document.documentElement.classList.add('cv-viewer-open');
    dialog.showModal();
    if (!motion.matches) dialog.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 180, easing: 'ease-out' });
    try {
      viewer = await loadFile();
      if (id !== session || !dialog.open || closing) return;
      setZoom(scale, true, null);
    } catch (_) {
      if (id === session && dialog.open && !closing) showFailure();
    }
  }

  async function hidePreview() {
    if (!dialog.open || closing) return;
    closing = true;
    session += 1;
    cancelRendering();
    clearTimeout(resizeTimer);
    for (const animation of dialog.getAnimations()) animation.cancel();
    if (!motion.matches) {
      const animation = dialog.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 10px' }], { duration: 140, easing: 'ease-in' });
      await animation.finished.catch(() => {});
    }
    dialog.close();
    pagesElement.replaceChildren();
    pagesElement.style.removeProperty('transform');
    pinch = null;
    document.documentElement.classList.remove('cv-viewer-open');
    if (entry?.isConnected) entry.focus({ preventScroll: true });
    scrollTo({ top: scrollYBeforeOpen, behavior: 'instant' });
    closing = returning = false;
    if (history.state?.cvPreview) openPreview(entry, false);
  }

  function requestClose() {
    if (closing || returning) return;
    if (history.state?.cvPreview) {
      returning = true;
      history.back();
    } else {
      hidePreview();
    }
  }

  for (const link of previewLinks) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openPreview(link);
    });
  }
  addEventListener('popstate', () => {
    if (history.state?.cvPreview) openPreview(entry || previewLinks[0], false);
    else hidePreview();
  });

  close.addEventListener('click', requestClose);
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); requestClose(); });
  dialog.addEventListener('pointerdown', (event) => { backdropPress = event.target === dialog; });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && backdropPress) requestClose();
    backdropPress = false;
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')]
      .filter((element) => element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  zoomOut.addEventListener('click', () => setZoom(scale / 1.25, false));
  zoomIn.addEventListener('click', () => setZoom(scale * 1.25, false));
  fit.addEventListener('click', () => setZoom(scale, true));
  scrollArea.addEventListener('scroll', scheduleCounter, { passive: true });
  new ResizeObserver(() => {
    if (!dialog.open || closing || !fitWidth) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => setZoom(scale, true), 90);
  }).observe(scrollArea);

  const touchDistance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  scrollArea.addEventListener('touchstart', (event) => {
    if (!viewer || !pagesElement.children.length || event.touches.length !== 2) return;
    const [a, b] = event.touches;
    const anchor = anchorAt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    if (!anchor) return;
    if (event.cancelable) event.preventDefault();
    const rect = pagesElement.getBoundingClientRect();
    pagesElement.style.transformOrigin = `${anchor.clientX - rect.left}px ${anchor.clientY - rect.top}px`;
    pinch = { distance: Math.max(1, touchDistance(a, b)), target: scale, anchor };
  }, { passive: false });
  scrollArea.addEventListener('touchmove', (event) => {
    if (!pinch || event.touches.length !== 2) return;
    if (event.cancelable) event.preventDefault();
    const [a, b] = event.touches;
    pinch.target = Math.max(.2, Math.min(4, scale * touchDistance(a, b) / pinch.distance));
    pagesElement.style.transform = `scale(${pinch.target / scale})`;
  }, { passive: false });
  const finishPinch = (event) => {
    if (!pinch || event.touches.length >= 2) return;
    const { target, anchor } = pinch;
    pinch = null;
    pagesElement.style.removeProperty('transform');
    if (event.type !== 'touchcancel') setZoom(target, false, anchor);
  };
  scrollArea.addEventListener('touchend', finishPinch);
  scrollArea.addEventListener('touchcancel', finishPinch);

  if (history.state?.cvPreview) openPreview(previewLinks[0], false);
})();
