# Publicar el sitio en Cloudflare (guía para hacerlo en una tarde, en la casa del sifu)

Preparado el 2026-12-04. Objetivo: en menos de 4 horas, con la computadora del sifu y cuentas a su nombre, dejar
el sitio publicado en Cloudflare y al sifu publicando artículos en cuatro idiomas con Claude.

## Qué ya está listo (rama `diseno/templo-noche`)
- **Sitio estático:** todo se genera al publicar; no depende de Firebase ni de Vercel. 215 páginas.
- **Artículos en archivos:** los 29 en español (`src/content/articulos`) y sus 87 traducciones aprobadas
  (`src/content/traducciones/articles/{pt,fr,en}`), con sus portadas en `public/images/blog`.
- **Cuatro idiomas para Google:** cada artículo en `/blog/<slug>`, `/pt/blog/…`, `/fr/blog/…`, `/en/blog/…`, con
  `hreflang` entre las versiones, en el mapa del sitio (`sitemap-index.xml`) y el selector de idioma apuntando al
  mismo artículo. Listas en `/pt/blog`, `/fr/blog`, `/en/blog`.
- **Redirecciones 301** de las URLs viejas (`public/_redirects`) y página 404 propia.
- **El Claude del sifu:** `/articulo` (escribe en el idioma que quiera; sale en los cuatro), más `/evento`,
  `/datos-escuela`, `/corregir`, `/ver-sitio`, `/deshacer`.
- **Editor visual opcional:** Pages CMS (`.pages.yml`), para editar artículos sin Claude.
- Probado en local con el servidor de Cloudflare (`wrangler pages dev dist`): rutas, 301, 404, imágenes.

## Qué NO tiene esta versión
- **Comentarios, likes, inicio de sesión y el panel de administración:** dependían de Firebase (del que solo
  Alexander tiene acceso). Se rehacen en Cloudflare más adelante (etapa 3 de `plan-cloudflare.md`). Los
  comentarios que hay hoy siguen en Firebase hasta que Alexander haga la copia (`etapa-0-rescate.md`).
- **El diseño original:** la conversión está hecha solo sobre el diseño «noche». Hacerla sobre `main` es repetir
  el trabajo.

## Lo que hay que tener a mano
| Qué | Para qué | Quién |
|---|---|---|
| Computadora del sifu con internet | todo | sifu |
| Email del sifu (el de la escuela) y acceso a él | verificar cuentas | sifu |
| Celular del sifu | segundo factor (2FA) | sifu |
| Login de GitHub `suntaichiuy-gif` | el repositorio | sifu |
| Login del registrador del dominio `taichisun.com` (dónde se compró) | solo para pasar el dominio | sifu o quien lo compró |
| Tarjeta para Claude | plan pago de Claude (Pro alcanza; ver precio al contratar) | sifu |

**Cuentas a crear o usar, todas a nombre del sifu:** Claude (Pro), GitHub (ya existe), Cloudflare (gratis).
Nada se crea a nombre de Carlos.

## Paso a paso (con tiempos estimados)

### 1. Cuentas (40–60 min)
1. **GitHub:** entrar como `suntaichiuy-gif`. Activar 2FA si no lo tiene (Settings → Password and
   authentication). Hacer el repositorio **privado**: repo `taichisun.com` → Settings → General → Danger Zone →
   Change visibility → Private. Agregar a Carlos como colaborador (Settings → Collaborators).
2. **Claude:** crear la cuenta en claude.ai con el email del sifu, contratar Pro, activar 2FA si lo ofrece.
3. **Cloudflare:** crear la cuenta en dash.cloudflare.com con el email del sifu (plan gratis). Activar 2FA
   (My Profile → Authentication). Agregar a Carlos como miembro más adelante (Manage Account → Members).

### 2. Claude en la computadora del sifu (20–30 min)
1. Instalar **Git** (Mac: al pedir `git` en Terminal ofrece instalarlo; Windows: git-scm.com), **Node.js LTS**
   (nodejs.org, instalador) y **GitHub Desktop** (desktop.github.com): con él el sifu entra a GitHub una vez y
   clona el repositorio privado sin claves a mano (File → Clone repository → `suntaichiuy-gif/taichisun.com`,
   en Documentos). Desde ahí `git push` funciona también desde Claude.
2. Instalar la **app de escritorio de Claude** (claude.ai/download), entrar con su cuenta y abrir la pestaña Code.
3. Abrir una sesión nueva y pegar el **Prompt 1** (abajo): Claude clona el repositorio, instala y lo prueba.

### 3. Cloudflare publica el sitio (20 min)
1. Cloudflare → **Workers & Pages** → Create → pestaña **Pages** → **Connect to Git**. (Si la pantalla ofrece
   solo Workers, buscar el enlace «Pages» o «Looking to deploy Pages?».)
