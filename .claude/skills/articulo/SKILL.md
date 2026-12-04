---
name: articulo
description: Publica un artículo nuevo del sifu en los cuatro idiomas (español, portugués, francés, inglés). El sifu escribe o dicta el texto en el idioma que quiera; Claude arma el archivo, traduce a los otros tres, se lo muestra y lo publica con su «sí». También para corregir o actualizar un artículo existente. Uso - /articulo [texto o tema]
---
# /articulo

El artículo es del sifu: **su texto, su voz**. Vos lo ordenás, lo traducís y lo publicás. No agregues ideas,
datos, citas ni frases propias (tampoco una «invitación a clases» si él no la escribió).

## 1. Recibir el texto
- Puede llegar en español, inglés, portugués o francés, pegado, dictado o como archivo. Ese es el **idioma original**.
- Corregí solo ortografía y puntuación, y decile qué cambiaste. Si falta algo para entenderlo, preguntá una cosa.
- Pedile, si no lo dio: **título**, y si tiene **una foto** para la portada (opcional).
- Datos de linaje, fechas, nombres chinos y términos: tal como él los escribe y como ya están en el sitio
  (`docs/traduccion/glosario.md`). Si algo choca con lo que dice el sitio, preguntale; no elijas vos.

## 2. Armar el original en español
Archivo: `src/content/articulos/<clave>.md`. `<clave>` = título en minúsculas, sin tildes, con guiones
(`la-postura-wuji`). Si ya existe un archivo con esa clave, es otro artículo: elegí otra.

```markdown
---
title: <título>
description: <resumen de 140 a 155 caracteres: qué va a encontrar el lector, con las palabras que alguien buscaría en Google>
slug: <clave>
translationKey: <clave>
pubDate: '<fecha de hoy, AAAA-MM-DD>'
tags:
  - <de las que ya existen: grep -h -A4 "^tags:" src/content/articulos/*.md | sort | uniq -c>
cover:
  src: /images/blog/<clave>.jpg
  alt: <qué se ve en la foto>
idiomaOriginal: <es | en | pt | fr>
---
<texto en Markdown: ## para subtítulos, sin repetir el título arriba>
```
- Si el original **no** es español, este archivo es la traducción al español (seguí el paso 3 para traducir).
- **Foto:** copiala a `public/images/blog/<clave>.jpg` achicada: `sips -Z 1600 -s format jpeg <foto> --out public/images/blog/<clave>.jpg`.
  Si `sips` no existe (Windows), copiala tal cual. Sin foto, sacá el bloque `cover` (el sitio usa una imagen de la escuela).
- **Tema:** agregá la clave en `src/data/temas.ts` (`ARTICULOS`) con el tema que corresponda de `TEMAS`. Si dudás,
  preguntale al sifu entre las opciones.
- `slug` **no se cambia nunca** después de publicado: es la dirección del artículo.

## 3. Traducir a los otros idiomas
Leé antes `docs/traduccion/guia.md` (estilo por idioma) y `docs/traduccion/glosario.md` (términos que no se traducen).
Por cada idioma que no sea el original (pt, fr, en; y español si el original es otro):
`src/content/traducciones/articles/<idioma>/<slug traducido>.md`

```markdown
---
title: <título traducido>
description: <resumen traducido y adaptado: la palabra clave que se busca en ESE idioma>
slug: <título traducido en minúsculas, sin tildes, con guiones>
translationKey: <la misma clave del español>
pubDate: '<la misma fecha>'
tags:
  - <traducidas: mirá cómo están en otros artículos de ese idioma>
cover:
  src: <la misma ruta>
  alt: <traducido>
translation:
  status: review
  translatedBy: claude
---
<texto traducido>
```
- Traducción fiel y natural, sin agregar ni quitar ideas. Pinyin y caracteres chinos, igual que el original.
- Después de traducir los tres, **releé cada traducción contra el original** buscando sentido cambiado, frases
  que falten, términos fuera del glosario y nombres mal escritos. Corregí.

## 4. Mostrárselo
- `npm run build` tiene que terminar sin errores.
- Mostrale el sitio con `/ver-sitio`: el artículo en español (`/blog/<slug>`) y en otro idioma
  (`/en/blog/<slug>`), con captura.
- Decile en una lista corta el **título en los cuatro idiomas** y el resumen en español.
- Preguntá: «¿Lo publico?».

## 5. Publicar (solo con su «sí»)
- Su «sí» aprueba también las traducciones: cambiá `status: review` → `status: approved` y agregá
  `reviewedBy: sifu` en cada traducción.
- `npm run build` otra vez, sin errores.
- Guardá: `git add` de los archivos del artículo y `git commit -m "Artículo: <título>"`.
- Subí: `git push`. Cloudflare publica solo en uno o dos minutos. Decile la dirección:
  `https://www.taichisun.com/blog/<slug>` (o la de prueba que figure en `docs/estado.md`).

## Corregir o actualizar un artículo
- Buscalo en `src/content/articulos` (por título). Cambiá solo lo que pide.
- Si el cambio es de contenido (no una coma), actualizá las traducciones con el mismo criterio del paso 3
  y mostrale el cambio. Nunca cambies `slug` ni `translationKey`.
- **Despublicar:** `borrador: true` en el español (las traducciones dejan de publicarse solas).
