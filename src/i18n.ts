export type Lang = 'es' | 'en';

export const ui = {
  es: {
    htmlTitle: 'Vicente Zambrana Arranz · Proyectos',
    description: 'Desarrollador backend · APIs, bases de datos e IA aplicada. Proyectos con cifras medidas.',
    skip: 'Saltar al contenido',
    name: 'Vicente Zambrana Arranz',
    role: 'Desarrollador backend · APIs, bases de datos e IA aplicada',
    pitch: 'Construyo APIs y herramientas con tests y CI: de una API multi-tenant sobre PostgreSQL a asistentes con modelos de lenguaje que corren en local.',
    about: 'Sobre mí',
    aboutText: 'Titulado en Desarrollo de Aplicaciones Web (DAW) y estudiante del Grado en Ingeniería Informática en UTAMED. Trabajo como técnico de I+D en inteligencia artificial en la Universidad de Málaga, donde desarrollo asistentes basados en LLM. Programo a diario con Claude Code y diseño flujos de desarrollo con varios agentes de IA: un revisor que trabaja en un contexto separado y evaluación automatizada, midiendo coste, duración y calidad según la combinación de modelos.',
    projects: 'Proyectos',
    skills: 'Habilidades',
    skillsNote: 'Las que respaldan los proyectos de esta página.',
    contact: 'Contacto',
    privateCode: 'Código privado',
    repo: 'Código en GitHub',
    repoLong: 'Código en GitHub',
    details: 'Ver proyecto',
    detailsOf: 'Ver el proyecto',
    email: 'Email',
    contactText: '¿Hablamos? Escríbeme o búscame en LinkedIn.',
    howMeasured: 'Cómo se ha medido',
    back: 'Todos los proyectos',
    achievements: 'Resultados',
    decision: 'Decisión técnica',
    limits: 'Límites',
    next: 'Siguiente versión',
    gallery: 'Capturas',
    architecture: 'Arquitectura',
    stack: 'Stack',
    menu: 'Menú',
    nav: 'Principal',
    repoOf: 'Repositorio',
    source: 'Fuente de la cifra',
    result: 'Resultado',
    backToResult: 'Volver al resultado',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'Esta dirección no existe o ha cambiado.',
    notFoundHome: 'Ir a la portada',
    otherLang: 'English',
    otherLangLabel: 'Read in English',
    footer: 'Sitio estático hecho con Astro y publicado en GitHub Pages.',
  },
  en: {
    htmlTitle: 'Vicente Zambrana Arranz · Projects',
    description: 'Backend developer · APIs, databases and applied AI. Projects with measured figures.',
    skip: 'Skip to content',
    name: 'Vicente Zambrana Arranz',
    role: 'Backend developer · APIs, databases and applied AI',
    pitch: 'I build APIs and tools with tests and CI: from a multi-tenant API on PostgreSQL to assistants with language models that run locally.',
    about: 'About me',
    aboutText: "I hold a higher vocational diploma in Web Application Development (DAW) and I'm studying for a Bachelor's degree in Computer Engineering at UTAMED. I work as an AI R&D technician at the University of Málaga, where I build LLM-based assistants. I code daily with Claude Code and design development workflows with several AI agents: a reviewer that works in a separate context and automated evaluation, measuring cost, duration and quality for each combination of models.",
    projects: 'Projects',
    skills: 'Skills',
    skillsNote: 'The ones the projects on this page back up.',
    contact: 'Contact',
    privateCode: 'Private code',
    repo: 'Code on GitHub',
    repoLong: 'Code on GitHub',
    details: 'View project',
    detailsOf: 'View the project',
    email: 'Email',
    contactText: 'Let’s talk. Email me or find me on LinkedIn.',
    howMeasured: 'How it was measured',
    back: 'All projects',
    achievements: 'Results',
    decision: 'Technical decision',
    limits: 'Limits',
    next: 'Next version',
    gallery: 'Screenshots',
    architecture: 'Architecture',
    stack: 'Stack',
    menu: 'Menu',
    nav: 'Main',
    repoOf: 'Repository',
    source: 'Source of the figure',
    result: 'Result',
    backToResult: 'Back to the result',
    notFoundTitle: 'Page not found',
    notFoundText: 'This address does not exist or has changed.',
    notFoundHome: 'Go to the home page',
    otherLang: 'Español',
    otherLangLabel: 'Leer en español',
    footer: 'Static site built with Astro and hosted on GitHub Pages.',
  },
} as const;

export const contact = {
  email: 'zambranauma@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vicente-zambrana-arranz',
  linkedinLabel: 'linkedin.com/in/vicente-zambrana-arranz',
  github: 'https://github.com/vizarra',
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
      es: ['Node.js', 'NestJS', 'Express', 'PHP', 'Laravel', 'Java', 'Rust', 'Python', 'APIs REST', 'OpenAPI', 'Server-Sent Events'],
      en: ['Node.js', 'NestJS', 'Express', 'PHP', 'Laravel', 'Java', 'Rust', 'Python', 'REST APIs', 'OpenAPI', 'Server-Sent Events'],
    },
    projects: ['horapp', 'aprende-a-programar', 'cv-tailor-bot', 'monitor-uso-claude', 'lol-worlds-predictor'],
  },
  {
    group: { es: 'Bases de datos', en: 'Databases' },
    items: {
      es: ['PostgreSQL', 'Row-Level Security', 'Prisma', 'Migraciones SQL', 'SQLite', 'JDBC'],
      en: ['PostgreSQL', 'Row-Level Security', 'Prisma', 'SQL migrations', 'SQLite', 'JDBC'],
    },
    projects: ['horapp', 'aprende-a-programar'],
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
    items: { es: ['React', 'Vue', 'Inertia', 'TypeScript', 'Vite', 'Tauri 2'], en: ['React', 'Vue', 'Inertia', 'TypeScript', 'Vite', 'Tauri 2'] },
    projects: ['cv-tailor-bot', 'aprende-a-programar', 'monitor-uso-claude'],
  },
  {
    group: { es: 'Calidad y entrega', en: 'Quality and delivery' },
    items: {
      es: ['Jest', 'PHPUnit', 'pytest', 'node:test', 'supertest', 'cargo test', 'ruff', 'ESLint', 'clippy', 'Docker', 'Docker Compose', 'GitHub Actions', 'Releases multiplataforma'],
      en: ['Jest', 'PHPUnit', 'pytest', 'node:test', 'supertest', 'cargo test', 'ruff', 'ESLint', 'clippy', 'Docker', 'Docker Compose', 'GitHub Actions', 'Cross-platform releases'],
    },
    projects: ['horapp', 'aprende-a-programar', 'lol-worlds-predictor', 'cv-tailor-bot', 'monitor-uso-claude'],
  },
];