2. Autorizar GitHub (la app de Cloudflare) solo para el repositorio `taichisun.com`. Funciona con repositorio
   privado y cuenta gratis de GitHub.
3. Configuración:
   - Project name: `taichisun` (queda en `taichisun.pages.dev`; si está tomado, `taichisun-uy`).
   - **Production branch: `diseno/templo-noche`.**
   - Framework preset: Astro. Build command: `npm run build`. Build output directory: `dist`.
   - Variable de entorno: `NODE_VERSION` = `22`.
4. Save and Deploy. En 2–4 minutos: `https://taichisun.pages.dev`. Revisar: portada, un artículo en español,
   el mismo en inglés, `/historia` (tiene que llevar a `/sun-taiji-quan#historia`), una dirección inventada (404).
5. Desde ahí, **cada `git push` a esa rama publica solo** (gratis: 500 publicaciones por mes). Un push a otra
   rama genera una versión de prueba con su propia dirección. No hace falta GitHub Actions.
6. Anotar la dirección en `docs/estado.md` (Claude lo hace con el Prompt 3).

### 4. Prueba de punta a punta con el sifu (30–45 min)
Con el **Prompt 2**: el sifu escribe un artículo corto en el idioma que quiera, Claude lo traduce, se lo
muestra, él dice «sí», Claude lo sube y a los 2 minutos está en `taichisun.pages.dev` en los cuatro idiomas.
Si es solo una prueba, después se despublica con `borrador: true` (lo hace `/articulo`).

### 5. Dominio `taichisun.com` (opcional en el día; 30 min + espera)
**Antes, decidir con el sifu:** al pasar el dominio, el sitio nuevo reemplaza al de Vercel y se dejan de ver
los comentarios, los likes y el inicio de sesión (siguen guardados en Firebase).
1. Cloudflare → Add a domain → `taichisun.com` → plan Free. Revisa los registros DNS actuales: **confirmar que
   copió los de correo (MX, TXT)** si la escuela usa mail con ese dominio.
2. En el registrador del dominio: cambiar los nameservers por los dos que da Cloudflare. Tarda de minutos a
   horas; el sitio viejo sigue funcionando mientras tanto.
3. Cuando Cloudflare diga «Active»: proyecto `taichisun` → Custom domains → agregar `www.taichisun.com` y
   `taichisun.com` (la segunda redirige a la primera).
4. Probar las URLs de siempre (`/blog/<slug>`, `/clases`, `/historia`).
5. Avisar a Alexander que el dominio pasó a Cloudflare (su proyecto de Vercel puede quedar como respaldo unos días).

## Prompts para pegar en Claude (en la computadora del sifu)

**Prompt 1 — preparar**
> Estamos en el repositorio del sitio (lo cloné con GitHub Desktop en Documentos/taichisun.com). Cambiá a la rama
> `diseno/templo-noche`, instalá las dependencias con `npm install` y corré `npm run build`. Si todo termina sin
> errores, mostrame el sitio con `npm run dev` y abrí la portada y el artículo `/blog/Conociendo-a-Sun-Lutang`.
> Después leé `CLAUDE.md` y `docs/estado.md` y decime en tres líneas qué podemos hacer desde acá.

(Abrir la sesión de Claude Code en esa carpeta. Claude va a pedir permiso para `npm install`: aceptar.)

**Prompt 2 — primer artículo**
> /articulo Quiero publicar este artículo. Lo escribí en <idioma>. Título: «…». Texto: …

**Prompt 3 — dejar anotado**
> Actualizá `docs/estado.md`: el sitio se publica en Cloudflare (proyecto `taichisun`, dirección
> `https://taichisun.pages.dev`, rama de producción `diseno/templo-noche`); cada vez que subimos se publica solo.
> El dominio <todavía está en Vercel | ya pasó a Cloudflare>. Guardá y subí.

**Prompt para un cambio de diseño (lo hace Carlos, o el sifu con Carlos al lado)**
> Quiero cambiar <qué> en <qué página>. Mostrámelo primero en una versión de prueba, sin publicar.

## Si algo falla
- **Build falla en Cloudflare:** Deployments → el último → View build log. Lo más común: `NODE_VERSION` mal
  puesto. Pegarle el log a Claude.
- **El sitio de Cloudflare muestra algo roto:** el de Vercel sigue igual mientras no se toque el dominio; no hay
  apuro.
- **Volver atrás una publicación:** `/deshacer` (Claude revierte el último cambio y lo sube), o en Cloudflare →
  Deployments → un deploy anterior → Rollback.
