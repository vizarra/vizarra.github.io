// Genera el CV en PDF (public/cv/ y public/en/cv/) imprimiendo la página /cv del sitio construido,
// con sus estilos @media print, y anota páginas y tamaño en src/cv-pdf.json para el botón.
// Después hay que volver a construir el sitio para que el botón muestre las cifras nuevas.
//
// Uso (Playwright no es dependencia del sitio, solo de este script):
//   npm run build && npx astro preview --port 4321 &
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/cv-pdf.mjs http://localhost:4321 && npm run build
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4321';
const salida = [
  ['es', '/cv/', 'cv/vicente-zambrana-arranz-cv.pdf'],
  ['en', '/en/cv/', 'en/cv/vicente-zambrana-arranz-cv-en.pdf'],
];
const info = {};
const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: 'light' });
for (const [lang, ruta, archivo] of salida) {
  await page.goto(base + ruta, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const destino = new URL(`../public/${archivo}`, import.meta.url);
  mkdirSync(new URL('.', destino), { recursive: true });
  await page.pdf({ path: destino.pathname, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
  const bytes = readFileSync(destino);
  const pages = (bytes.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  info[lang] = { pages, kb: Math.round(bytes.length / 1024) };
  console.log(archivo, info[lang]);
}
await browser.close();
writeFileSync(new URL('../src/cv-pdf.json', import.meta.url), JSON.stringify(info, null, 2) + '\n');
