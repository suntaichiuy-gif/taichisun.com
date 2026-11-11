import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    heroImage: z.string(),
    title: z.string(),
    pubDate: z.coerce.date(),
    tags: z.string().array(),
    initialLikes: z.number().default(0),
  }),
});

/**
 * Traducciones (pt, fr, en) de páginas, maestros y artículos. El español sigue en las páginas .astro y
 * en Firestore (editable desde el panel); estas versiones salen del monorepo de traducción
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
