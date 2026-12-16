# vizarra.github.io

Portfolio de proyectos: https://vizarra.github.io (español) · https://vizarra.github.io/en/ (English).

Sitio estático con [Astro](https://astro.build), publicado en GitHub Pages con GitHub Actions en cada push a `main`.

## Añadir un proyecto

Crea un fichero en `src/content/projects/<id>.md`. Todo va en el frontmatter, en español (`es`) y en inglés (`en`): frase de valor, 2–3 logros con su fuente, decisión técnica y límites. Pon las imágenes en `src/assets/<id>/`. El esquema (`src/content.config.ts`) se comprueba al compilar, así que un campo que falte o sobre rompe el build. Cada cifra debe salir de algo medido y llevar su fuente.

## Desarrollo

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # astro check + build en dist/
npm run preview   # sirve dist/
```

## Licencia

Código bajo licencia MIT ([LICENSE](LICENSE)). Las capturas y los textos de los proyectos son de su autor.
