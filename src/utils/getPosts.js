// src/utils/getPosts.js
/**
 * Artículos publicados, del más nuevo al más viejo, desde src/content/articulos (antes, Firestore).
 * Misma forma que antes ({ slug, data: { title, description, pubDate, heroImage, tags, author, content } })
 * para que portada, Novedades, temas y blog no cambien.
 */
import { getCollection } from 'astro:content';
import { slugify } from '@/utils/slugify';

export const POSTS_PER_PAGE = 9;

export async function getSortedPosts() {
  const entradas = await getCollection('blog', ({ data }) => !data.borrador);
  return entradas
    .map((e) => ({
      slug: e.data.slug,
      data: {
        title: e.data.title,
        description: e.data.description,
        seoTitle: e.data.seoTitle ?? '',
        pubDate: e.data.pubDate,
        heroImage: e.data.cover?.src ?? '/images/banner-web-1.png',
        heroAlt: e.data.cover?.alt ?? e.data.title,
        tags: e.data.tags,
        author: e.data.autor,
        initialLikes: 0,
        translationKey: e.data.translationKey,
        idiomaOriginal: e.data.idiomaOriginal,
        content: e.body ?? '',
      },
    }))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Artículos con una etiqueta (comparada como slug: sin tildes ni espacios). */
export async function getPostsByTag(tag) {
  return (await getSortedPosts()).filter((p) => p.data.tags.some((t) => slugify(t) === slugify(tag)));
}

export function getPagination(posts, currentPage) {
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  return {
    currentPage: currentPage,
    totalPages: totalPages,
    posts: posts.slice(startIndex, endIndex),
  };
}
