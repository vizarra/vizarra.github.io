// Genera las imágenes para compartir (Open Graph, 1200 × 630) en public/og/: una por página y
// idioma, con el nombre, el rol y, en los casos, el título y la primera cifra destacada.
// Lee los textos del sitio ya construido, así que no repite ningún texto aquí.
//
// Uso (Playwright no es dependencia del sitio, solo de este script):
//   npm run build && npx astro preview --port 4321 &
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/og.mjs http://localhost:4321
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4321';
const slugs = readdirSync(new URL('../src/content/projects/', import.meta.url)).map((f) => f.replace(/\.md$/, ''));
const paginas = [
  ['/', 'home-es'],
  ['/en/', 'home-en'],
  ...slugs.flatMap((s) => [[`/proyectos/${s}/`, `${s}-es`], [`/en/projects/${s}/`, `${s}-en`]]),
];

const roles = {}; // el rol solo aparece en la portada de cada idioma (que va primero en la lista)
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light', reducedMotion: 'reduce' });
for (const [ruta, nombre] of paginas) {
  await page.goto(base + ruta, { waitUntil: 'networkidle' });
  // Se pinta dentro de la propia página: así usa sus fuentes y sus variables de color
  const idioma = nombre.endsWith('-en') ? 'en' : 'es';
  roles[idioma] ??= await page.$eval('.role', (el) => el.textContent.trim());
  await page.evaluate((rol) => {
    const q = (s) => document.querySelector(s)?.textContent.trim() ?? '';
    const esCaso = !!document.querySelector('.project-head');
    const datos = {
      nombre: q('.brand').replace(/^vz\s*/, ''),
      titulo: esCaso ? q('.project-head h1') : q('#h-nombre'),
      rol,
      entradilla: esCaso ? '' : q('.hero .pitch'),
      cifra: esCaso ? q('.figures .figure dd .mono') : '',
      etiqueta: esCaso ? q('.figures .figure dt') : '',
      web: location.host === 'vizarra.github.io' ? location.host : 'vizarra.github.io',
    };
    const e = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    document.documentElement.className = '';
    document.body.innerHTML = `
      <div class="og">
        <p class="og-marca"><span class="brand-mark mono">vz</span> ${esCaso ? e(datos.nombre) : ''}</p>
        <div>
          <p class="og-titulo">${e(datos.titulo)}</p>
          <p class="og-linea">${e(datos.rol)}</p>
          ${datos.entradilla ? `<p class="og-entradilla">${e(datos.entradilla)}</p>` : ''}
        </div>
        ${datos.cifra ? `<p class="og-cifra"><span class="mono">${e(datos.cifra)}</span> <span class="og-etiqueta">${e(datos.etiqueta)}</span></p>` : '<p></p>'}
        <p class="og-web mono">${datos.web}</p>
      </div>
      <style>
        body { margin: 0; background: var(--bg); }
        .og { box-sizing: border-box; width: 1200px; height: 630px; padding: 64px 72px; display: grid; grid-template-rows: auto 1fr auto auto; gap: 28px;
              border-left: 16px solid var(--accent); background: var(--bg); color: var(--text); }
        .og p { margin: 0; }
        .og-marca { display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 600; }
        .og .brand-mark { width: 52px; height: 52px; font-size: 22px; border-radius: 10px; }
        .og > div { align-self: center; }
        .og-titulo { font-size: 72px; font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; }
        .og-linea { margin-top: 20px !important; font-size: 30px; line-height: 1.35; color: var(--accent); font-weight: 500; }
        .og-entradilla { margin-top: 16px !important; font-size: 26px; line-height: 1.45; color: var(--muted); max-width: 980px; }
        .og-cifra { display: flex; align-items: baseline; gap: 20px; font-size: 64px; font-weight: 600; letter-spacing: -0.03em; }
        .og-etiqueta { font-size: 26px; font-weight: 400; letter-spacing: 0; color: var(--muted); }
        .og-web { font-size: 22px; color: var(--muted); }
      </style>`;
  }, roles[idioma]);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`../public/og/${nombre}.png`, import.meta.url).pathname });
  console.log('og/' + nombre + '.png');
}
await browser.close();
