// Ilumina las conexiones y nodos cercanos al puntero, como una señal que sale de ese punto
// hacia la derecha (tres capas, en cascada). Solo con ratón y sin reducir movimiento; solo
// trabaja en el fotograma siguiente a un movimiento del ratón (nada en reposo ni con la pestaña
// oculta) y nada con las animaciones pausadas (movimiento.ts). Las posiciones de los nodos vienen precalculadas en el SVG (data-n, data-e).
const svg = document.querySelector<HTMLElement>('.net');
if (svg && matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  const nodos = svg.dataset.n!.split(';').map((t) => t.split(',').map(Number));
  const sale: number[][] = nodos.map(() => []);
  for (const t of svg.dataset.e!.split(';')) { const [a, b] = t.split(',').map(Number); sale[a].push(b); }
  const capas = svg.querySelectorAll<HTMLElement>('.net-glow');
  // el radio se lee una vez (leer estilos en cada movimiento obligaría a recalcularlos)
  const R = parseFloat(getComputedStyle(svg).getPropertyValue('--net-hover-radius')) || 110;
  const NIVEL = [1, 0.55, 0.25]; // cada nivel de la cascada, más débil que el anterior
  let x = 0, y = 0, pendiente = 0, ultimo = '';
  const pinta = () => {
    pendiente = 0;
    const W = innerWidth / 1000, H = innerHeight / 1000;
    const cerca = nodos.map((n, i) => [Math.hypot(n[0] * W - x, n[1] * H - y), i]).filter((d) => d[0] < R)
      .sort((a, b) => a[0] - b[0]).slice(0, 2).map((d) => d[1]);
    const clave = cerca.join();
    if (clave === ultimo) return;
    ultimo = clave;
    let nivel = cerca;
    for (let i = 0; i < 3; i++) {
      const siguiente = [...new Set(nivel.flatMap((a) => sale[a]))];
      const [e, n] = capas[i].querySelectorAll('path');
      e.setAttribute('d', nivel.flatMap((a) => sale[a].map((b) => `M${nodos[a][0]} ${nodos[a][1]}L${nodos[b][0]} ${nodos[b][1]}`)).join(''));
      n.setAttribute('d', nivel.map((a) => `M${nodos[a][0]} ${nodos[a][1]}h0`).join(''));
      capas[i].animate(cerca.length ? [{ opacity: 0 }, { opacity: NIVEL[i] }] : [{ opacity: 0 }], { duration: 600, delay: cerca.length ? i * 200 : 0, fill: 'both', easing: 'ease-out' });
      nivel = siguiente;
    }
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || document.documentElement.classList.contains('sin-movimiento')) return;
    x = e.clientX; y = e.clientY;
    if (!pendiente && !document.hidden) pendiente = requestAnimationFrame(pinta);
  }, { passive: true });
}
