// Filtro del CV: al pulsar una habilidad, se resaltan las entradas (puestos, proyectos y estudios)
// que la usan y, bajo las habilidades, aparece la lista de esas entradas con enlace a cada una
// (pueden estar lejos en la página). Las demás entradas no cambian, para no perder contraste.
// Una sola habilidad a la vez; pulsarla otra vez o Escape quita el filtro. La lista va en un
// role="status", así que el lector de pantalla la anuncia.
const cv = document.querySelector<HTMLElement>('.cv');
if (cv) {
  const botones = [...cv.querySelectorAll<HTMLButtonElement>('.cv-skill')];
  const entradas = [...cv.querySelectorAll<HTMLElement>('.cv-entry')];
  const estado = cv.querySelector<HTMLElement>('.cv-status')!;
  cv.classList.add('cv-interactivo');

  const filtrar = (boton: HTMLButtonElement | null) => {
    const id = boton?.dataset.skill;
    for (const b of botones) b.setAttribute('aria-pressed', String(b === boton));
    cv.classList.toggle('cv-filtrando', !!id);
    const coinciden = entradas.filter((e) => {
      const si = !!id && e.dataset.skills!.split(' ').includes(id);
      e.classList.toggle('cv-coincide', si);
      return si;
    });
    estado.replaceChildren();
    if (!id) return;
    const n = coinciden.length;
    estado.append((n === 1 ? cv.dataset.statusOne! : cv.dataset.statusMany!).replace('{n}', String(n)).replace('{skill}', boton!.textContent!.trim()) + ' ');
    coinciden.forEach((e, i) => {
      const a = document.createElement('a');
      a.href = `#${e.id}`;
      a.textContent = e.querySelector('h3')!.textContent;
      estado.append(a, i < n - 1 ? ' · ' : '');
    });
  };

  for (const b of botones) {
    b.addEventListener('click', () => filtrar(b.getAttribute('aria-pressed') === 'true' ? null : b));
  }
  cv.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cv.classList.contains('cv-filtrando')) filtrar(null);
  });
}
export {};
