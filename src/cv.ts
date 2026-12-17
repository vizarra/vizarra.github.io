// Datos del CV (página /cv y su PDF). Sale del CV en PDF de Vicente (dic 2026), sin el teléfono:
// no se publica en ningún sitio. Cada entrada lleva las habilidades que respalda (ids de
// cvSkills), y así el filtro de la página resalta dónde se usó cada una.
import type { Lang } from './i18n';

type T = Record<Lang, string>;

/** Habilidades del CV, por grupos y en el orden del CV */
export const cvSkills: { group: T; items: { id: string; label: T }[] }[] = [
  {
    group: { es: 'IA generativa y LLM', en: 'Generative AI and LLMs' },
    items: [
      { id: 'agentes', label: { es: 'Asistentes y agentes de IA', en: 'AI assistants and agents' } },
      { id: 'rag', label: { es: 'RAG', en: 'RAG' } },
      { id: 'prompt', label: { es: 'Prompt engineering (chain-of-thought)', en: 'Prompt engineering (chain-of-thought)' } },
      { id: 'mcp', label: { es: 'Tool calling y MCP', en: 'Tool calling and MCP' } },
      { id: 'llm-api', label: { es: 'APIs de LLM', en: 'LLM APIs' } },
      { id: 'eval', label: { es: 'Evaluación de modelos (coste, latencia y calidad)', en: 'Model evaluation (cost, latency and quality)' } },
    ],
  },
  {
    group: { es: 'Modelos open source y locales', en: 'Open-source and local models' },
    items: [
      { id: 'qwen', label: { es: 'Qwen', en: 'Qwen' } },
      { id: 'ollama', label: { es: 'Ollama', en: 'Ollama' } },
      { id: 'whisper', label: { es: 'Whisper', en: 'Whisper' } },
      { id: 'xtts', label: { es: 'XTTS-v2', en: 'XTTS-v2' } },
      { id: 'hf', label: { es: 'Hugging Face (entrenamiento de modelos pequeños, nivel inicial)', en: 'Hugging Face (training small models, beginner)' } },
    ],
  },
  {
    group: { es: 'Machine learning y datos', en: 'Machine learning and data' },
    items: [
      { id: 'python', label: { es: 'Python', en: 'Python' } },
      { id: 'sklearn', label: { es: 'scikit-learn', en: 'scikit-learn' } },
      { id: 'duckdb', label: { es: 'DuckDB', en: 'DuckDB' } },
      { id: 'corpus', label: { es: 'Preparación de corpus', en: 'Corpus preparation' } },
      { id: 'etl', label: { es: 'ETL y migración de datos', en: 'ETL and data migration' } },
    ],
  },
  {
    group: { es: 'Lenguajes', en: 'Languages' },
    items: [
      { id: 'js', label: { es: 'JavaScript', en: 'JavaScript' } },
      { id: 'ts', label: { es: 'TypeScript', en: 'TypeScript' } },
      { id: 'java', label: { es: 'Java', en: 'Java' } },
      { id: 'php', label: { es: 'PHP', en: 'PHP' } },
      { id: 'sql', label: { es: 'SQL', en: 'SQL' } },
      { id: 'plsql', label: { es: 'PL/SQL', en: 'PL/SQL' } },
    ],
  },
  {
    group: { es: 'Backend y APIs', en: 'Backend and APIs' },
    items: [
      { id: 'fastapi', label: { es: 'FastAPI', en: 'FastAPI' } },
      { id: 'node', label: { es: 'Node.js y Express', en: 'Node.js and Express' } },
      { id: 'nestjs', label: { es: 'NestJS', en: 'NestJS' } },
      { id: 'spring', label: { es: 'Spring Boot', en: 'Spring Boot' } },
      { id: 'laravel', label: { es: 'Laravel', en: 'Laravel' } },
      { id: 'rest', label: { es: 'APIs REST', en: 'REST APIs' } },
    ],
  },
  {
    group: { es: 'Bases de datos', en: 'Databases' },
    items: [
      { id: 'postgres', label: { es: 'PostgreSQL', en: 'PostgreSQL' } },
      { id: 'oracle', label: { es: 'Oracle', en: 'Oracle' } },
      { id: 'mongo', label: { es: 'MongoDB', en: 'MongoDB' } },
      { id: 'sqlite', label: { es: 'SQLite', en: 'SQLite' } },
    ],
  },
  {
    group: { es: 'Herramientas', en: 'Tools' },
    items: [
      { id: 'docker', label: { es: 'Docker', en: 'Docker' } },
      { id: 'git', label: { es: 'Git', en: 'Git' } },
      { id: 'gha', label: { es: 'GitHub Actions', en: 'GitHub Actions' } },
      { id: 'sonar', label: { es: 'SonarQube', en: 'SonarQube' } },
      { id: 'linux', label: { es: 'Linux (Ubuntu)', en: 'Linux (Ubuntu)' } },
      { id: 'claude-code', label: { es: 'Claude Code', en: 'Claude Code' } },
    ],
  },
];

