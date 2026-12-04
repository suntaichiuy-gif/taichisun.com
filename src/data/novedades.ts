/**
 * Cronología de Novedades: todo lo que publica la escuela, del más nuevo al más viejo, en una sola lista.
 *  - Artículos del blog (automático).
 *  - Videos del canal (src/data/videos.ts, con su fecha de YouTube).
 *  - EVENTOS: lo que no es ni artículo ni video (un seminario, una visita, un aniversario). Se agregan acá;
 *    más adelante, desde donde se publiquen los artículos.
 * La portada muestra los primeros; /novedades, todos, con paginado.
 */
import { VIDEOS, miniatura } from "./videos";
import { temaDeArticulo } from "./temas";

export type TipoNovedad = "blog" | "video" | "evento";
export interface Novedad {
  tipo: TipoNovedad;
  fecha: Date;
  tema?: string;     // slug de src/data/temas.ts (artículos y videos)
  titulo: string;
  resumen?: string;
  href?: string;     // artículo o página
  video?: string;    // id de YouTube: abre el video
  imagen?: string;
}

/** Eventos cargados a mano: { fecha: "AAAA-MM-DD", titulo, tipo?, lugar?, resumen?, href?, imagen? }.
 *  `tipo: "seminario"` con fecha futura aparece además en /seminarios («Próximas fechas»). */
export const EVENTOS: { fecha: string; titulo: string; tipo?: "seminario" | "visita" | "saludo" | "aniversario"; lugar?: string; resumen?: string; href?: string; imagen?: string }[] = [];
export const proximosSeminarios = (hoy = new Date()) =>
  EVENTOS.filter((e) => e.tipo === "seminario" && new Date(e.fecha) >= new Date(hoy.toISOString().slice(0, 10)))
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

export const POR_PAGINA = 12;
export const ETIQUETA: Record<TipoNovedad, string> = { blog: "Blog", video: "Video", evento: "Evento" };
/** Filtros de /novedades: segmento de la URL → tipo. */
export const FILTROS: Record<string, { tipo: TipoNovedad; nombre: string }> = {
  articulos: { tipo: "blog", nombre: "Artículos" },
  videos: { tipo: "video", nombre: "Videos" },
  eventos: { tipo: "evento", nombre: "Eventos" },
};

/** Videos con el mismo título (dos partes de una misma práctica) se muestran una sola vez: el más reciente. */
const videosUnicos = () => {
  const vistos = new Set<string>();
  return VIDEOS.filter((v) => (vistos.has(v.title) ? false : (vistos.add(v.title), true)));
};

export function cronologia(posts: any[]): Novedad[] {
  const items: Novedad[] = [
    ...posts.map((p) => ({ tipo: "blog" as const, fecha: p.data.pubDate, tema: temaDeArticulo(p.slug, p.data.tags), titulo: p.data.title, resumen: p.data.description, href: `/blog/${p.slug}`, imagen: p.data.heroImage })),
    ...videosUnicos().map((v) => ({ tipo: "video" as const, fecha: new Date(v.fecha), tema: v.tema, titulo: v.title, video: v.id, imagen: miniatura(v.id, "mqdefault") })),
    ...EVENTOS.map((e) => ({ tipo: "evento" as const, fecha: new Date(e.fecha), titulo: e.titulo, resumen: e.resumen, href: e.href, imagen: e.imagen })),
  ];
  return items.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}
