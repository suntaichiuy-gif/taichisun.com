/**
 * Etapa 0 del plan de migración (docs/migracion/etapa-0-rescate.md): copia COMPLETA y de SOLO LECTURA del
 * proyecto de Firebase a una carpeta local. No escribe ni borra nada en Firebase.
 *
 * Uso (lo corre quien tenga la clave de la cuenta de servicio del proyecto):
 *   GOOGLE_APPLICATION_CREDENTIALS=/ruta/a/clave.json node scripts/rescate/exportar-firebase.mjs [carpeta]
 * Opcional: BUCKET=nombre-del-bucket si no es <proyecto>.appspot.com ni <proyecto>.firebasestorage.app
 *
 * Resultado en <carpeta> (por defecto ./rescate-AAAA-MM-DD):
 *   firestore/<coleccion>.json   todos los documentos, con sus subcolecciones (p. ej. comments) anidadas
 *   auth-usuarios.json           uid, mail, nombre, proveedor, fechas (sin contraseñas)
 *   storage/...                  todos los archivos del bucket, con su ruta original
 *   resumen.json                 cantidades, para comprobar que no falta nada
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Timestamp, DocumentReference, GeoPoint } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { getStorage } from "firebase-admin/storage";

const clave = process.env.GOOGLE_APPLICATION_CREDENTIALS;
if (!clave) { console.error("Falta GOOGLE_APPLICATION_CREDENTIALS (ruta al JSON de la cuenta de servicio)."); process.exit(1); }
const cuenta = JSON.parse(readFileSync(clave, "utf8"));
const proyecto = cuenta.project_id;
const salida = process.argv[2] ?? `rescate-${new Date().toISOString().slice(0, 10)}`;
mkdirSync(join(salida, "firestore"), { recursive: true });

initializeApp({ credential: cert(cuenta), projectId: proyecto });
const db = getFirestore();
const resumen = { proyecto, fecha: new Date().toISOString(), firestore: {}, usuarios: 0, storage: { archivos: 0, bytes: 0, bucket: null } };

/** Valores de Firestore a JSON legible y reversible. */
function plano(v) {
  if (v instanceof Timestamp) return { __tipo: "timestamp", iso: v.toDate().toISOString() };
  if (v instanceof DocumentReference) return { __tipo: "ref", ruta: v.path };
  if (v instanceof GeoPoint) return { __tipo: "geo", lat: v.latitude, lng: v.longitude };
  if (Buffer.isBuffer(v) || v instanceof Uint8Array) return { __tipo: "bytes", base64: Buffer.from(v).toString("base64") };
  if (Array.isArray(v)) return v.map(plano);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plano(x)]));
  return v;
}

async function coleccion(ref, ruta) {
  const snap = await ref.get();
  const docs = [];
  for (const d of snap.docs) {
    const sub = {};
    for (const s of await d.ref.listCollections()) sub[s.id] = await coleccion(s, `${ruta}/${d.id}/${s.id}`);
    docs.push({ id: d.id, datos: plano(d.data()), ...(Object.keys(sub).length ? { subcolecciones: sub } : {}) });
    resumen.firestore[ruta.replace(/\/[^/]+\//g, "/*/")] = (resumen.firestore[ruta.replace(/\/[^/]+\//g, "/*/")] ?? 0) + 1;
  }
  return docs;
}

console.log(`Proyecto ${proyecto} → ${salida}`);
for (const c of await db.listCollections()) {
  const docs = await coleccion(c, c.id);
  writeFileSync(join(salida, "firestore", `${c.id}.json`), JSON.stringify(docs, null, 2));
  console.log(`  firestore/${c.id}: ${docs.length} documentos`);
}

const usuarios = [];
let pagina;
do {
  const r = await getAuth().listUsers(1000, pagina);
  for (const u of r.users) usuarios.push({
    uid: u.uid, email: u.email, nombre: u.displayName, foto: u.photoURL, verificado: u.emailVerified, deshabilitado: u.disabled,
    proveedores: u.providerData.map((p) => p.providerId), creado: u.metadata.creationTime, ultimoIngreso: u.metadata.lastSignInTime,
    claims: u.customClaims ?? null,
  });
  pagina = r.pageToken;
} while (pagina);
writeFileSync(join(salida, "auth-usuarios.json"), JSON.stringify(usuarios, null, 2));
resumen.usuarios = usuarios.length;
console.log(`  auth: ${usuarios.length} usuarios`);

const candidatos = [process.env.BUCKET, `${proyecto}.appspot.com`, `${proyecto}.firebasestorage.app`].filter(Boolean);
for (const nombre of candidatos) {
  const bucket = getStorage().bucket(nombre);
  try { if (!(await bucket.exists())[0]) continue; } catch { continue; }
  resumen.storage.bucket = nombre;
  const [archivos] = await bucket.getFiles();
  for (const f of archivos) {
    if (f.name.endsWith("/")) continue;
    const destino = join(salida, "storage", f.name);
    mkdirSync(dirname(destino), { recursive: true });
    await f.download({ destination: destino });
    resumen.storage.archivos++; resumen.storage.bytes += Number(f.metadata.size ?? 0);
  }
  console.log(`  storage ${nombre}: ${resumen.storage.archivos} archivos`);
  break;
}
if (!resumen.storage.bucket) console.warn("  storage: no se encontró el bucket; probar con BUCKET=<nombre>");

writeFileSync(join(salida, "resumen.json"), JSON.stringify(resumen, null, 2));
console.log("Listo. Revisar resumen.json y guardar la carpeta en dos lugares.");
