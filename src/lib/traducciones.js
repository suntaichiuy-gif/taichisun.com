/**
 * Estado de las traducciones de los artículos del blog (los artículos en español viven en Firestore; las
 * traducciones aprobadas llegan desde el monorepo CMAD/sitios-web-sifu con `pnpm export:taichisun`).
 *
 * Cada traducción guarda en `translation.sourceHash` la huella del texto en español que se tradujo. Si la
 * huella del texto actual en Firestore es otra, la traducción está desactualizada.
 */
import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import routes from '@/i18n/routes.json';

export const TRANSLATION_LOCALES = ['pt', 'fr', 'en'];

/**
 * COPIA EXACTA de tools/scripts/source-hash.mjs del monorepo (normalizeSource / hashBody): la huella se
 * calcula sobre el texto y no sobre el Markdown literal, porque el editor reescribe el formato al guardar.
 * Si se cambia allí, cambiarla aquí.
 */
export function normalizeSource(md) {
  return String(md ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/\\([\\`*_{}[\]()#+\-.!>|~])/g, '$1')
    .replace(/^[ \t]*([-*_])([ \t]*\1){2,}[ \t]*$/gm, '')
    .replace(/^[ \t]*(?:(?:[-*+]|\d+[.)]|#{1,6}|>)[ \t]+)+/gm, '')
    .replace(/^[ \t]*[=-]{2,}[ \t]*$/gm, '')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
export const sourceHash = (body) => createHash('sha256').update(normalizeSource(body)).digest('hex').slice(0, 12);

/**
 * Cuerpo publicado de un artículo: si el Markdown empieza con el mismo título como H1, se quita (la
 * plantilla ya pone el H1). Es también el texto que se traduce.
 */
export function articleBody(content, title) {
  return String(content ?? '').replace(/^\s*#\s+[^\n]*\n/, (m) =>
    m.replace(/^\s*#\s+/, '').trim().toLowerCase() === String(title ?? '').trim().toLowerCase() ? '' : m);
}

const norm = (s) => { try { return decodeURIComponent(s).normalize('NFC'); } catch { return String(s).normalize('NFC'); } };

let cache;
/** slug español (id del documento en Firestore) → { [locale]: { hash, path, title } } */
async function translationsBySlug() {
  if (cache) return cache;
  const entries = await getCollection('traducciones');
  const byKey = {};
  for (const e of entries) {
    const [collection, locale] = e.id.split('/');
    if (collection !== 'articles') continue;
    (byKey[e.data.translationKey] ??= {})[locale] = { hash: String(e.data.translation?.sourceHash ?? ''), title: e.data.title };
  }
  cache = new Map();
  for (const [k, paths] of Object.entries(routes)) {
    if (!k.startsWith('articles:') || !paths.es) continue;
    const key = k.slice('articles:'.length);
    const slug = norm(paths.es.replace(/^\/blog\//, ''));
    const tr = byKey[key] ?? {};
    for (const l of Object.keys(tr)) tr[l].path = paths[l];
    cache.set(slug, { key, translations: tr });
  }
  return cache;
}

/**
 * Estado por idioma de un artículo: 'al-dia' | 'desactualizada' | 'falta'.
 * `publicada` indica si la traducción está en el sitio (aunque esté desactualizada sigue publicada).
 */
export async function translationStatus(slug, content, title) {
  const map = await translationsBySlug();
  const info = map.get(norm(slug));
  const hash = sourceHash(articleBody(content, title));
  const out = {};
  for (const l of TRANSLATION_LOCALES) {
    const t = info?.translations[l];
    if (!t) out[l] = { estado: 'falta' };
    else out[l] = { estado: t.hash.padStart(12, '0') === hash ? 'al-dia' : 'desactualizada', path: t.path, titulo: t.title };
  }
  return { hash, translationKey: info?.key ?? null, idiomas: out };
}
