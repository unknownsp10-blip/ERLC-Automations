// Moves the background grid opposite to the cursor, with smooth easing.
(() => {
  const grid = document.querySelector('.grid-bg');
  if (!grid || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const STRENGTH = 0.08; // higher = more movement
  let tx = 0, ty = 0, x = 0, y = 0, running = false;
  function frame() {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    grid.style.setProperty('--x', x.toFixed(2) + 'px');
    grid.style.setProperty('--y', y.toFixed(2) + 'px');
    running = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1;
    if (running) requestAnimationFrame(frame);
  }
  addEventListener('pointermove', e => {
    tx = -(e.clientX - innerWidth / 2) * STRENGTH;
    ty = -(e.clientY - innerHeight / 2) * STRENGTH;
    if (!running) { running = true; requestAnimationFrame(frame); }
  });
})();
