import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import { readFileSync } from 'node:fs';

const rulesFile = process.argv[2] ?? new URL('../../firestore.rules', import.meta.url).pathname;
const env = await initializeTestEnvironment({ projectId: 'demo-taichi', firestore: { rules: readFileSync(rulesFile, 'utf8'), host: '127.0.0.1', port: 8080 } });
const results = [];
const t = async (name, expectOk, fn) => {
  try { await (expectOk ? assertSucceeds(fn()) : assertFails(fn())); results.push(['OK  ', name]); }
  catch (e) { results.push(['FALLA', name]); }
};
await env.withSecurityRulesDisabled(async (c) => {
  const db = c.firestore();
  await setDoc(doc(db, 'users/admin1'), { email: 'a@x', isAdmin: true });
  await setDoc(doc(db, 'users/alice'), { email: 'alice@x', isAdmin: false });
  await setDoc(doc(db, 'likes/post-1'), { count: 5 });
});
const alice = env.authenticatedContext('alice').firestore();
const bob = env.authenticatedContext('bob').firestore();
const admin = env.authenticatedContext('admin1').firestore();
const anon = env.unauthenticatedContext().firestore();

await t('usuario nuevo crea su perfil con isAdmin:false (AuthContext)', true, () => setDoc(doc(bob, 'users/bob'), { email: 'b@x', displayName: '', photoURL: '', isAdmin: false }));
await t('usuario NO puede crearse con isAdmin:true', false, () => setDoc(doc(env.authenticatedContext('carol').firestore(), 'users/carol'), { email: 'c@x', isAdmin: true }));
await t('usuario NO puede ponerse isAdmin:true (update)', false, () => updateDoc(doc(alice, 'users/alice'), { isAdmin: true }));
await t('usuario puede editar su displayName', true, () => updateDoc(doc(alice, 'users/alice'), { displayName: 'Alice' }));
await t('usuario NO lee el perfil de otro', false, () => getDoc(doc(alice, 'users/admin1')));
await t('admin puede dar admin a otro', true, () => updateDoc(doc(admin, 'users/alice'), { isAdmin: true }));
await t('like +1 con sesión', true, () => setDoc(doc(bob, 'likes/post-1'), { count: 6 }));
await t('like -1 con sesión', true, () => setDoc(doc(bob, 'likes/post-1'), { count: 5 }));
await t('like NO salta a 1000', false, () => setDoc(doc(bob, 'likes/post-1'), { count: 1000 }));
await t('like NO sin sesión', false, () => setDoc(doc(anon, 'likes/post-1'), { count: 6 }));
await t('primer like de un post crea count:1', true, () => setDoc(doc(bob, 'likes/post-2'), { count: 1 }));
await t('NO escribir en likesLog desde el cliente', false, () => setDoc(doc(anon, 'likesLog/x'), { a: 1 }));
await t('cualquiera lee artículos', true, () => getDoc(doc(anon, 'articles/x')));
await t('usuario normal NO escribe artículos', false, () => setDoc(doc(bob, 'articles/x'), { title: 'hack' }));
for (const [r, n] of results) console.log(r, n);
await env.cleanup();
