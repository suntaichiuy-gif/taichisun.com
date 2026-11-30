# Plan: traducciones de los artículos del blog en Firestore

> **Estado: propuesta, sin implementar.** Nada de esto está en el código todavía. Mientras tanto el blog existe
> solo en español; las páginas institucionales y las biografías sí están traducidas (en el código, porque su
> español también es código: los `.astro` de `src/pages`).

## Por qué
Los artículos son contenido del panel (Firestore). Sus traducciones vivían como archivos en este repositorio
(`src/content/traducciones/articles`), lo que obligaba a un commit y un deploy por cada artículo traducido o
corregido, y dejaba el español editable desde el panel pero sus traducciones congeladas en el código. Se
retiraron del repositorio (2026-11-30). Las 87 traducciones aprobadas (29 artículos × pt/fr/en) se conservan en
el monorepo de traducción `CMAD/sitios-web-sifu` (`sites/taichisun/src/content/articles/<locale>`), listas para
migrarse.

## Modelo de datos
Subcolección por artículo, con el mismo id del documento español (el slug, que es la URL de producción):

```
articles/{slug}                       ← español, como hoy
articles/{slug}/translations/{pt|fr|en}
  title, description, slug (URL en ese idioma), content (Markdown), cover? {src, alt}
  status: 'draft' | 'approved'        ← solo 'approved' se publica
  sourceHash                          ← huella del texto español traducido (src/lib/articulos.js)
  updatedAt, updatedBy
```

Reglas (`firestore.rules`): lectura pública solo si `status == 'approved'`; escritura solo administradores (igual
que `articles`). Se prueban antes con `tests/firestore-rules`.

## Sitio
- Rutas SSR (`prerender = false`, como `/blog/[...slug]`): `/pt/blog`, `/fr/blog`, `/en/blog` (listado) y
  `/<lang>/blog/<slug traducido>` (artículo). Índice `translations` por `slug` + `locale` (collection group) para
  resolver la URL traducida → artículo.
- `hreflang` y selector de idioma: el artículo español consulta qué traducciones aprobadas tiene; ya no salen de
  `src/i18n/routes.json` (que queda para páginas y maestros).
- `blog:index` en `routes.json` vuelve a tener pt/fr/en; el menú traducido apunta al blog traducido.
- Portada traducida: «último artículo» = la traducción aprobada más reciente de ese idioma (la portada traducida
  pasa a SSR o se resuelve en el cliente).
- `sitemap-blog.xml`: agrega las URLs traducidas aprobadas.

## Panel
- En cada artículo, insignias PT · FR · EN: ✓ al día (hash igual) · ! desactualizada · – falta · borrador.
- Cada insignia abre la traducción en el mismo editor (título, descripción, slug, cuerpo) con el español al lado
  para comparar, y botón **Aprobar** (un traductor automático nunca aprueba).
- Al editar el español de un artículo traducido: aviso de que las traducciones quedarán desactualizadas.
- Al borrar un artículo: se borran también sus traducciones (con aviso).

## Monorepo de traducción (CMAD/sitios-web-sifu)
Sigue siendo donde trabajan los agentes (glosario de Sun Lutang, marcas de duda, revisor):
1. `pnpm sync:taichisun` — trae el español publicado desde `/api/articulos-fuente.json` (ya existe).
2. `/traducir taichisun <pt|fr|en> articles` → revisión → `status: approved` (lo aprueba una persona o el revisor).
3. **Nuevo:** `pnpm push:taichisun-articulos` — sube las traducciones a Firestore por un endpoint de administración
   del sitio (`POST /api/admin/articles/translations`, protegido con `verifyAdminAuth`). Sin commit ni deploy.
   Sube como `draft` lo no aprobado y como `approved` lo aprobado; nunca toca el español.
- `export:taichisun` ya no exporta artículos (cambiado el 2026-11-30); sigue exportando páginas y maestros.

## Migración
1. Implementar y probar todo contra los emuladores (`docs/emuladores.md`), con las 87 traducciones cargadas.
2. Deploy del código (las rutas nuevas no muestran nada hasta que haya traducciones aprobadas).
3. **Con el OK del responsable:** `push:taichisun-articulos` contra producción. El Firestore de producción es el
   mismo que usa el sitio publicado; las traducciones son una subcolección nueva que el código actual ignora,
   así que escribirlas no afecta al sitio en línea.
4. Verificar `/pt/blog`, `/fr/blog`, `/en/blog`, hreflang y el panel.

## Preguntas abiertas
- ¿Quién aprueba traducciones en el panel: cualquier administrador o solo el sifu?
- ¿Las traducciones reutilizan la portada española o pueden tener la suya? (Hoy, la española.)
- ¿URLs con el slug traducido (`/pt/blog/a-importancia-da-linhagem…`) o con el slug español? Recomendado:
  traducido (SEO local); es lo que usaban las traducciones retiradas.
