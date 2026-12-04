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

const ROUTES: Record<string, Partial<Record<Locale, string>>> = { ...(routes as Record<string, Partial<Record<Locale, string>>>) };

/**
 * Artículos: sus rutas salen de los archivos, no de routes.json, para que publicar uno no obligue a tocar nada
 * más. Clave "articles:<translationKey>": español en /blog/<slug>; cada traducción APROBADA en /<idioma>/blog/<slug>.
 */
type FmArticulo = { slug: string; translationKey: string; borrador?: boolean; translation?: { status?: string } };
const ART_ES = import.meta.glob<FmArticulo>('../content/articulos/*.md', { eager: true, import: 'frontmatter' });
const ART_TR = import.meta.glob<FmArticulo>('../content/traducciones/articles/*/*.md', { eager: true, import: 'frontmatter' });
for (const fm of Object.values(ART_ES)) {
  if (!fm.borrador) ROUTES[`articles:${fm.translationKey}`] = { es: `/blog/${fm.slug}` };
}
for (const [ruta, fm] of Object.entries(ART_TR)) {
  const locale = ruta.split('/').at(-2) as Locale;
  const r = ROUTES[`articles:${fm.translationKey}`];
  if (r && fm.translation?.status === 'approved') r[locale] = `/${locale}/blog/${fm.slug}`;
}
const norm = (p: string) => (decodeURIComponent(p).replace(/\/$/, '') || '/');

/** Ruta pública de la página actual: sin «.html» (el build genera archivos, Cloudflare los sirve sin extensión)
 *  ni barra final. Usar siempre esta y no Astro.url.pathname directo. */
export const rutaDe = (url: URL) => url.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/';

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

/**
 * Menú principal en cuatro secciones (docs/diseno/estructura-del-sitio.md). Cada entrada apunta a una clave de
 * contenido (`key`, traducida con routeFor) o a una ruta fija (`href`, páginas que existen solo en español).
 * Contacto va aparte, como botón (CONTACTO).
 */
export interface EntradaMenu { key?: string; href?: string; label: Record<Locale, string> }
export interface GrupoMenu { id: string; label: Record<Locale, string>; entradas: EntradaMenu[]; temas?: boolean }
export const NAV: GrupoMenu[] = [
  { id: 'estilo', label: { es: 'El Sun Taiji Quan', pt: 'O Sun Taiji Quan', fr: 'Le Sun Taiji Quan', en: 'Sun Taiji Quan' }, entradas: [
    { key: 'pages:caracteristicas', label: { es: 'Qué es el Sun Taiji Quan', pt: 'O que é o Sun Taiji Quan', fr: "Qu'est-ce que le Sun Taiji Quan", en: 'What is Sun Taiji Quan' } },
    { key: 'pages:filosofia', label: { es: 'Filosofía', pt: 'Filosofia', fr: 'Philosophie', en: 'Philosophy' } },
  ] },
  { id: 'escuela', label: { es: 'La escuela', pt: 'A escola', fr: "L'école", en: 'The school' }, entradas: [
    { key: 'pages:quienes-somos', label: { es: 'Quiénes somos', pt: 'Quem somos', fr: 'Qui sommes-nous', en: 'About us' } },
    { key: 'pages:linaje', label: { es: 'Linaje', pt: 'Linhagem', fr: 'Lignée', en: 'Lineage' } },
  ] },
  { id: 'clases', label: { es: 'Clases', pt: 'Aulas', fr: 'Cours', en: 'Classes' }, entradas: [
    { key: 'pages:clases', label: { es: 'Clases en Montevideo', pt: 'Aulas em Montevidéu', fr: 'Cours à Montevideo', en: 'Classes in Montevideo' } },
    { href: '/seminarios', label: { es: 'Seminarios y estadías', pt: 'Seminários e estadias', fr: 'Séminaires et séjours', en: 'Seminars and stays' } },
  ] },
  // Novedades existe solo en español; los artículos, en los cuatro idiomas (/pt/blog, /fr/blog, /en/blog).
  { id: 'novedades', label: { es: 'Novedades', pt: 'Novidades', fr: 'Actualités', en: 'News' }, temas: true, entradas: [
    { href: '/novedades', label: { es: 'Todo', pt: 'Tudo', fr: 'Tout', en: 'All' } },
    { key: 'blog:index', label: { es: 'Artículos', pt: 'Artigos', fr: 'Articles', en: 'Articles' } },
    { href: '/novedades/videos', label: { es: 'Videos', pt: 'Vídeos', fr: 'Vidéos', en: 'Videos' } },
  ] },
];
/** Secciones de la página larga del estilo (/sun-taiji-quan): antes eran cuatro páginas. `id` = ancla
 *  (las URLs viejas redirigen a /sun-taiji-quan#<id>, ver astro.config.mjs). */
export const SECCIONES_ESTILO = [
  { id: 'caracteristicas', label: { es: 'Características', pt: 'Características', fr: 'Caractéristiques', en: 'Features' } },
  { id: 'historia', label: { es: 'Historia', pt: 'História', fr: 'Histoire', en: 'History' } },
  { id: 'principios', label: { es: 'Principios', pt: 'Princípios', fr: 'Principes', en: 'Principles' } },
  { id: 'beneficios', label: { es: 'Beneficios', pt: 'Benefícios', fr: 'Bienfaits', en: 'Benefits' } },
] as const;
export const CONTACTO: EntradaMenu = { key: 'pages:contacto', label: { es: 'Contacto', pt: 'Contato', fr: 'Contact', en: 'Contact' } };
export const hrefMenu = (e: EntradaMenu, locale: Locale) => e.href ?? routeFor(e.key!, locale);
export const TEMAS_LABEL: Record<Locale, string> = { es: 'Por tema', pt: 'Por tema', fr: 'Par thème', en: 'By topic' };

export const UI: Record<string, Record<Locale, string>> = {
  language: { es: 'Idioma', pt: 'Idioma', fr: 'Langue', en: 'Language' },
  lineageMasters: { es: 'Maestros del linaje', pt: 'Mestres da linhagem', fr: 'Maîtres de la lignée', en: 'Masters of the lineage' },
  backToLineage: { es: 'Volver al linaje', pt: 'Voltar à linhagem', fr: 'Retour à la lignée', en: 'Back to the lineage' },
  whatsapp: { es: 'Contactar por WhatsApp', pt: 'Fale conosco pelo WhatsApp', fr: 'Écrivez-nous sur WhatsApp', en: 'Message us on WhatsApp' },
  whatsappText: { es: 'Hola, me gustaría obtener más información sobre las clases de tai-chi.', pt: 'Olá, gostaria de obter mais informações sobre as aulas de tai-chi.', fr: "Bonjour, j'aimerais avoir plus d'informations sur les cours de tai-chi.", en: 'Hello, I would like more information about the tai chi classes.' },
  enEstaPagina: { es: 'En esta página', pt: 'Nesta página', fr: 'Sur cette page', en: 'On this page' },
  classes: { es: 'Ver nuestras clases', pt: 'Ver nossas aulas', fr: 'Voir nos cours', en: 'See our classes' },
};

export const formatDate = (d: Date, l: Locale) =>
  new Intl.DateTimeFormat(LOCALES[l].hreflang, { dateStyle: 'long', timeZone: 'UTC' }).format(d);
