// All site content lives here so the components stay presentational
// and new sections (e.g. projects) can be added without touching layout code.

export interface Principle {
  title: string;
  description: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ContactLink {
  label: string;
  href: string;
}

export const profile = {
  handle: 'miguel-jara',
  name: 'Miguel Jara',
  role: 'Full Stack Developer',
  availability: 'Disponible para nuevas oportunidades',
  tagline:
    'Construyo aplicaciones web de punta a punta con React, TypeScript y Node.js. Desde Santiago, Chile.',
  about: [
    'Llevo más de siete años desarrollando software, entre el frontend y el backend. Lo que más disfruto es diseñar cómo encajan las piezas de un sistema y dejarlo listo para que otros lo sigan construyendo.',
    'Me gusta el código claro, los equipos que conversan y aprender algo nuevo cada semana.',
  ],
  principles: [
    { title: 'Entender antes de construir', description: 'Clarifico el problema y los requisitos primero.' },
    { title: 'Arquitectura con propósito', description: 'La complejidad justa para el problema real.' },
    { title: 'Simple y mantenible', description: 'Código que el equipo puede evolucionar sin miedo.' },
    { title: 'IA con criterio', description: 'Claude Code y Kiro en mi flujo, siempre revisando.' },
  ] satisfies Principle[],
  stack: [
    { label: 'frontend', items: ['React', 'TypeScript', 'Angular', 'TanStack Query'] },
    { label: 'backend', items: ['Node.js', 'Express', 'APIs REST'] },
    { label: 'datos', items: ['PostgreSQL', 'MySQL'] },
    { label: 'infra', items: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions'] },
  ] satisfies StackGroup[],
  contact: {
    heading: '¿Conversamos?',
    links: [
      { label: 'mingel.js@gmail.com', href: 'mailto:mingel.js@gmail.com' },
      { label: 'linkedin', href: 'https://www.linkedin.com/in/miguel-jara-fullstack/' },
      { label: 'github', href: 'https://github.com/MingelJS-dev' },
    ] satisfies ContactLink[],
  },
  location: 'Santiago, Chile',
};

export type Profile = typeof profile;
