export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  image: string;
  imageAlt: string;
}

export const DEFAULT_OG_IMAGE = '/og-image.png';
export const DEFAULT_OG_IMAGE_ALT =
  'Himanshu Pandey — Full-Stack Developer, Backend, and AI Engineering portfolio preview';

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Himanshu Pandey | Full-Stack Developer',
    description:
      'Portfolio of Himanshu Pandey — full-stack development, backend engineering, and AI engineering. Featuring NexusMind, AI Safe, and selected software builds.',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  '/projects/nexusmind': {
    path: '/projects/nexusmind',
    title: 'NexusMind | Multi-Agent AI Workspace',
    description:
      'Case study for NexusMind, a multi-agent AI workspace with a React 19 frontend, five independent Node.js/Express services, LangGraph orchestration, and Qdrant PDF RAG.',
    ogType: 'article',
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'NexusMind case study preview — Himanshu Pandey portfolio',
  },
  '/projects/ai-safe': {
    path: '/projects/ai-safe',
    title: 'AI Safe | Industrial Safety Training Prototype',
    description:
      'Case study for AI Safe, an SIH 2026 Android AR industrial safety training and certification prototype built end-to-end with React 18, Node.js, MongoDB, and QR verification.',
    ogType: 'article',
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'AI Safe case study preview — Himanshu Pandey portfolio',
  },
};

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  title: 'Page Not Found | Himanshu Pandey',
  description: 'The requested page could not be found on Himanshu Pandey’s portfolio.',
  ogType: 'website',
  image: DEFAULT_OG_IMAGE,
  imageAlt: DEFAULT_OG_IMAGE_ALT,
};

/**
 * Returns the configured site origin without a trailing slash.
 * Prefers VITE_SITE_URL when set at build time; otherwise falls back to window.location.origin
 * so no custom domain is invented.
 */
export function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return '';
}

export function getMetaForPath(pathname: string): RouteMeta {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return ROUTE_META[normalized] ?? NOT_FOUND_META;
}