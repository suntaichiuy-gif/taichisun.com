---
name: actualizar-traducciones
description: Trae a este repositorio las traducciones aprobadas (pt/fr/en) desde el monorepo CMAD/sitios-web-sifu, las verifica y deja un commit. Uso - /actualizar-traducciones
---
# /actualizar-traducciones

1. Asegurate de tener el monorepo `CMAD/sitios-web-sifu` clonado al lado (p. ej. `../sitios-web-sifu`) y actualizado.
2. En el monorepo: `pnpm check` (sin errores) y `pnpm i18n:status` (nada desactualizado `!` que se quiera publicar).
3. `cd ../sitios-web-sifu && pnpm export:taichisun <ruta de este repo>`: copia solo las traducciones `approved`,
   regenera `src/i18n/routes.json` y copia las portadas.
4. Acá: `npm run build`, revisá `git diff --stat` y abrí 2–3 páginas nuevas o cambiadas con `npx astro dev`.
5. Commit en una rama `traducciones/AAAA-MM-DD` con el resumen (cuántas traducciones nuevas o actualizadas por idioma).
