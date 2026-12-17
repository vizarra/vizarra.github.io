// Redibuja la curva de Lissajous de la cabecera unas 30 veces por segundo. requestAnimationFrame
// no se ejecuta con la pestaña oculta; además se para si la curva sale de la pantalla.
const path = document.querySelector<SVGPathElement>('.lissajous path');
if (path && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const N = 240, s = 0.92;
  // --curve-speed: radianes de δ por segundo (CSS, para ajustarlo sin tocar el script)
  // --curve-morph: 1 cambia también la relación a:b; 0, solo δ
  const cs = getComputedStyle(path);
  const v = parseFloat(cs.getPropertyValue('--curve-speed')) || 0.12;
  const morph = parseFloat(cs.getPropertyValue('--curve-morph')) || 0;
  let visible = false, corriendo = false, anterior = 0;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !corriendo) { corriendo = true; requestAnimationFrame(paso); }
  }).observe(path);
  const paso = (ms: number) => {
    if (!visible) { corriendo = false; return; }
    if (ms - anterior > 33) {
      anterior = ms;
      const seg = ms / 1000, delta = Math.PI / 4 + seg * v;
      // 0 → 3:2, 1 → 5:4; la mayor parte del tiempo en una forma pura y el paso, suave
      let m = Math.min(1, Math.max(0, ((1 - Math.cos(seg * v * 0.3)) / 2 - 0.3) / 0.4));
      m = morph * m * m * (3 - 2 * m);
      let d = '';
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * 2 * Math.PI;
        const x = (1 - m) * Math.sin(3 * t + delta) + m * Math.sin(5 * t + delta);
        const y = (1 - m) * Math.sin(2 * t) + m * Math.sin(4 * t);
        d += (i ? 'L' : 'M') + (x * s).toFixed(3) + ' ' + (y * s).toFixed(3);
      }
      path.setAttribute('d', d);
    }
    requestAnimationFrame(paso);
  };
}
