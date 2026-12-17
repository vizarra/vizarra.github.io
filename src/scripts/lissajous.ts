// Redibuja la curva de Lissajous de la cabecera unas 30 veces por segundo: x = sin(3t + δ),
// y = sin(2t), con la relación 3:2 fija y solo el desfase δ avanzando (cada fotograma es una
// curva de Lissajous real). requestAnimationFrame no se ejecuta con la pestaña oculta; además
// se para si la curva sale de la pantalla o está oculta (en móvil no se muestra) y mientras el
// visitante tenga pausadas las animaciones (.sin-movimiento en <html>, ver movimiento.ts).
const path = document.querySelector<SVGPathElement>('.lissajous path');
if (path && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const N = 240, s = 0.92;
  // --curve-speed: radianes de δ por segundo (CSS, para ajustarlo sin tocar el script)
  const v = parseFloat(getComputedStyle(path).getPropertyValue('--curve-speed')) || 0.12;
  const html = document.documentElement;
  // el desfase avanza solo mientras se anima: al reanudar sigue donde se quedó, sin saltos
  let visible = false, corriendo = false, anterior = 0, tiempo = 0, previo = 0;
  const arrancar = () => {
    if (visible && !corriendo && !html.classList.contains('sin-movimiento')) {
      corriendo = true; previo = 0; requestAnimationFrame(paso);
    }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }).observe(path);
  document.addEventListener('movimiento', arrancar);
  const paso = (ms: number) => {
    if (!visible || html.classList.contains('sin-movimiento')) { corriendo = false; return; }
    tiempo += previo ? Math.min(ms - previo, 100) : 0;
    previo = ms;
    if (ms - anterior > 33) {
      anterior = ms;
      const delta = Math.PI / 4 + (tiempo / 1000) * v;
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
