// Carga datos de prueba en los emuladores de Firebase (nunca en un proyecto real).
// - Usuario administrador (EMULATOR_ADMIN_EMAIL / EMULATOR_ADMIN_PASSWORD de .env.emulators).
// - Los artículos en español del monorepo CMAD/sitios-web-sifu (copia del blog publicado) como `published`.
// Uso: npm run emuladores:seed [-- <ruta al monorepo>]   (por defecto ../sitios-web-sifu)
// Requiere los emuladores corriendo (npm run emuladores). Ver docs/emuladores.md.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const env = Object.fromEntries(
  readFileSync(new URL('../.env.emulators', import.meta.url), 'utf8')
    .split('\n').filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);
const projectId = env.FIREBASE_PROJECT_ID;
if (!projectId?.startsWith('demo-')) throw new Error(`Proyecto «${projectId}»: el seed solo corre contra proyectos demo-* del emulador.`);

process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
initializeApp({ projectId });
const auth = getAuth();
const db = getFirestore();

// 1) Administrador
const email = env.EMULATOR_ADMIN_EMAIL;
let user;
try { user = await auth.getUserByEmail(email); }
catch { user = await auth.createUser({ email, password: env.EMULATOR_ADMIN_PASSWORD, displayName: 'Admin (emulador)' }); }
await db.collection('users').doc(user.uid).set({ email, displayName: 'Admin (emulador)', photoURL: '', isAdmin: true });
console.log(`✓ administrador ${email}`);

// 2) Artículos
const mono = resolve(process.argv[2] ?? '../sitios-web-sifu');
const dir = join(mono, 'sites/taichisun/src/content/articles/es');
if (!existsSync(dir)) throw new Error(`No encuentro ${dir}. Pasá la ruta al monorepo: npm run emuladores:seed -- <ruta>`);
let n = 0;
const batch = db.batch();
for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const raw = readFileSync(join(dir, f), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) continue;
  const d = parseYaml(m[1]);
  const pubDate = d.pubDate ? new Date(d.pubDate).toISOString() : new Date().toISOString();
  batch.set(db.collection('articles').doc(d.slug), {
    title: d.title,
    description: d.description ?? '',
    content: m[2].trim(),
    tags: d.tags ?? [],
    heroImage: d.cover?.src ?? '/images/banner-web-1.png',
    author: d.author ?? 'Jorge Quiñones',
    pubDate,
    status: 'published',
    createdAt: new Date(pubDate),
    updatedAt: new Date(pubDate),
  });
  n++;
}
await batch.commit();
console.log(`✓ ${n} artículos publicados desde ${dir}`);
process.exit(0);