export interface CvEntry {
  title: T;
  /** Empresa, centro o stack */
  org?: T;
  when?: T;
  bullets?: Record<Lang, string[]>;
  skills: string[];
  /** id del caso del portfolio que lo documenta */
  project?: string;
}

export const cvRole: T = {
  es: 'Desarrollador backend · APIs, bases de datos e IA aplicada',
  en: 'Backend developer · APIs, databases and applied AI',
};
export const cvPlace: T = { es: 'Málaga', en: 'Málaga, Spain' };

export const cvProfile: T = {
  es: 'Técnico de I+D en inteligencia artificial en la Universidad de Málaga: diseño de asistentes de IA generativa basados en LLM, preparación de corpus para RAG y clasificación automática de documentos con modelos de lenguaje. En proyectos propios, desarrollo en Python, machine learning con scikit-learn y modelos open source ejecutados en local (Qwen, Whisper, XTTS-v2), midiendo coste, rendimiento y calidad. Estudiante del Grado en Ingeniería Informática.',
  en: 'AI R&D technician at the University of Málaga: I design generative AI assistants based on LLMs, prepare corpora for RAG and classify documents automatically with language models. In my own projects I work with Python, machine learning with scikit-learn and open-source models running locally (Qwen, Whisper, XTTS-v2), measuring cost, performance and quality. Currently studying for a Bachelor’s degree in Computer Engineering.',
};

export const cvExperience: CvEntry[] = [
  {
    title: { es: 'Técnico de Investigación y Desarrollo en IA', en: 'AI Research and Development Technician' },
    org: { es: 'Universidad de Málaga', en: 'University of Málaga' },
    when: { es: 'feb. 2026 – actualidad · Málaga, híbrido', en: 'Feb 2026 – present · Málaga, hybrid' },
    bullets: {
      es: [
        'Diseño y puesta en uso de asistentes de IA generativa basados en LLM, integrados por API, con instrucciones de cadena de razonamiento (chain-of-thought) que ajustan tono y parámetros a cada usuario.',
        'Pipelines propios de extracción de fuentes y transformación a RAG (troceo de PDFs en bloques), sin frameworks como LangChain, para conectar los asistentes con conjuntos de datos específicos.',
        'Pipeline automático con LLM que clasifica cientos de imágenes y PDFs por relevancia antes de incorporarlos al corpus.',
        'Pruebas de los asistentes, documentación técnica, guías de uso y sesiones formativas; revisión de calidad del código con SonarQube; trabajo diario en Linux (Ubuntu).',
      ],
      en: [
        'Design and rollout of LLM-based generative AI assistants, integrated through APIs, with chain-of-thought instructions that adapt tone and parameters to each user.',
        'In-house pipelines for source extraction and transformation for RAG (splitting PDFs into chunks), without frameworks such as LangChain, to connect the assistants to specific datasets.',
        'Automated LLM pipeline that ranks hundreds of images and PDFs by relevance before adding them to the corpus.',
        'Assistant testing, technical documentation, user guides and training sessions; code quality review with SonarQube; daily work on Linux (Ubuntu).',
      ],
    },
    skills: ['agentes', 'rag', 'prompt', 'llm-api', 'corpus', 'sonar', 'linux'],
  },
  {
    title: { es: 'Coordinador', en: 'Coordinator' },
    org: { es: 'Telefónica Tech', en: 'Telefónica Tech' },
    when: { es: 'nov. 2025 · Jaén, presencial', en: 'Nov 2025 · Jaén, on-site' },
    skills: [],
  },
  {
    title: { es: 'Programador de bases de datos (prácticas)', en: 'Database developer (internship)' },
    org: { es: 'MEDAC', en: 'MEDAC' },
    when: { es: 'mar. 2025 – jun. 2025 · Málaga, presencial', en: 'Mar 2025 – Jun 2025 · Málaga, on-site' },
    bullets: {
      es: [
        'Aplicaciones web internas con Java, Spring Boot e Hibernate.',
        'Procedimientos almacenados en SQL y PL/SQL, migraciones de datos y procesos ETL; control de versiones con Subversion.',
      ],
      en: [
        'Internal web applications with Java, Spring Boot and Hibernate.',
        'Stored procedures in SQL and PL/SQL, data migrations and ETL processes; version control with Subversion.',
      ],
    },
    skills: ['java', 'spring', 'sql', 'plsql', 'etl'],
  },
  {
    title: { es: 'Profesor de clases particulares', en: 'Private tutor' },
    org: { es: 'Tusclasesparticulares', en: 'Tusclasesparticulares' },
    when: { es: '2015 – 2024 · Jornada parcial', en: '2015 – 2024 · Part-time' },
    bullets: {
      es: ['Nueve años explicando contenidos técnicos a alumnos de distintos niveles.'],
      en: ['Nine years explaining technical content to students of different levels.'],
    },
    skills: [],
  },
];

