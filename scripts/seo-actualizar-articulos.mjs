// Carga en Firestore las descriptions (y títulos cortos para buscadores) de los artículos del blog.
// Hoy los artículos no tienen `description` y todos mostraban la descripción genérica del sitio.
// Datos: scripts/data/seo-articulos.json (redactados a partir de cada artículo, uno por slug).
//
// Uso (con las mismas variables que usa el sitio: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY):
//   node scripts/seo-actualizar-articulos.mjs            → muestra qué cambiaría (no escribe nada)
//   node scripts/seo-actualizar-articulos.mjs --aplicar  → escribe solo los campos vacíos
//   node scripts/seo-actualizar-articulos.mjs --aplicar --pisar → reemplaza también los que ya tienen valor
import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const aplicar = process.argv.includes('--aplicar');
const pisar = process.argv.includes('--pisar');
const { FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY } = process.env;
if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY) {
  console.error('Faltan FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY (ver .env.example).');
  process.exit(1);
}
initializeApp({ credential: cert({ projectId: FIREBASE_PROJECT_ID, clientEmail: FIREBASE_CLIENT_EMAIL, privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') }) });
const db = getFirestore();
const datos = JSON.parse(readFileSync(new URL('./data/seo-articulos.json', import.meta.url), 'utf8'));

let cambios = 0, faltan = [];
for (const [slug, campos] of Object.entries(datos)) {
  const ref = db.collection('articles').doc(slug);
  const snap = await ref.get();
  if (!snap.exists) { faltan.push(slug); continue; }
  const actual = snap.data();
  const update = Object.fromEntries(Object.entries(campos).filter(([k, v]) => v && (pisar || !actual[k])));
  if (!Object.keys(update).length) continue;
  cambios++;
  console.log(`${aplicar ? '✓' : '·'} ${slug}: ${Object.keys(update).join(', ')}`);
  if (aplicar) await ref.update(update);
}
console.log(`\n${cambios} artículos ${aplicar ? 'actualizados' : 'a actualizar (usar --aplicar para escribir)'}.`);
if (faltan.length) console.log(`No encontrados en Firestore: ${faltan.join(', ')}`);
