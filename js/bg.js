// Плывущие вверх иконки на фоне: случайное место, размер, скорость и наклон до ±45°
(() => {
  const ICONS = ['bash', 'dart', 'denizen', 'git', 'glsl', 'java', 'shell', 'vulkan'];
  const rand = (a, b) => a + Math.random() * (b - a);
  const box = document.createElement('div');
  box.className = 'bg-icons';
  box.setAttribute('aria-hidden', 'true');

  const count = Math.min(14, Math.max(6, Math.round(innerWidth / 110)));   // меньше иконок на узких экранах
  let pool = [];
  for (let i = 0; i < count; i++) {
    if (!pool.length) pool = ICONS.slice().sort(() => Math.random() - 0.5); // перемешиваем, чтобы иконки чередовались
    const img = new Image();
    img.className = 'bg-icon';
    img.alt = '';
    img.src = `assets/icons/${pool.pop()}.svg`;
    const dur = rand(35, 70);                                               // секунд на путь снизу вверх
    img.style.cssText =
      `--x:${rand(2, 96).toFixed(1)}%;--y:${rand(5, 95).toFixed(1)}%;--size:${rand(28, 64).toFixed(0)}px;` +
      `--rot:${rand(-45, 45).toFixed(1)}deg;--o:${rand(0.07, 0.17).toFixed(2)};` +
      `--dur:${dur.toFixed(1)}s;--delay:${(-rand(0, dur)).toFixed(1)}s`;    // отрицательная задержка = иконки сразу «в пути»
    box.append(img);
  }
  document.body.prepend(box);
})();
