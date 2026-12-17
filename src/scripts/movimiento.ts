// Pausa de las animaciones automáticas (WCAG 2.2.2): las señales de la red del fondo y la curva
// de Lissajous se mueven sin fin, así que hace falta un control para pararlas.
// - El botón (en el pie) solo aparece cuando algo se mueve: pantalla ancha (en móvil no hay señales ni
//   curva) y sin «reducir movimiento» (que ya lo para todo desde CSS).
// - Pausado, <html> lleva .sin-movimiento: el CSS congela las señales y lissajous.ts deja de
//   redibujar. La elección se guarda para las demás páginas y visitas.
// - Avisa del cambio con el evento «movimiento» en document.
const html = document.documentElement;
const btn = document.querySelector<HTMLButtonElement>('.motion-toggle');
const CLAVE = 'movimiento';
const guardado = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
const aplicar = (pausado: boolean) => {
  html.classList.toggle('sin-movimiento', pausado);
  // el texto dice lo que hará el botón (sin aria-pressed, que con un texto que cambia confunde)
  if (btn) btn.textContent = pausado ? btn.dataset.reanudar! : btn.dataset.pausar!;
  document.dispatchEvent(new Event('movimiento'));
};
aplicar(guardado() === 'pausado');
if (btn) {
  const hayMovimiento = matchMedia('(min-width: 52.0625rem) and (prefers-reduced-motion: no-preference)');
  const mostrar = () => { btn.hidden = !hayMovimiento.matches; };
  mostrar();
  hayMovimiento.addEventListener('change', mostrar);
  btn.addEventListener('click', () => {
    const pausado = !html.classList.contains('sin-movimiento');
    try { localStorage.setItem(CLAVE, pausado ? 'pausado' : 'activo'); } catch { /* sin almacenamiento: vale para esta página */ }
    aplicar(pausado);
  });
}
export {}; // módulo: sus variables no se mezclan con las de los demás scripts
