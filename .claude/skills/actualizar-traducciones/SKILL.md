---
name: actualizar-traducciones
description: Trae a este repositorio las traducciones aprobadas (pt/fr/en) de PÁGINAS y BIOGRAFÍAS desde el monorepo CMAD/sitios-web-sifu, las verifica y deja un commit. Los artículos no: se traducen acá con /articulo. Uso - /actualizar-traducciones
---
# /actualizar-traducciones

Solo páginas institucionales y biografías del linaje. **Los artículos y sus traducciones viven en este
repositorio** (`src/content/articulos`, `src/content/traducciones/articles`) y se manejan con `/articulo`; el
monorepo ya no es su fuente.

1. Asegurate de tener el monorepo `CMAD/sitios-web-sifu` clonado al lado (p. ej. `../sitios-web-sifu`) y actualizado.
2. En el monorepo: `pnpm check` (sin errores) y `pnpm i18n:status --site taichisun`.
3. `cd ../sitios-web-sifu && pnpm export:taichisun <ruta de este repo>`: copia solo las traducciones `approved`
   de `pages` y `masters` y regenera `src/i18n/routes.json`.
4. Acá: `npm run build`, revisá `git diff --stat` (no tiene que cambiar nada en `traducciones/articles`) y abrí 2–3 páginas nuevas o cambiadas con `npx astro dev`.
5. Commit en la rama de trabajo (`docs/estado.md`; no crear ramas nuevas) con el resumen: cuántas traducciones nuevas o actualizadas por idioma.
