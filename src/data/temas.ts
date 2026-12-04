/**
 * Temas: la taxonomía única de artículos y videos (docs/diseno/estructura-del-sitio.md, sección 3).
 * Ordenan Novedades (/novedades/tema/<slug>), «Para empezar a leer» y «Más sobre este tema» al pie de cada artículo.
 *
 * Los artículos todavía no tienen el campo `tema` (viven en Firestore): se asignan acá por slug. Con el plan de
 * Cloudflare pasa a ser un campo del frontmatter. La asignación inicial es una propuesta: la revisa una persona.
 */
/** `pagina`: al pie de esa página (clave de routes.json) van los últimos artículos del tema. */
export interface Tema { slug: string; nombre: string; pagina?: string }

export const TEMAS: Tema[] = [
  { slug: "tecnica-y-forma", nombre: "Técnica y forma", pagina: "pages:caracteristicas" },
  { slug: "practica", nombre: "Práctica", pagina: "pages:caracteristicas" },
  { slug: "filosofia-y-cultura", nombre: "Filosofía y cultura", pagina: "pages:filosofia" },
  { slug: "historia-y-linaje", nombre: "Historia y linaje", pagina: "pages:caracteristicas" },
  { slug: "noticias", nombre: "Noticias" },
];
export const temaPorSlug = (s?: string) => TEMAS.find((t) => t.slug === s);

/** slug del artículo (en minúsculas) → tema. */
const ARTICULOS: Record<string, string> = {
  "forma-tradicional-de-sun-taiji-quan": "tecnica-y-forma",
  "principios-del-sun-taiji-quan": "tecnica-y-forma",
  "entrenamiento-esencial-de-sun-taiji-quan": "tecnica-y-forma",
  "kai-shou-he-shou-en-el-taiji-de-la-familia-sun": "tecnica-y-forma",
  "marcialidad-en-el-sun-taiji-quan": "tecnica-y-forma",
  "san-ti-shi-en-el-sun-taiji-quan": "tecnica-y-forma",
  "los-8-trigramas-y-su-relacion-con-las-tecnicas-en-taiji-quan": "tecnica-y-forma",
  "la-importancia-de-la-espada-en-el-taiji-quan": "tecnica-y-forma",
  "reflexiones-sobre-el-tui-shou-y-el-taijiquan": "tecnica-y-forma",
  "introducción-a-wuji": "practica",
  "guía-de-ejecución-postura-wújí": "practica",
  "experiencias-en-la-práctica-de-wuji": "practica",
  "el-saludo-en-taiji-quan": "practica",
  "el-significado-del-uniforme-taiji": "practica",
  "cinco-ensenanzas-del-taoismo": "filosofia-y-cultura",
  "dào-el-camino-de-la-naturaleza-y-la-armonía": "filosofia-y-cultura",
  "principales-escuelas-del-taoismo": "filosofia-y-cultura",
  "yin-yang-y-el-tai-ji-tu": "filosofia-y-cultura",
  "los-24-períodos-solares-chinos": "filosofia-y-cultura",
  "quinto-dia-ano-nuevo-chino": "filosofia-y-cultura",
  "conociendo-a-sun-lutang": "historia-y-linaje",
  "las-cinco-familias-del-taijiquan": "historia-y-linaje",
  "la-familia-marcial-en-las-artes-marciales-chinas": "historia-y-linaje",
  "la-importancia-del-linaje-en-el-sun-taiji-quan": "historia-y-linaje",
  "zhang-sanfeng-el-maestro-legendario-del-tai-ji-quan": "historia-y-linaje",
  "shifu-jorge-quiñones-introductor-del-legado-sun-tai-ji-quan-en-uruguay": "historia-y-linaje",
  "sun-tai-ji-quan-historia-caracteristicas-y-relevancia": "historia-y-linaje",
  "dingxing-sun-lutang-wuxue-she": "historia-y-linaje",
  "saludos-de-año-nuevo-de-la-sede-de-dingxing-a-la-filial-de-uruguay": "noticias",
};
/** Tema de un artículo; si no está asignado, por sus etiquetas (Filosofía → Filosofía y cultura), si no, Práctica. */
export function temaDeArticulo(slug: string, tags: string[] = []): string {
  const t = ARTICULOS[slug.toLowerCase()];
  if (t) return t;
  if (tags.includes("Noticias y Eventos")) return "noticias";
  if (tags.includes("Biografías")) return "historia-y-linaje";
  if (tags.includes("Filosofía")) return "filosofia-y-cultura";
  return "practica";
}
