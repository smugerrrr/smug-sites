(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let leaving = false;
  addEventListener('pageshow', () => {
    leaving = false;
    document.body.classList.remove('is-leaving');
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target || reduced.matches) return;
    const href = link.getAttribute('href');
    if (!/^(index|works)\.html$/.test(href) && !/^projects\/[^/]+\/index\.html$/.test(href)) return;
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = href; }, 180);
  });
  const fine = matchMedia('(pointer: fine)');
  const glow = document.querySelector('.cursor-glow');
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, tracking = false, running = false;
  function follow() {
    x += (tx - x) * .13;
    y += (ty - y) * .13;
    glow.style.setProperty('--cx', x + 'px');
    glow.style.setProperty('--cy', y + 'px');
    if (Math.abs(tx - x) + Math.abs(ty - y) > .2) requestAnimationFrame(follow);
    else running = false;
  }
  if (glow && fine.matches && !reduced.matches) {
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      if (!tracking) {
        x = tx; y = ty; tracking = true;
        glow.classList.add('visible');
      }
      if (!running) { running = true; requestAnimationFrame(follow); }
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      tracking = false;
      glow.classList.remove('visible');
    });
  }
})();
