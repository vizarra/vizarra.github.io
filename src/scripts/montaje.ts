// La página «se monta»: cada bloque se anima una sola vez al entrar en pantalla, igual en todos
// los navegadores (IntersectionObserver; la animación es una transición de CSS, 500-700 ms).
// - Lo que ya se ve al cargar queda colocado, sin animar.
// - Sin JavaScript o con movimiento reducido no se oculta nada (el CSS solo actúa con .montar).
// - Botón «volver arriba»: .arriba mientras la cabecera está cerca y .final cuando se ve el pie
//   (en pantallas estrechas solo aparece al final, para no tapar contenido).
const html = document.documentElement;
if ('IntersectionObserver' in window) {
  html.classList.add('con-js');
  const cab = document.querySelector('.site-header');
  if (cab) new IntersectionObserver(([e]) => html.classList.toggle('arriba', e.isIntersecting), { rootMargin: '400px 0px 0px 0px' }).observe(cab);
  const pie = document.querySelector('.site-footer');
  if (pie) new IntersectionObserver(([e]) => html.classList.toggle('final', e.isIntersecting), { threshold: 0.85 }).observe(pie);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const bloques = document.querySelectorAll('.row, .section > .panel, #h-proyectos, .skill-group');
    const iniciar = () => {
      // Antes de ocultar nada, lo que ya está en pantalla (aunque solo asome) se marca como colocado
      for (const el of bloques) {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('visto');
      }
      html.classList.add('montar');
      const io = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
      }, { rootMargin: '0px 0px -8% 0px' });
      for (const el of bloques) if (!el.classList.contains('visto')) io.observe(el);
    };
    // Las posiciones valen cuando las fuentes ya están puestas (WebKit ejecuta esto antes);
    // con un tope de 1 s. Mientras tanto no se oculta nada, así que no hay parpadeo.
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1000))]).then(() => requestAnimationFrame(iniciar));
  }
}
