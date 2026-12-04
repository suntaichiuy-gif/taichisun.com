/**
 * Resumen del linaje para la portada: las seis generaciones en orden (src/pages/linaje.astro tiene los títulos
 * completos —los términos de parentesco marcial: Zǔshī, Shīfù…— y las biografías; si cambia algo allá, cambia acá).
 *
 * El linaje es una transmisión de maestro a discípulo (familia Sun → Wang Delong → el sifu, discípulo por ceremonia
 * Bàishī); no se presenta como «de la asociación» (la escuela es filial de la asociación, pero el linaje no es de
 * ella, ni la asociación es de Wang Delong).
 *
 * Retratos: los medallones del cuadro oficial del linaje de la escuela (public/images/linaje.jpeg), recortados en public/images/linaje/. Así los
 * seis tienen el mismo formato y el mismo tamaño de cabeza que les dio la escuela: anillo dorado para la familia
 * Sun, plateado para Wang Delong y el sifu. Los nombres en chino son los del cuadro.
 */
export interface Generacion { nombre: string; hanzi: string; href: string; imagen: string; medallon: string }
export const LINAJE: Generacion[] = [
  { nombre: "Sūn Lù Táng", hanzi: "孙禄堂", href: "/maestros/sun-lutang", imagen: "/images/foto_linaje_5.jpg", medallon: "/images/linaje/medallon-1.jpg" },
  { nombre: "Sūn Zhèn Dài", hanzi: "孙振岱", href: "/maestros/sun-zhendai", imagen: "/images/foto_linaje_4.jpg", medallon: "/images/linaje/medallon-2.jpg" },
  { nombre: "Sūn Yŭ Rén", hanzi: "孙雨人", href: "/maestros/sun-yuren", imagen: "/images/foto_linaje_3.jpg", medallon: "/images/linaje/medallon-3.jpg" },
  { nombre: "Sūn Yù Kuí", hanzi: "孙玉奎", href: "/maestros/sun-yukui", imagen: "/images/foto_linaje_2.jpg", medallon: "/images/linaje/medallon-4.jpg" },
  { nombre: "Wáng Dé Lóng", hanzi: "王德龙", href: "/maestros/wang-delong", imagen: "/images/foto_linaje_1.jpg", medallon: "/images/linaje/medallon-5.jpg" },
  { nombre: "Qín Fēng · Jorge Quiñones", hanzi: "秦灃", href: "/maestros/qin-feng", imagen: "/images/shifu_jorge.jpg", medallon: "/images/linaje/medallon-6.jpg" },
];

/** Medallón del cuadro para un retrato (por su archivo original); undefined si no es del linaje. */
export const medallonDe = (src: string) => LINAJE.find((g) => g.imagen === src)?.medallon;
