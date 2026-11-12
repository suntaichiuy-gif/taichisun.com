# Desarrollo local con los emuladores de Firebase

Para usar el sitio completo en local (inicio de sesión, panel `/dashboard`, editor de artículos, comentarios,
likes, subida de imágenes) **sin tocar el Firebase real**. Todo corre en la máquina, en un proyecto `demo-taichisun`
que no existe en la nube.

## Requisitos
- Node (el del proyecto) y **Java 11 o superior**. En macOS: `brew install openjdk` (el script ya busca el de
  Homebrew; `/usr/bin/java` de macOS sin un JDK instalado no sirve).
- El monorepo `CMAD/sitios-web-sifu` clonado al lado (`../sitios-web-sifu`): de ahí salen los artículos de prueba.

## Uso (tres terminales)
```bash
npm run emuladores          # Auth :9099, Firestore :8080, Storage :9199, interfaz en http://127.0.0.1:4000
npm run emuladores:seed     # administrador de prueba + los 29 artículos del blog (se puede repetir)
npm run dev:emuladores      # el sitio en http://localhost:4321 conectado a los emuladores
```
Entrar con «Iniciar sesión» → correo y contraseña de `EMULATOR_ADMIN_EMAIL` / `EMULATOR_ADMIN_PASSWORD` en
`.env.emulators`. Ese usuario solo existe en el emulador. Los datos se pierden al cerrar los emuladores.

## Cómo funciona
- `.env.emulators` (se carga con `astro dev --mode emulators`) define `PUBLIC_FIREBASE_EMULATORS=true` y una
  configuración `demo-*`. No son secretos.
- `src/lib/firebase/client.js` conecta Auth, Firestore y Storage del navegador a los emuladores;
  `src/lib/firebase/admin.js` hace lo mismo con el Admin SDK (sin credenciales).
- `firebase.emulators.json` y `storage.emulators.rules` son solo para el emulador: `firebase.json` (el de deploy)
  no cambia. Firestore usa las reglas reales (`firestore.rules`), así que el emulador también las prueba.
- `scripts/seed-emuladores.mjs` se niega a correr si el proyecto no es `demo-*`.
