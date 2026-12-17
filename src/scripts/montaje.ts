// Respaldo para navegadores sin animation-timeline (Firefox):
// - efectos de scroll: marca cada bloque como «visto» en cuanto asoma por abajo y el CSS lo coloca
//   con una transición. Solo oculta algo si este script se ejecuta (pone .montar en <html>);
// - botón «volver arriba»: lo oculta (.arriba) mientras la cabecera está cerca.
if (!CSS.supports('animation-timeline: scroll()') && 'IntersectionObserver' in window) {
  const html = document.documentElement;
  html.classList.add('con-js');
  const cab = document.querySelector('.site-header');
  if (cab) new IntersectionObserver(([e]) => html.classList.toggle('arriba', e.isIntersecting), { rootMargin: '400px 0px 0px 0px' }).observe(cab);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    html.classList.add('montar');
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -4% 0px' });
    document.querySelectorAll('.row-media, .row-body, .row .tags, .figures, .skill-group, .section > .panel, #h-proyectos').forEach((el) => io.observe(el));
  }
}
