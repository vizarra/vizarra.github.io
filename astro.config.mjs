// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vizarra.github.io',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
