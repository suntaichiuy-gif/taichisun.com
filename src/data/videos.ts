/** Videos del canal de la escuela que se muestran en el sitio. */
/** `fecha`: publicación en YouTube (cronología de Novedades). `tema`: ver src/data/temas.ts. */
export const VIDEOS: { id: string; title: string; fecha: string; tema: string }[] = [
  { id: "BwNGxS-neTM", title: "Presentando respetos en la tumba del Gran Maestro Sun Lutang", fecha: "2025-02-05", tema: "historia-y-linaje" },
  { id: "p-FPM_z2-XE", title: "Tai Chi práctica en Monasterio China", fecha: "2025-01-06", tema: "practica" },
  { id: "lE9m692uk_s", title: "Tai Chi práctica en Monasterio China", fecha: "2025-01-06", tema: "practica" },
  { id: "JMatOj5di60", title: "Saludos de año nuevo de la Asociación de Artes Marciales de Sun Lutang de Dingxing para Uruguay", fecha: "2025-02-05", tema: "noticias" },
];
export const miniatura = (id: string, calidad = "hqdefault") => `https://img.youtube.com/vi/${id}/${calidad}.jpg`;
/** Clip corto en bucle (sin sonido) para la pieza grande de «Imágenes y videos» en la portada: 8–12 s, recortado
 *  de un video propio de la escuela, liviano (MP4/WebM), con póster. Mientras sea null se muestra una foto. */
export const CLIP_PORTADA: { src: string; poster: string; titulo: string } | null = null;
