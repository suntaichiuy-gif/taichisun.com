---
name: actualizar-traducciones
description: Trae a este repositorio las traducciones aprobadas (pt/fr/en) de PÁGINAS y BIOGRAFÍAS desde el monorepo CMAD/sitios-web-sifu, las verifica y deja un commit. Los artículos del blog no se traen (viven en Firestore). Uso - /actualizar-traducciones
---
# /actualizar-traducciones

Solo páginas institucionales y biografías del linaje. **Los artículos del blog no entran a este repositorio**:
son contenido del panel (Firestore); ver `docs/plan-traducciones-articulos.md`.

1. Asegurate de tener el monorepo `CMAD/sitios-web-sifu` clonado al lado (p. ej. `../sitios-web-sifu`) y actualizado.
2. En el monorepo: `pnpm check` (sin errores) y `pnpm i18n:status --site taichisun`.
3. `cd ../sitios-web-sifu && pnpm export:taichisun <ruta de este repo>`: copia solo las traducciones `approved`
   de `pages` y `masters` y regenera `src/i18n/routes.json`.
4. Acá: `npm run build`, revisá `git diff --stat` (no tiene que aparecer nada en `traducciones/articles` ni en
   `public/images/blog`) y abrí 2–3 páginas nuevas o cambiadas con `npx astro dev`.
5. Commit en `cmad/main` (no crear ramas nuevas) con el resumen: cuántas traducciones nuevas o actualizadas por idioma.
