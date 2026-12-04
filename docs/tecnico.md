# Referencia técnica — taichisun.com (Escuela Sun Taiji Quan Uruguay)

> **Rama `diseno/templo-noche` (2026-12-04):** el sitio es **estático** (`output: 'static'`, `build.format: 'file'`,
> sin adaptador) y se publica en Cloudflare Pages (`docs/migracion/publicar-en-cloudflare.md`). Los artículos son
> archivos: `src/content/articulos/*.md` (colección `blog`) y `src/content/traducciones/articles/<idioma>/*.md`;
> rutas entre idiomas armadas desde esos archivos en `src/i18n/index.ts`. Firebase, el panel, comentarios, likes
> e inicio de sesión se quitaron en esta rama. Redirecciones: `redirects` en `astro.config.mjs` y
> `public/_redirects` (las dos iguales). Lo que sigue de este documento describe `main`.

Para Carlos y los agentes técnicos (`.claude/agents`). Las instrucciones para trabajar con el sifu están en
`CLAUDE.md`; el diseño de ese Claude, en `docs/claude/diseno.md`.

Sitio de la escuela de Sifu Jorge Quiñones. **Astro en modo servidor + Vercel + Firebase** (Firestore, Auth,
Storage), islas React y Tailwind. Idioma de trabajo y de la documentación: **español**.

## Repositorios
- **Original:** `alexandersilvera/tai-chi-chuan-uruguay` (Alexander Silvera). Es el que está en producción.
  **No se abren PRs ahí sin consultar al responsable.**
- **`CMAD/tai-chi-sun-uruguay`** (privado): copia de trabajo con todo el historial. Rama `cmad/main`;
  **no acumular ramas** (las de trabajo se integran y se borran).
- **`suntaichiuy-gif/taichisun.com`**: repositorio de la escuela; `main` = `cmad/main`.
- **`CMAD/sitios-web-sifu`**: monorepo de traducción (glosario, agentes traductores y revisores, marcas de duda).

## Reglas (leer primero)
- **No cambiar el stack.** No romper URLs en español: son las de producción. Lo traducido vive en `/pt`, `/fr`, `/en`.
- **No inventar** datos de linaje, fechas, cargos ni títulos. Las dudas de contenido van al monorepo (`pnpm flags`)
  y las decide una persona.
- **Un rediseño cambia el diseño, no el contenido:** mismos textos, mismas secciones, mismo orden.
- **Seguridad:** cambios en `firestore.rules` se prueban antes con `tests/firestore-rules` (emulador). Las rutas
  `/api/admin/*` usan `verifyAdminAuth` (`src/lib/firebase/verify-admin.js`). Nunca subir credenciales.
- **Desarrollo local completo** (login, panel, editor) sin tocar el Firebase real: emuladores, `docs/emuladores.md`.
  El Firestore de producción es compartido con el sitio publicado: no escribir en él sin OK explícito.
- **Antes de terminar:** `npm run build` sin errores (y `cd tests/firestore-rules && npm test` si se tocaron reglas).

## Comandos
| Comando | Qué hace |
|---|---|
| `npm run dev` | Desarrollo contra el Firebase configurado en `.env` |
| `npm run emuladores` · `npm run emuladores:seed` · `npm run dev:emuladores` | Emuladores de Firebase, datos de prueba y sitio contra ellos |
| `npm run build` | Compilación de producción (Vercel) |
| `npm run astro check` | Tipos y validación |

## Contenido: qué vive dónde
| Contenido | Español | Traducciones (pt, fr, en) |
|---|---|---|
| Páginas institucionales | `src/pages/*.astro` | `src/content/traducciones/pages` → `src/pages/[lang]/[...path].astro` (prerender) |
| Biografías del linaje | `src/pages/maestros/*.astro` | `src/content/traducciones/masters` |
| **Artículos del blog** | **Firestore `articles/{slug}`**, se editan en `/dashboard/articulos` | **No están en el código.** Plan: `docs/plan-traducciones-articulos.md` |

- Las traducciones de páginas y maestros **no se editan a mano**: se traducen y revisan en el monorepo y se traen
  con `/actualizar-traducciones` (`pnpm export:taichisun`, que ya no exporta artículos).
- Solo se publica lo que está `translation.status: approved`.
- `src/content/blog/` es una copia vieja de los artículos (anterior a Firestore); no es lo publicado.
- `/api/articulos-fuente.json` (público, solo publicados) expone el español con su huella (`src/lib/articulos.js`)
  para `pnpm sync:taichisun` en el monorepo.
- Datos de la escuela (WhatsApp, horario, dirección, mapa, redes): **un solo lugar**, `src/data/escuela.ts`.

## Multi-idioma
- `src/i18n/index.ts`: idiomas, menú (`NAV`), textos de interfaz (`UI`), `alternatesFor()`, `routeFor()`.
  `routes.json` (generado por el monorepo) mapea cada página entre idiomas.
- El idioma sale de la URL (`localeFromPath`); `Layout`, `SEO` (hreflang), `Header` y `Footer` lo usan solos.
- El blog existe solo en español: en `/pt`, `/fr` y `/en` el menú lleva a `/blog`.

## Firebase
- Colecciones: `articles/{slug}` (+ `comments`), `likes/{slug}`, `likesLog`, `users/{uid}` (`isAdmin`),
  `abuseReports`, y `posts` (heredada). Reglas en `firestore.rules`.
- Cliente: `src/lib/firebase/client.js`; Admin SDK: `src/lib/firebase/admin.js` (variables `FIREBASE_*` en Vercel).
- Login con Google; el panel `/dashboard` solo para administradores (verificado en el servidor).

## Diseño
`docs/sistema-de-diseno.md`. Tokens en `src/styles/global.css` (`:root`, tripletes «R G B») → clases Tailwind
(`bg-fondo`, `text-texto`, `text-acento-claro`, `font-titulo`…). Plantillas en `src/components/ui/` (`Pagina`,
`PerfilMaestro`, `Articulo`…). **Las páginas no llevan colores, fuentes ni anchos propios**; español y
traducciones usan las mismas plantillas. Nunca `backdrop-filter` en el encabezado fijo (rompe el menú móvil).

## Agentes y skills
`.claude/agents/`: desarrollo, seguridad, seo, qa. Skills técnicas: `/actualizar-traducciones`. Las del sifu
(`/evento`, `/datos-escuela`, `/corregir`, `/ver-sitio`, `/deshacer`) están en `CLAUDE.md`.
