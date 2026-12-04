import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Artículos del blog, en español: un archivo .md por artículo en src/content/articulos (antes vivían en
 * Firestore). `slug` es la URL de producción (/blog/<slug>): no se cambia nunca. Para publicar uno nuevo:
 * skill /articulo. `borrador: true` lo deja fuera del sitio.
 */
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/articulos" }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(""),
    slug: z.string(),
    translationKey: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    seoTitle: z.string().optional(),
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    autor: z.string().optional(),
    /** Idioma en que el sifu escribió el artículo (si no es el español, el español también es traducción). */
    idiomaOriginal: z.enum(["es", "pt", "fr", "en"]).default("es"),
    borrador: z.boolean().default(false),
  }),
});

/**
 * Traducciones (pt, fr, en) de páginas, maestros y artículos. El español sigue en las páginas .astro y
 * en src/content/articulos; estas versiones salen del monorepo de traducción
 * (CMAD/sitios-web-sifu) y solo se copian las aprobadas.
 * Archivo: src/content/traducciones/<coleccion>/<locale>/<archivo>.md  → id "<coleccion>/<locale>/<archivo>"
 */
const traducciones = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/traducciones",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      slug: z.string(),
      translationKey: z.string(),
      lead: z.string().optional(),
      role: z.string().optional(),
      name: z.string().optional(),
      order: z.number().optional(),
      pubDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: z.object({ src: z.string(), alt: z.string() }).optional(),
      portrait: z.object({ src: z.string(), alt: z.string() }).optional(),
      seo: z.object({ title: z.string().optional() }).passthrough().optional(),
      translation: z.object({ status: z.string() }).passthrough(),
    })
    .passthrough(),
});

export const collections = { blog, traducciones };
