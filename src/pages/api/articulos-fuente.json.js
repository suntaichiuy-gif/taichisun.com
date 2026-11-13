/**
 * Artículos PUBLICADOS en español, tal como se leen en /blog, para sincronizar el texto fuente de las
 * traducciones en el monorepo (CMAD/sitios-web-sifu: `pnpm sync:taichisun`). Solo contenido ya público:
 * nada de borradores, autores internos, likes ni comentarios.
 */
import { adminDB } from '@/lib/firebase/admin.js';
import { articleBody, sourceHash } from '@/lib/traducciones.js';

export const prerender = false;

export async function GET() {
  try {
    const snap = await adminDB.collection('articles').where('status', '==', 'published').get();
    const articles = snap.docs.map((doc) => {
      const d = doc.data();
      const body = articleBody(d.content, d.title);
      return {
        slug: doc.id,
        title: d.title || '',
        description: d.description || '',
        pubDate: d.pubDate || null,
        updatedAt: d.updatedAt?.toDate?.()?.toISOString() ?? null,
        tags: Array.isArray(d.tags) ? d.tags : [],
        heroImage: d.heroImage || null,
        body,
        sourceHash: sourceHash(body),
      };
    }).sort((a, b) => a.slug.localeCompare(b.slug));
    return new Response(JSON.stringify({ generated: new Date().toISOString(), articles }), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=60' },
    });
  } catch (error) {
    console.error('articulos-fuente:', error);
    return new Response(JSON.stringify({ error: 'No se pudieron leer los artículos' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
