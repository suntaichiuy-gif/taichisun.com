# Etapa 0: rescate de Firebase

Primer paso del plan de migración (`docs/migracion/plan-cloudflare.md`). Va antes de todo, se migre o no.

## Situación (2026-12-04)
- Producción (`taichisun.com`) se publica desde el repositorio y el proyecto de Vercel de Alexander Silvera.
- El blog da error 500 en todas las páginas `/blog/...`: el servidor no logra conectarse a Firebase (muy
  probablemente la clave de la cuenta de servicio, `FIREBASE_PRIVATE_KEY` en Vercel, fue revocada o venció).
- El proyecto de Firebase es `reino-da-mata-160a9`. **Ni la escuela ni Carlos tienen acceso**: la copia la tiene
  que hacer quien sea dueño del proyecto (Alexander, o la cuenta de Google con la que se creó).

## Qué ya está a salvo
- Los 29 artículos publicados en español, sus traducciones y portadas:
  `~/Documents/respaldos/taichisun-articulos-2026-12-03.tar.gz` (máquina de Carlos) y el monorepo
  `CMAD/sitios-web-sifu` (`sites/taichisun/src/content/articles`).

## Qué falta y solo está en Firebase
- Borradores y lo editado después del 2026-11-12.
- Comentarios (`articles/{slug}/comments`) y likes (`likes`, `likesLog`).
- Usuarios (`users`, Auth) e imágenes subidas desde el panel (Storage).

## Cómo hacer la copia (lo corre el dueño del proyecto)
Solo lee: no cambia ni borra nada en Firebase.
1. En la consola de Firebase → Configuración del proyecto → Cuentas de servicio → «Generar nueva clave privada».
   Guardar el JSON fuera de cualquier repositorio.
2. En una copia de este repositorio, con `npm install` hecho:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=/ruta/a/clave.json node scripts/rescate/exportar-firebase.mjs
   ```
3. Queda una carpeta `rescate-AAAA-MM-DD` con `firestore/*.json`, `auth-usuarios.json`, `storage/` y
   `resumen.json`. Mandarla comprimida a la escuela por un canal privado (contiene mails de usuarios).
4. Esa misma clave nueva, cargada en Vercel como `FIREBASE_PRIVATE_KEY` y `FIREBASE_CLIENT_EMAIL`, devuelve el blog
   mientras se migra. Después, borrar el JSON local.

Alternativa sin clave: consola de Google Cloud → Firestore → Importar/Exportar (requiere el plan Blaze) y bajar
el bucket de Storage.

## Después de recibirla
- Guardarla en dos lugares (no en un repositorio público).
- Comparar con los 29 del monorepo e incorporar lo que falte, revisado por una persona.
- Los comentarios y likes se migran a D1 en la etapa 2.

## Si Alexander no responde
Se pierde lo que solo está en Firebase (borradores, comentarios, likes). El sitio nuevo arranca con los 29
artículos ya copiados y sin comentarios. Se puede seguir con las etapas 1 y 2 igual.
