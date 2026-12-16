export type Lang = 'es' | 'en';

export const ui = {
  es: {
    htmlTitle: 'Vicente Zambrana Arranz · Proyectos',
    description: 'Desarrollador backend · APIs, bases de datos e IA aplicada. Proyectos con cifras medidas.',
    skip: 'Saltar al contenido',
    intro: 'Desarrollador backend · APIs, bases de datos e IA aplicada',
    about: 'Sobre mí',
    aboutText: 'Titulado en Desarrollo de Aplicaciones Web (DAW) y estudiante del Grado en Ingeniería Informática en UTAMED. Trabajo como técnico de I+D en inteligencia artificial en la Universidad de Málaga, donde desarrollo asistentes basados en LLM. Programo a diario con Claude Code y diseño flujos de desarrollo con varios agentes de IA: un revisor que trabaja en un contexto separado y evaluación automatizada, midiendo coste, duración y calidad según la combinación de modelos.',
    introNote: 'Cada cifra de esta página sale de algo ejecutado o medido; al lado se indica la fuente.',
    projects: 'Proyectos',
    skills: 'Habilidades',
    skillsNote: 'Solo lo que respaldan estos proyectos.',
    backedBy: 'En',
    contact: 'Contacto',
    privateCode: 'Código privado',
    repo: 'Código en GitHub',
    details: 'Ver detalles',
    detailsOf: 'Detalles de',
    back: '← Todos los proyectos',
    achievements: 'Resultados',
    decision: 'Decisión técnica',
    limits: 'Límites',
    gallery: 'Capturas',
    architecture: 'Arquitectura',
    stack: 'Stack',
    otherLang: 'English',
    otherLangLabel: 'Read in English',
    footer: 'Sitio estático hecho con Astro y publicado en GitHub Pages.',
  },
  en: {
    htmlTitle: 'Vicente Zambrana Arranz · Projects',
    description: 'Backend developer · APIs, databases and applied AI. Projects with measured figures.',
    skip: 'Skip to content',
    intro: 'Backend developer · APIs, databases and applied AI',
    about: 'About me',
    aboutText: "I hold a higher vocational diploma in Web Application Development (DAW) and I'm studying for a Bachelor's degree in Computer Engineering at UTAMED. I work as an AI R&D technician at the University of Málaga, where I build LLM-based assistants. I code daily with Claude Code and design development workflows with several AI agents: a reviewer that works in a separate context and automated evaluation, measuring cost, duration and quality for each combination of models.",
    introNote: 'Every figure on this page comes from something that was run or measured; its source is shown next to it.',
    projects: 'Projects',
    skills: 'Skills',
    skillsNote: 'Only what these projects back up.',
    backedBy: 'In',
    contact: 'Contact',
    privateCode: 'Private code',
    repo: 'Code on GitHub',
    details: 'See details',
    detailsOf: 'Details of',
    back: '← All projects',
    achievements: 'Results',
    decision: 'Technical decision',
    limits: 'Limits',
    gallery: 'Screenshots',
    architecture: 'Architecture',
    stack: 'Stack',
    otherLang: 'Español',
    otherLangLabel: 'Leer en español',
    footer: 'Static site built with Astro and hosted on GitHub Pages.',
  },
} as const;

export const contact = {
  email: 'zambranauma@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vicente-zambrana-arranz',
  linkedinLabel: 'linkedin.com/in/vicente-zambrana-arranz',
};

/** Ruta de la página de un proyecto en cada idioma */
export const projectPath = (lang: Lang, id: string) =>
  lang === 'es' ? `/proyectos/${id}/` : `/en/projects/${id}/`;
export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');

/** Habilidades agrupadas, backend primero; cada grupo dice qué proyectos lo respaldan */
export const skills: { group: Record<Lang, string>; items: Record<Lang, string[]>; projects: string[] }[] = [
  {
    group: { es: 'Backend', en: 'Backend' },
    items: {
      es: ['Node.js', 'NestJS', 'Express', 'Rust', 'Python', 'APIs REST', 'OpenAPI', 'Server-Sent Events'],
      en: ['Node.js', 'NestJS', 'Express', 'Rust', 'Python', 'REST APIs', 'OpenAPI', 'Server-Sent Events'],
    },
    projects: ['horapp', 'cv-tailor-bot', 'monitor-uso-claude', 'lol-worlds-predictor'],
  },
  {
    group: { es: 'Bases de datos', en: 'Databases' },
    items: {
      es: ['PostgreSQL', 'Row-Level Security', 'Prisma', 'Migraciones SQL'],
      en: ['PostgreSQL', 'Row-Level Security', 'Prisma', 'SQL migrations'],
    },
    projects: ['horapp'],
  },
  {
    group: { es: 'Datos y modelos', en: 'Data and models' },
    items: {
      es: ['DuckDB', 'pandas', 'scikit-learn', 'Bradley–Terry', 'Backtest walk-forward', 'Calibración de probabilidades'],
      en: ['DuckDB', 'pandas', 'scikit-learn', 'Bradley–Terry', 'Walk-forward backtesting', 'Probability calibration'],
    },
    projects: ['lol-worlds-predictor'],
  },
  {
    group: { es: 'IA local', en: 'Local AI' },
    items: {
      es: ['Ollama', 'Prompts con salida JSON'],
      en: ['Ollama', 'Prompts with JSON output'],
    },
    projects: ['cv-tailor-bot'],
  },
  {
    group: { es: 'Frontend y escritorio', en: 'Frontend and desktop' },
    items: { es: ['React', 'TypeScript', 'Vite', 'Tauri 2'], en: ['React', 'TypeScript', 'Vite', 'Tauri 2'] },
    projects: ['cv-tailor-bot', 'monitor-uso-claude'],
  },
  {
    group: { es: 'Calidad y entrega', en: 'Quality and delivery' },
    items: {
      es: ['Jest', 'pytest', 'node:test', 'supertest', 'cargo test', 'ruff', 'ESLint', 'clippy', 'Docker Compose', 'GitHub Actions', 'Releases multiplataforma'],
      en: ['Jest', 'pytest', 'node:test', 'supertest', 'cargo test', 'ruff', 'ESLint', 'clippy', 'Docker Compose', 'GitHub Actions', 'Cross-platform releases'],
    },
    projects: ['horapp', 'lol-worlds-predictor', 'cv-tailor-bot', 'monitor-uso-claude'],
  },
];
