// src/lib/firebase/client.js
import { initializeApp, getApps } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";

// Configuración de Firebase usando variables de entorno públicas

const firebaseConfig = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY,
  authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
  measurementId: import.meta.env.PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Inicializar solo si hay API key válida
let appInstance;
let dbInstance;

if (firebaseConfig.apiKey) {
  appInstance = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  dbInstance = getFirestore(appInstance);
  // Desarrollo local con emuladores (npm run dev:emuladores, ver docs/emuladores.md). Todos los componentes
  // usan esta misma `app`, así que conectarla acá alcanza: getAuth(app) y getStorage(app) devuelven la misma
  // instancia ya conectada. Nunca está activo en producción (la variable solo existe en .env.emulators).
  if (import.meta.env.PUBLIC_FIREBASE_EMULATORS === "true" && !globalThis.__firebaseEmulatorsConnected) {
    globalThis.__firebaseEmulatorsConnected = true;
    connectFirestoreEmulator(dbInstance, "127.0.0.1", 8080);
    connectAuthEmulator(getAuth(appInstance), "http://127.0.0.1:9099", { disableWarnings: true });
    connectStorageEmulator(getStorage(appInstance), "127.0.0.1", 9199);
  }
} else {
  console.warn("Falta PUBLIC_FIREBASE_API_KEY, Firebase no se inicializará.");
}

export const app = appInstance;  // undefined si no se inicializa
export const db = dbInstance;    // undefined si no se inicializa
// Este archivo exporta 'app' y 'db'.