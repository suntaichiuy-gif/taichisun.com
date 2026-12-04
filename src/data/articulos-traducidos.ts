/**
 * Artículos traducidos (pt, fr, en): src/content/traducciones/articles/<idioma>/*.md. Solo se publican los que
 * tienen `translation.status: approved` y cuyo original en español existe.
 */
import { getCollection } from "astro:content";
import type { Locale } from "@/i18n";

export const TEXTOS_BLOG = {
  volver: { es: "Volver al blog", pt: "Voltar ao blog", fr: "Retour au blog", en: "Back to the blog" },
  bajada: {
    es: "Explora nuestros artículos sobre Tai Ji Quan, filosofía oriental y artes marciales.",
    pt: "Artigos sobre Tai Ji Quan, filosofia oriental e artes marciais.",
    fr: "Articles sur le Tai Ji Quan, la philosophie orientale et les arts martiaux.",
    en: "Articles on Tai Ji Quan, Eastern philosophy and the martial arts.",
  },
  original: { es: "Leer el original", pt: "Ler o original", fr: "Lire l'original", en: "Read the original" },
} as const;

const IDIOMA: Record<Locale, Record<Locale, string>> = {
  es: { es: "español", pt: "portugués", fr: "francés", en: "inglés" },
  pt: { es: "espanhol", pt: "português", fr: "francês", en: "inglês" },
  fr: { es: "espagnol", pt: "portugais", fr: "français", en: "anglais" },
  en: { es: "Spanish", pt: "Portuguese", fr: "French", en: "English" },
};
/** «Traducido del original en inglés.» en el idioma de la página. */
export function avisoTraduccion(locale: Locale, original: Locale) {
  const n = IDIOMA[locale][original];
  return {
    es: `Traducido del original en ${n}.`,
    pt: `Traduzido do original em ${n}.`,
    fr: `Traduit de l'original en ${n}.`,
    en: `Translated from the ${n} original.`,
  }[locale];
}


/** Idioma original de cada artículo, por translationKey. */
export async function idiomasOriginales() {
  return new Map((await getCollection("blog")).map((e) => [e.data.translationKey, e.data.idiomaOriginal as Locale]));
}

export async function articulosTraducidos(locale: Locale) {
  const originales = new Set((await getCollection("blog", ({ data }) => !data.borrador)).map((e) => e.data.translationKey));
  return (await getCollection("traducciones", (e) => e.id.startsWith(`articles/${locale}/`)))
    .filter((e) => e.data.translation.status === "approved" && originales.has(e.data.translationKey))
    .sort((a, b) => (b.data.pubDate?.valueOf() ?? 0) - (a.data.pubDate?.valueOf() ?? 0));
}
