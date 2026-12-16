// Un fichero .md por proyecto en src/content/projects: añadir un proyecto es añadir un fichero.
// Todo va en el frontmatter, en español (es) y en inglés (en). El esquema se comprueba al compilar.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const texto = z.object({ es: z.string(), en: z.string() });

const idioma = z.object({
  tagline: z.string(),
  // Cada logro lleva su fuente: "medido" (lo ejecutamos) o "contado"/documento
  achievements: z
    .array(z.object({ text: z.string(), source: z.string() }))
    .min(2)
    .max(3),
  decision: z.object({ title: z.string(), body: z.array(z.string()) }).optional(),
  limits: z.array(z.string()).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      stack: z.array(z.string()),
      repo: z.url().optional(),
      private: z.boolean().default(false),
      demo: z.url().optional(),
      release: z.object({ label: z.string(), url: z.url() }).optional(),
      cover: image(),
      // Versión inglesa de la portada, si la hay (por ejemplo, un gráfico con textos en inglés)
      coverEn: image().optional(),
      coverAlt: texto,
      // cover: recorta para llenar la tarjeta; contain: la muestra entera (gráficos anchos)
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      gallery: z
        .array(z.object({ src: image(), srcEn: image().optional(), alt: texto, caption: texto.optional() }))
        .default([]),
      diagram: z.enum(['cv-tailor-bot']).optional(),
      es: idioma,
      en: idioma,
    }),
});

export const collections = { projects };
