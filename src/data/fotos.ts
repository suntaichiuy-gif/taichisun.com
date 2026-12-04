/**
 * Fotos de fondo (portada y franja de las páginas interiores). Solo fotos LIMPIAS, sin texto incrustado:
 * los banners originales (banner-web-*.png) traen carteles, sellos y el nombre del sifu pegados a la imagen y
 * no admiten recorte; lo que decían se escribe como texto real sobre estas fotos (ver ui/Portada.astro).
 *
 * `foco`: object-position — dónde está lo importante, para que ningún recorte (ancho, teléfono, franja baja)
 * corte una cabeza. `alt`: textos que el sitio ya usa en la galería.
 */
export interface Foto { src: string; alt: string; foco: string; focoMovil?: string }
/** Copias livianas (1920 y 960 px) en public/images/portada, generadas desde los originales. */
export const srcset = (f: Foto) => {
  const base = `/images/portada/${f.src.split("/").pop()!.replace(/\.[^.]+$/, "")}`;
  return { src: `${base}-1920.jpg`, srcset: `${base}-960.jpg 960w, ${base}-1920.jpg 1920w` };
};

export const FOTOS = {
  portal: { src: "/sifu_monasterio_1.jpeg", alt: "Viaje de Formación al Monasterio", foco: "50% 62%", focoMovil: "47% 60%" },
  legado: { src: "/sifu_con_maestro_1.jpeg", alt: "Transmisión del Legado", foco: "58% 38%", focoMovil: "52% 34%" },
  templo: { src: "/familia_sun_templo_1.webp", alt: "Portadores de la Tradición en el Templo", foco: "50% 55%", focoMovil: "54% 62%" },
  lago: { src: "/images/shifu_barcaza.webp", alt: "Shifu Jorge Quiñones", foco: "42% 40%", focoMovil: "42% 40%" },
  maestros: { src: "/sifu_familia_sun.jpeg", alt: "Sifu Jorge junto a Maestros de Dingxing", foco: "50% 40%" },
  mesa: { src: "/sifu_con_familia_sun.jpeg", alt: "Sifu Jorge con la Familia Sun", foco: "62% 48%", focoMovil: "60% 50%" },
  practica: { src: "/practica_con_maestro.jpeg", alt: "Práctica con el Maestro Wang Delong", foco: "50% 35%" },
} satisfies Record<string, Foto>;

/** Portada: se alternan en este orden. */
export const FOTOS_PORTADA: Foto[] = [FOTOS.portal, FOTOS.legado, FOTOS.templo, FOTOS.lago];

/** Franja de cada página interior (clave = primer segmento de la ruta en español). */
const POR_PAGINA: Record<string, Foto> = {
  "quienes-somos": FOTOS.maestros,
  historia: FOTOS.templo,
  caracteristicas: FOTOS.legado,
  principios: FOTOS.practica,
  filosofia: FOTOS.portal,
  beneficios: FOTOS.lago,
  clases: FOTOS.legado,
  linaje: FOTOS.templo,
  maestros: FOTOS.templo,
  contacto: FOTOS.portal,
  blog: FOTOS.lago,
  novedades: FOTOS.lago,
  seminarios: FOTOS.maestros,
};
export const fotoDePagina = (clave?: string): Foto => (clave && POR_PAGINA[clave]) || FOTOS.portal;
