/**
 * Qué muestra la portada además de lo automático. Se edita acá (más adelante, desde el panel).
 * Slugs = id del artículo en Firestore (el que va en /blog/<slug>); si alguno no existe, se omite.
 */
/** «Para empezar a leer»: artículos elegidos para quien llega por primera vez (no los últimos), en grupos.
 *  Cada grupo: un nombre corto y sus artículos; el primero de cada grupo va con imagen. */
export const LECTURAS: { grupo: string; slugs: string[] }[] = [
  { grupo: "El estilo", slugs: ["Principios-del-Sun-Taiji-Quan", "Forma-tradicional-de-Sun-Taiji-Quan"] },
  { grupo: "La práctica", slugs: ["Introducción-a-Wuji", "San-Ti-Shi-en-el-Sun-Taiji-Quan"] },
  { grupo: "Filosofía", slugs: ["Cinco-ensenanzas-del-taoismo", "Yin-Yang-y-el-Tai-Ji-Tu"] },
];

/** «Novedades»: junto al último artículo, algo puntual (saludos de año nuevo, un seminario, una visita…).
 *  `video` (id de YouTube) es opcional: si está, la miniatura abre el video. null = solo el último artículo. */
export const NOVEDAD: { slug: string; etiqueta: string; video?: string } | null = {
  slug: "Saludos-de-Año-Nuevo-de-la-Sede-de-Dingxing-a-la-Filial-de-Uruguay",
  etiqueta: "Dingxing · Uruguay",
  video: "JMatOj5di60",
};

/** Video grande de la portada (índice en VIDEOS de src/data/videos.ts). */
export const VIDEO_DESTACADO = 0;
