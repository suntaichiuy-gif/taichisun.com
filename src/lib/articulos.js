/**
 * Texto de los artículos del blog (viven en Firestore, se editan desde el panel).
 *
 * `sourceHash` es la huella del TEXTO en español (no del Markdown literal: el editor reformatea al guardar).
 * La publica `/api/articulos-fuente.json` para que el monorepo de traducción (CMAD/sitios-web-sifu,
 * `pnpm sync:taichisun`) sepa qué traducciones quedaron desactualizadas. Las traducciones de artículos NO
 * viven en este repositorio: ver docs/plan-traducciones-articulos.md.
 */
import { createHash } from 'node:crypto';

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
