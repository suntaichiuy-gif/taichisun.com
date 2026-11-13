/**
 * Idiomas del sitio. El español no lleva prefijo (se conservan todas las URLs actuales);
 * pt, fr y en viven en /pt, /fr y /en. Mapa de rutas entre idiomas: routes.json (generado desde
 * el monorepo de traducción; clave "<coleccion>:<translationKey>").
 */
import routes from './routes.json';

export const LOCALES = {
  es: { label: 'Español', hreflang: 'es-UY', og: 'es_UY' },
  pt: { label: 'Português', hreflang: 'pt-BR', og: 'pt_BR' },
  fr: { label: 'Français', hreflang: 'fr', og: 'fr_FR' },
  en: { label: 'English', hreflang: 'en', og: 'en_US' },
} as const;
export type Locale = keyof typeof LOCALES;
export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];
export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && v in LOCALES;

const ROUTES = routes as Record<string, Partial<Record<Locale, string>>>;
const norm = (p: string) => (decodeURIComponent(p).replace(/\/$/, '') || '/');

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0];
  return isLocale(first) && first !== 'es' ? first : 'es';
}

/** Todas las versiones de la página actual: [{ locale, path }], incluida la propia. */
export function alternatesFor(pathname: string): { locale: Locale; path: string }[] {
  const p = norm(pathname);
  const entry = Object.values(ROUTES).find((r) => Object.values(r).some((x) => x && norm(x) === p));
  if (!entry) return [];
  return LOCALE_CODES.filter((l) => entry[l]).map((l) => ({ locale: l, path: entry[l]! }));
}

/** Ruta de un contenido en un idioma; si no existe traducción, la española. */
export function routeFor(key: string, locale: Locale): string {
  return ROUTES[key]?.[locale] ?? ROUTES[key]?.es ?? '/';
}

/** Menú principal: clave de contenido → etiqueta por idioma. */
export const NAV: { key: string; label: Record<Locale, string> }[] = [
  { key: 'blog:index', label: { es: 'Blog', pt: 'Blog', fr: 'Blog', en: 'Blog' } },
  { key: 'pages:quienes-somos', label: { es: 'Quiénes somos', pt: 'Quem somos', fr: 'Qui sommes-nous', en: 'About us' } },
  { key: 'pages:historia', label: { es: 'Historia', pt: 'História', fr: 'Histoire', en: 'History' } },
  { key: 'pages:caracteristicas', label: { es: 'Características', pt: 'Características', fr: 'Caractéristiques', en: 'Features' } },
  { key: 'pages:principios', label: { es: 'Principios', pt: 'Princípios', fr: 'Principes', en: 'Principles' } },
  { key: 'pages:filosofia', label: { es: 'Filosofía', pt: 'Filosofia', fr: 'Philosophie', en: 'Philosophy' } },
  { key: 'pages:beneficios', label: { es: 'Beneficios', pt: 'Benefícios', fr: 'Bienfaits', en: 'Benefits' } },
  { key: 'pages:clases', label: { es: 'Clases', pt: 'Aulas', fr: 'Cours', en: 'Classes' } },
  { key: 'pages:linaje', label: { es: 'Linaje', pt: 'Linhagem', fr: 'Lignée', en: 'Lineage' } },
  { key: 'pages:contacto', label: { es: 'Contacto', pt: 'Contato', fr: 'Contact', en: 'Contact' } },
];

export const UI: Record<string, Record<Locale, string>> = {
  language: { es: 'Idioma', pt: 'Idioma', fr: 'Langue', en: 'Language' },
  translated: { es: '', pt: 'Tradução do original em espanhol.', fr: 'Traduction de l’original espagnol.', en: 'Translated from the Spanish original.' },
  readMore: { es: 'Leer artículo', pt: 'Ler artigo', fr: 'Lire l’article', en: 'Read article' },
  backToBlog: { es: 'Volver al blog', pt: 'Voltar ao blog', fr: 'Retour au blog', en: 'Back to blog' },
  blogIntro: { es: 'Explora nuestros artículos sobre Tai Ji Quan, filosofía oriental y artes marciales.', pt: 'Artigos sobre Tai Ji Quan, filosofia oriental e artes marciais.', fr: 'Articles sur le Tai Ji Quan, la philosophie orientale et les arts martiaux.', en: 'Articles on Tai Ji Quan, Eastern philosophy and martial arts.' },
  lineageMasters: { es: 'Maestros del linaje', pt: 'Mestres da linhagem', fr: 'Maîtres de la lignée', en: 'Masters of the lineage' },
  backToLineage: { es: 'Volver al linaje', pt: 'Voltar à linhagem', fr: 'Retour à la lignée', en: 'Back to the lineage' },
  whatsapp: { es: 'Contactar por WhatsApp', pt: 'Fale conosco pelo WhatsApp', fr: 'Écrivez-nous sur WhatsApp', en: 'Message us on WhatsApp' },
  whatsappText: { es: 'Hola, me gustaría obtener más información sobre las clases de tai-chi.', pt: 'Olá, gostaria de obter mais informações sobre as aulas de tai-chi.', fr: "Bonjour, j'aimerais avoir plus d'informations sur les cours de tai-chi.", en: 'Hello, I would like more information about the tai chi classes.' },
  latestPost: { es: 'Último artículo del blog', pt: 'Último artigo do blog', fr: 'Dernier article du blog', en: 'Latest blog post' },
  seeBlog: { es: 'Ver artículos del blog', pt: 'Ver artigos do blog', fr: 'Voir les articles du blog', en: 'See all blog posts' },
  classes: { es: 'Ver nuestras clases', pt: 'Ver nossas aulas', fr: 'Voir nos cours', en: 'See our classes' },
};

export const formatDate = (d: Date, l: Locale) =>
  new Intl.DateTimeFormat(LOCALES[l].hreflang, { dateStyle: 'long', timeZone: 'UTC' }).format(d);