export const cvProjects: CvEntry[] = [
  {
    title: { es: 'predictor-ml', en: 'predictor-ml' },
    org: { es: 'Python, scikit-learn, DuckDB', en: 'Python, scikit-learn, DuckDB' },
    bullets: {
      es: ['Modelo de predicción de resultados de torneos con Elo, Bradley–Terry y simulación Monte Carlo.', 'Backtest 2023–2025 con un 65,4 % de acierto; 152 tests.'],
      en: ['Tournament outcome prediction model with Elo, Bradley–Terry and Monte Carlo simulation.', '2023–2025 backtest with 65.4% accuracy; 152 tests.'],
    },
    skills: ['python', 'sklearn', 'duckdb'],
    project: 'lol-worlds-predictor',
  },
  {
    title: { es: 'Alfred, asistente personal con LLM local', en: 'Alfred, a personal assistant with a local LLM' },
    org: { es: 'Node.js, Ollama, Qwen3 8B', en: 'Node.js, Ollama, Qwen3 8B' },
    bullets: {
      es: ['Bot de WhatsApp con recordatorios, resumen diario y conversación con un modelo ejecutado en local; proveedor y modelo configurables.', 'Rendimiento medido: unos 48 tokens/s, primera carga de 9 a 18 s y unos 5,3 GB de VRAM.'],
      en: ['WhatsApp bot with reminders, a daily summary and conversation with a locally run model; configurable provider and model.', 'Measured performance: about 48 tokens/s, a first load of 9–18 s and about 5.3 GB of VRAM.'],
    },
    skills: ['agentes', 'node', 'ollama', 'qwen'],
  },
  {
    title: { es: 'reels-ciencia', en: 'reels-ciencia' },
    org: { es: 'Python, Whisper, Blender, Remotion', en: 'Python, Whisper, Blender, Remotion' },
    bullets: {
      es: ['Pipeline por etapas para vídeos de divulgación científica: varios proveedores de voz (locales y cloud) tras una interfaz común y verificación automática del audio con Whisper.', 'Proyecto relacionado: clonación de voz en local con XTTS-v2.'],
      en: ['Staged pipeline for science outreach videos: several voice providers (local and cloud) behind a common interface and automatic audio checks with Whisper.', 'Related project: local voice cloning with XTTS-v2.'],
    },
    skills: ['python', 'whisper', 'xtts'],
  },
  {
    title: { es: 'Flujo multiagente con evaluación', en: 'Multi-agent workflow with evaluation' },
    org: { es: 'Agentes de Claude Code, Python, Rust', en: 'Claude Code agents, Python, Rust' },
    bullets: {
      es: ['Proceso de desarrollo con 6 agentes (orquestador, implementadores y revisor en contexto separado) y 41 casos de evaluación.', 'Comparación de coste, duración y calidad por combinación de modelos: de 0,53 a 2,28 USD por prueba.'],
      en: ['Development process with 6 agents (orchestrator, implementers and a reviewer in a separate context) and 41 evaluation cases.', 'Cost, duration and quality compared for each combination of models: from 0.53 to 2.28 USD per run.'],
    },
    skills: ['agentes', 'eval', 'claude-code', 'python'],
  },
  {
    title: { es: 'CV Tailor Bot', en: 'CV Tailor Bot' },
    org: { es: 'Node.js, Express, React, Ollama', en: 'Node.js, Express, React, Ollama' },
    bullets: {
      es: ['Adaptación de CVs a ofertas con un LLM local: salida JSON de esquema fijo, reglas para no inventar datos y progreso en tiempo real con Server-Sent Events.'],
      en: ['Tailors CVs to job offers with a local LLM: fixed-schema JSON output, rules against making up data and real-time progress with Server-Sent Events.'],
    },
    skills: ['node', 'ollama', 'prompt'],
    project: 'cv-tailor-bot',
  },
  {
    title: { es: 'horApp', en: 'horApp' },
    org: { es: 'NestJS, Prisma, PostgreSQL', en: 'NestJS, Prisma, PostgreSQL' },
    skills: ['nestjs', 'postgres', 'ts', 'docker', 'rest'],
    project: 'horapp',
  },
  {
    title: { es: 'econoapp', en: 'econoapp' },
    org: { es: 'Rust, Tauri, 529 tests', en: 'Rust, Tauri, 529 tests' },
    skills: [],
  },
  {
    title: { es: 'monitor-uso-claude', en: 'monitor-uso-claude' },
    org: { es: 'Rust, Tauri, CI con GitHub Actions', en: 'Rust, Tauri, CI with GitHub Actions' },
    skills: ['gha'],
    project: 'monitor-uso-claude',
  },
];

