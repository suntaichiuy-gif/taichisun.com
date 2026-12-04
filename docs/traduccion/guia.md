> **Copia de la guía del monorepo de traducción** (`CMAD/sitios-web-sifu`, `docs/guias/traduccion.md`). En este
> repositorio los pasos con `pnpm` no existen: los artículos se escriben y traducen con la skill `/articulo`. Valen
> los idiomas, el estilo por mercado, las reglas y el glosario (`glosario.md`, al lado).

# Guía de traducción

## Idiomas y mercados
| Código | hreflang | Mercado principal | Notas |
|---|---|---|---|
| `es` | es-UY | Uruguay / Río de la Plata | Fuente. Voseo rioplatense moderado. |
| `pt` | pt-BR | Brasil (y Portugal) | Portugués de Brasil. "você". |
| `fr` | fr | Francia, Bélgica, Suiza, Quebec | "vous". Espacio fino antes de `: ; ? !`. |
| `en` | en | Internacional | Inglés neutro (US spelling). |

## Flujo por contenido
1. `pnpm i18n:status --missing pt` → lista lo que falta o está desactualizado.
2. `pnpm i18n:scaffold <sitio> <coleccion> <translationKey> <locale> <slug-traducido>`
   crea el archivo con frontmatter y `sourceHash`, y el cuerpo en español para reemplazar.
3. Traducir **title, description, tags, alt de imágenes, lead, role** y el cuerpo.
   No traducir: `translationKey`, `pubDate`, rutas de imágenes, `author`.
4. `slug`: traducido, minúsculas, sin tildes, con guiones (`conhecendo-sun-lutang`).
5. Enlaces internos: dejar la ruta en español; al terminar, `pnpm i18n:links` los pasa a la
   versión traducida si existe (si no, siguen apuntando al español).
6. Estado: el traductor deja `translation.status: machine`. El revisor pasa a `review` → `approved`.
   **Solo `approved` se publica.**
7. Si el original cambia, `i18n:status` lo marca `!`: actualizar el texto y el `sourceHash`
   (`pnpm i18n:scaffold` imprime el hash; o copiarlo de `pnpm i18n:status --json`).
   **Artículos de taichisun:** el español se edita en el panel del sitio; antes de traducir, `pnpm sync:taichisun`
   trae los cambios (ver `docs/arquitectura.md`, «Artículos de taichisun»). Sus traducciones quedan acá: no se
   exportan al código del sitio (decisión 2026-11-30; destino previsto, Firestore).

## Reglas
- Respetar el **glosario** (`glosario.md`): los términos técnicos chinos no se traducen, se
  transliteran igual que en español y se explica su sentido la primera vez.
- Adaptar, no calcar: la description debe incluir la palabra clave que se busca en ese idioma
  (ver columna "SEO" del glosario).
- Nombres de instituciones: mantener el nombre oficial (ej. *International Lun Gai Foshan Wing Chun Association*),
  y entre paréntesis la traducción si ayuda.
- No inventar datos (fechas, títulos, cargos). Ante dudas, **marcar, nunca adivinar**: agregar una marca en el
  frontmatter (`flags`, ver `revision-sifu.md`). Duda de la traducción → `tipo: traduccion` en el archivo
  traducido (bloquea la aprobación). Dato dudoso del original → avisar al orquestador para que se marque `tipo: origen`
  en el español.
- Textos de interfaz: `packages/i18n/src/locales/<locale>.json` y `ui` en `site.config.ts`.
