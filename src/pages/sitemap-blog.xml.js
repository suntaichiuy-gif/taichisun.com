// Sitemap del blog, generado en cada pedido desde Firestore.
// @astrojs/sitemap solo lista páginas prerenderizadas; los artículos son SSR (prerender = false),
// por eso no aparecían en sitemap-index.xml. robots.txt declara este sitemap aparte.
import { getSortedPosts, POSTS_PER_PAGE } from '@/utils/getPosts';

export const prerender = false;
const SITE = 'https://www.taichisun.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const posts = await getSortedPosts();
  const pages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const urls = [
    { loc: `${SITE}/blog`, lastmod: posts[0]?.data.pubDate },
    ...Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ loc: `${SITE}/blog/page/${i + 2}` })),
    ...posts.map((p) => ({ loc: `${SITE}/blog/${encodeURIComponent(p.slug)}`, lastmod: p.data.pubDate })),
    // Las páginas de etiquetas no se incluyen (mismo criterio que astro.config.mjs).
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
