// Un fichero .md por proyecto en src/content/projects: añadir un proyecto es añadir un fichero.
// Todo va en el frontmatter, en español (es) y en inglés (en). El esquema se comprueba al compilar.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const texto = z.object({ es: z.string(), en: z.string() });

const idioma = z.object({
  // Frase corta para la portada; tagline es la entradilla de la página del proyecto
  summary: z.string(),
  // 1 o 2 cifras destacadas en la portada (la fuente de cada una está en achievements)
  highlights: z
    // ref: número (desde 1) del logro de achievements que respalda la cifra
    .array(z.object({ value: z.string(), label: z.string(), ref: z.number().int().min(1) }))
    .min(1)
    .max(2),
  tagline: z.string(),
  // Cada logro lleva su fuente: "medido" (lo ejecutamos) o "contado"/documento
  achievements: z
    .array(z.object({ text: z.string(), source: z.string() }))
    .min(2)
    .max(3),
  decision: z.object({ title: z.string(), body: z.array(z.string()) }).optional(),
  limits: z.array(z.string()).default([]),
  // Lo que hace falta para el siguiente paso; se dice como plan, no como hecho
  next: z.array(z.string()).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: texto,
      // Nombre del repositorio, que se muestra bajo el título
      repoName: z.string(),
      stack: z.array(z.string()),
      repo: z.url().optional(),
      private: z.boolean().default(false),
      demo: z.url().optional(),
      release: z.object({ label: z.string(), url: z.url() }).optional(),
      // Portada: una imagen 16:10 o, en su lugar, un esquema hecho en HTML
      cover: image().optional(),
      figure: z.enum(['horapp-rls']).optional(),
      // Portada 16:10 compuesta sin recortes; versión inglesa si la hay (gráficos con texto)
      coverEn: image().optional(),
      coverAlt: texto.optional(),
      gallery: z
        .array(z.object({ src: image(), srcEn: image().optional(), alt: texto, caption: texto.optional() }))
        .default([]),
      diagram: z.enum(['cv-tailor-bot']).optional(),
      es: idioma,
      en: idioma,
    })
    .refine((d) => d.figure || (d.cover && d.coverAlt), { message: 'Cada proyecto necesita figure, o cover con coverAlt' })
    .refine((d) => ['es', 'en'].every((l) => d[l as 'es'].highlights.every((h) => h.ref <= d[l as 'es'].achievements.length)), {
      message: 'Cada cifra destacada debe apuntar a un logro existente',
    }),
});

export const collections = { projects };
