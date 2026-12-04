---
name: corregir
description: Corrige un texto de una página del sitio (un dato, una palabra, un nombre, una frase) y busca el mismo error en todo el sitio. Usar cuando el sifu dice que algo está mal escrito o es incorrecto. Uso - /corregir [qué dice y qué debería decir]
---
# /corregir

1. **Ubicá el texto.** Buscalo en el español: `grep -rn "<frase>" src/pages src/components src/data`. Si no
   aparece, probá con menos palabras. Los artículos del blog todavía no están en este repositorio: si el error
   está en un artículo, anotalo en `docs/para-carlos.md` (título del artículo, texto actual, texto correcto) y
   decíselo al sifu.
2. **Mostrale** la frase actual completa y cómo quedaría. Cambiá solo lo que él pidió.
3. **El mismo error en otros lados:** buscá la forma incorrecta en todo `src` (también en
   `src/content/traducciones` si es un nombre propio, una fecha o un dato). Si aparece en otras páginas,
   mostrale la lista y corregí todas con su OK.
   - En las traducciones (pt, fr, en) solo se corrigen **nombres, fechas y números**. Si el error es de sentido,
     anotalo en `docs/para-carlos.md`: la traducción se rehace.
4. Si la corrección toca **linaje, fechas, cargos o títulos**, repetile el dato nuevo y pedile que lo confirme
   explícitamente antes de guardarlo.
5. `npm run build` sin errores; mostrale la página con `/ver-sitio`.
6. Con su «sí»: guardá (`Corrección: <página> - <qué>`) y subí.
