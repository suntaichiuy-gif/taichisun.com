---
name: evento
description: Agrega a Novedades un seminario, visita, saludo o aniversario de la escuela (y, si es un seminario a futuro, a la página Seminarios y estadías). Usar cuando el sifu cuenta algo que pasó o va a pasar. Uso - /evento [lo que el sifu cuente]
---
# /evento

Los eventos viven en `src/data/novedades.ts`, en la lista `EVENTOS`. Si ese archivo o la lista no existen, esta
rama no tiene Novedades: decíselo al sifu y anotalo en `docs/para-carlos.md`.

1. **Juntá los datos** de lo que contó. Preguntá solo lo que falte, de a una cosa:
   - `fecha` (AAAA-MM-DD; si es de varios días, la del primero) — obligatoria;
   - `titulo` — obligatorio, corto, con sus palabras;
   - `tipo`: `seminario`, `visita`, `saludo` o `aniversario` (deducilo; si dudás, preguntá);
   - `lugar`, `resumen` (una o dos frases suyas), `href` (un enlace, p. ej. al artículo o video) — opcionales.
   No inventes ninguno. Si no da un resumen, va sin resumen.
2. **Foto (opcional):** si manda una, copiala a `public/images/eventos/AAAA-MM-DD-<palabra>.jpg` (ancho máximo
   1600 px; si es más grande, reducila con `sips -Z 1600` en Mac) y poné `imagen: "/images/eventos/…"`.
3. **Agregalo** al principio de `EVENTOS`, respetando el formato de los demás:
   `{ fecha: "2027-03-15", titulo: "…", tipo: "seminario", lugar: "…" },`
4. `npm run build` sin errores. Mostrale cómo queda con `/ver-sitio` en `/novedades` (y en `/seminarios` si es un
   seminario a futuro; ahí aparece en «Próximas fechas»).
5. Con su «sí»: guardá con un mensaje como `Novedades: <titulo> (<fecha>)` y subí (`git push`).
