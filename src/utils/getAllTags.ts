import { getSortedPosts } from "@/utils/getPosts";
import { slugify } from "@/utils/slugify";

/** [etiqueta como slug, cantidad de artículos], de la más usada a la menos. */
export async function getAllTags(): Promise<[string, number][]> {
  const tagMap = new Map<string, number>();
  for (const p of await getSortedPosts()) {
    for (const tag of p.data.tags) tagMap.set(slugify(tag), (tagMap.get(slugify(tag)) || 0) + 1);
  }
  return Array.from(tagMap.entries()).sort((a, b) => b[1] - a[1]);
}
