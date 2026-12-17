// Redibuja la curva de Lissajous de la cabecera unas 30 veces por segundo: x = sin(3t + δ),
// y = sin(2t), con la relación 3:2 fija y solo el desfase δ avanzando (cada fotograma es una
// curva de Lissajous real). requestAnimationFrame no se ejecuta con la pestaña oculta; además
// se para si la curva sale de la pantalla o está oculta (en móvil no se muestra).
const path = document.querySelector<SVGPathElement>('.lissajous path');
if (path && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const N = 240, s = 0.92;
  // --curve-speed: radianes de δ por segundo (CSS, para ajustarlo sin tocar el script)
  const v = parseFloat(getComputedStyle(path).getPropertyValue('--curve-speed')) || 0.12;
  let visible = false, corriendo = false, anterior = 0;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !corriendo) { corriendo = true; requestAnimationFrame(paso); }
  }).observe(path);
  const paso = (ms: number) => {
    if (!visible) { corriendo = false; return; }
    if (ms - anterior > 33) {
      anterior = ms;
      const delta = Math.PI / 4 + (ms / 1000) * v;
      let d = '';
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * 2 * Math.PI;
        d += (i ? 'L' : 'M') + (Math.sin(3 * t + delta) * s).toFixed(3) + ' ' + (Math.sin(2 * t) * s).toFixed(3);
      }
      path.setAttribute('d', d);
    }
    requestAnimationFrame(paso);
  };
}
