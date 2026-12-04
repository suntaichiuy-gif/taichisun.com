/**
 * Cronología de Novedades: todo lo que publica la escuela, del más nuevo al más viejo, en una sola lista.
 *  - Artículos del blog (automático).
 *  - Videos del canal (src/data/videos.ts, con su fecha de YouTube).
 *  - EVENTOS: lo que no es ni artículo ni video (un seminario, una visita, un aniversario). Se agregan acá;
 *    más adelante, desde donde se publiquen los artículos.
 * La portada muestra los primeros; /novedades, todos, con paginado.
 */
import { VIDEOS, miniatura } from "./videos";

export type TipoNovedad = "blog" | "video" | "evento";
export interface Novedad {
  tipo: TipoNovedad;
  fecha: Date;
  titulo: string;
  resumen?: string;
  href?: string;     // artículo o página
  video?: string;    // id de YouTube: abre el video
  imagen?: string;
}

/** Eventos cargados a mano: { fecha: "AAAA-MM-DD", titulo, resumen?, href?, imagen? }. */
export const EVENTOS: { fecha: string; titulo: string; resumen?: string; href?: string; imagen?: string }[] = [];

export const POR_PAGINA = 12;
export const ETIQUETA: Record<TipoNovedad, string> = { blog: "Blog", video: "Video", evento: "Evento" };

/** Videos con el mismo título (dos partes de una misma práctica) se muestran una sola vez: el más reciente. */
const videosUnicos = () => {
  const vistos = new Set<string>();
  return VIDEOS.filter((v) => (vistos.has(v.title) ? false : (vistos.add(v.title), true)));
};

export function cronologia(posts: any[]): Novedad[] {
  const items: Novedad[] = [
    ...posts.map((p) => ({ tipo: "blog" as const, fecha: p.data.pubDate, titulo: p.data.title, resumen: p.data.description, href: `/blog/${p.slug}`, imagen: p.data.heroImage })),
    ...videosUnicos().map((v) => ({ tipo: "video" as const, fecha: new Date(v.fecha), titulo: v.title, video: v.id, imagen: miniatura(v.id, "mqdefault") })),
    ...EVENTOS.map((e) => ({ tipo: "evento" as const, fecha: new Date(e.fecha), titulo: e.titulo, resumen: e.resumen, href: e.href, imagen: e.imagen })),
  ];
  return items.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}