export const cvEducation: CvEntry[] = [
  {
    title: { es: 'Grado en Ingeniería Informática', en: 'Bachelor’s degree in Computer Engineering' },
    org: { es: 'UTAMED, Universidad Tecnológica Atlántico-Mediterráneo (online)', en: 'UTAMED, Universidad Tecnológica Atlántico-Mediterráneo (online)' },
    when: { es: 'En curso', en: 'In progress' },
    skills: [],
  },
  {
    title: { es: 'CFGS Desarrollo de Aplicaciones Web', en: 'Higher vocational diploma in Web Application Development (DAW)' },
    org: { es: 'MEDAC', en: 'MEDAC' },
    when: { es: '2023 – 2025', en: '2023 – 2025' },
    skills: [],
  },
  {
    title: { es: 'Cursus 42', en: '42 Cursus' },
    org: { es: '42 Fundación Telefónica', en: '42 Fundación Telefónica' },
    when: { es: '2024 – oct. 2025', en: '2024 – Oct 2025' },
    skills: [],
  },
  {
    title: { es: 'Certificaciones', en: 'Certifications' },
    org: { es: 'OpenWebinars · Python 3, Node.js y Express, Angular, Spring Framework', en: 'OpenWebinars · Python 3, Node.js and Express, Angular, Spring Framework' },
    skills: ['python', 'node', 'spring'],
  },
];

export const cvLanguages: T = {
  es: 'Español nativo · Inglés B1, con soltura en documentación y entornos técnicos en inglés',
  en: 'Spanish: native · English: B1, comfortable with technical documentation and English-speaking technical environments',
};

export const cvPath = (lang: Lang) => (lang === 'es' ? '/cv/' : '/en/cv/');
export const cvPdf = (lang: Lang) => (lang === 'es' ? '/cv/vicente-zambrana-arranz-cv.pdf' : '/en/cv/vicente-zambrana-arranz-cv-en.pdf');
