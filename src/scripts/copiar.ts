// Botón «Copiar» junto al email de Contacto: copia la dirección al portapapeles y lo confirma
// en el propio botón y en un role="status" para el lector de pantalla. Sin API de portapapeles
// (o sin JavaScript) el botón no aparece y queda el enlace mailto.
const boton = document.querySelector<HTMLButtonElement>('.copy-mail');
if (boton && navigator.clipboard) {
  const etiqueta = boton.querySelector('.copy-label')!;
  const estado = boton.parentElement!.querySelector('.copy-status')!;
  const texto = etiqueta.textContent;
  let espera = 0;
  boton.hidden = false;
  boton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(boton.dataset.copy!);
      etiqueta.textContent = estado.textContent = boton.dataset.done!;
      boton.classList.add('copiado');
      clearTimeout(espera);
      espera = window.setTimeout(() => { etiqueta.textContent = texto; estado.textContent = ''; boton.classList.remove('copiado'); }, 2000);
    } catch { /* sin permiso: queda el enlace mailto */ }
  });
}
export {};
