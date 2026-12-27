(() => {
  // Change to false to disable the seasonal effect at any time.
  const enabled = true;
  const flakeCount = 28;

  if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const snowLayer = document.createElement('div');
  snowLayer.id = 'seasonal-snow';
  snowLayer.setAttribute('aria-hidden', 'true');

  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement('span');
    const size = 2 + Math.random() * 5;
    flake.className = 'seasonal-snowflake';
    flake.style.setProperty('--snow-left', `${Math.random() * 100}%`);
    flake.style.setProperty('--snow-size', `${size}px`);
    flake.style.setProperty('--snow-duration', `${8 + Math.random() * 9}s`);
    flake.style.setProperty('--snow-delay', `${-Math.random() * 16}s`);
    flake.style.setProperty('--snow-drift', `${-45 + Math.random() * 90}px`);
    flake.style.setProperty('--snow-opacity', `${0.35 + Math.random() * 0.55}`);
    snowLayer.appendChild(flake);
  }

  document.body.appendChild(snowLayer);
})();
