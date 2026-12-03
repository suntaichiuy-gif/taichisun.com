# Sistema de diseño

Todas las páginas públicas (español y traducciones) se arman con las mismas piezas. **Una página no define
colores, tamaños de letra ni anchos propios**: si algo tiene que verse distinto, se cambia el token o el
componente, y cambia en todo el sitio.

## Tokens — `src/styles/global.css` (`:root`)
| Token | Clase Tailwind | Uso |
|---|---|---|
| `--c-fondo` | `bg-fondo` | fondo general |
| `--c-superficie` | `bg-superficie` | encabezado, pie, tarjetas de artículo |
| `--c-superficie-alta` | `bg-superficie-alta` | tarjetas destacadas, bloque de portada |
| `--c-borde` | `border-borde` | separadores |
| `--c-texto` | `text-texto` | cuerpo |
| `--c-texto-suave` | `text-texto-suave` | fechas, notas, etiquetas |
| `--c-titulo` | `text-titulo` | títulos de sección |
| `--c-titulo-pagina` | `text-titulo-pagina` | título principal de página |
| `--c-acento` / `--c-acento-hover` | `bg-acento` | botones, estados activos |
| `--c-acento-claro` | `text-acento-claro` | enlaces y acentos sobre fondo oscuro |
| `--radio` | `rounded-tarjeta` | esquinas |
| `--ancho-texto` / `--ancho-amplio` | `max-w-texto` / `max-w-amplio` | columna de lectura / bloques anchos |
| `--fuente-texto` | `font-sans` (por defecto) | IBM Plex Sans: cuerpo, menú, botones |
| `--fuente-titulo` | `font-titulo` (h1–h6 ya la usan) | Spectral: títulos y nombre del sitio |

Los colores van en «R G B» para que funcione la opacidad (`bg-superficie/50`). Mapeo en `tailwind.config.mjs`.

**Paleta (2026-11, dirección D «noche»).** Fondo oscuro cálido, texto color papel, dorado tenue para
enlaces, rótulos y el botón principal (con texto oscuro encima: `text-sobre-acento`), líneas finas
(`borde`, `borde-fuerte`) en lugar de cajas y sombras, esquinas casi rectas (`--radio`). El pie usa
`fondo-hondo`, `borde-suave` y `texto-tenue`. `sello` (rojo) queda reservado para caracteres chinos
decorativos. Tipografías: Spectral (títulos, en peso ligero o normal) e IBM Plex Sans (texto), las del lector
de la traducción, cargadas desde Google Fonts en `Layout.astro` y `DashboardLayout.astro`. Mockups en el lienzo
de diseño, fila D.

**Datos de la escuela** (horario, dirección, mapa, WhatsApp, redes): solo en `src/data/escuela.ts`. Los usan
el pie (`Footer.astro`), Contacto (`ui/DatosContacto.astro`, también en las traducciones) y Clases.

**Banner** (`Banner.astro`): las imágenes traen texto incrustado, así que nunca se recortan; se ven enteras
(proporción 1900:702) con un ancho máximo de 1200 px, unos 440 px de alto; a los costados, la primera foto
difuminada. El encabezado no lleva `backdrop-filter`: crearía un bloque contenedor para el menú móvil
(`position: fixed`) y aparecería desplazamiento horizontal.

## Tipografía del contenido — `.prose` (global.css)
Títulos, párrafos, listas, citas, enlaces e imágenes dentro de `.prose` toman el estilo del sitio y **ganan a las
clases sueltas** (`text-gray-500`, `mb-4`…) que pudiera traer el HTML. El Markdown de los artículos y de las
traducciones sale con este estilo sin tocar nada.

## Componentes — `src/components/ui/`
| Componente | Para qué |
|---|---|
| `Pagina` | **plantilla** de página institucional: encabezado + [imagen] + [destacado] + texto + [amplio] + [acciones] |
| `PerfilMaestro` | **plantilla** de biografía: volver al linaje, retrato, nombre, rol, texto |
| `Articulo` | **plantilla** de artículo del blog (slots: `meta` likes, `nota` aviso, `final` comentarios) |
| `Encabezado` | título y bajada de página |
| `Contenido` | columna de lectura (`ancho="texto"`) o ancha (`"amplio"`), con `.prose` |
| `Figura` | imagen destacada a ancho amplio |
| `Tarjeta` | bloque destacado con título (beneficios) |
| `TarjetaArticulo` | tarjeta de listados del blog |
| `UltimoArticulo` | franja «último artículo» de la portada |
| `BloqueLogo` | logo + texto de la portada |
| `TituloSeccion` | título de bloque (galería, videos, maestros) |
| `Boton` / `Botones` | botón-enlace (`primario` / `secundario`) y fila de botones |

## Página nueva
```astro
---
import Pagina from "@/components/ui/Pagina.astro";
---
<Pagina title="Título" lead="Bajada" seoTitle="Título para buscadores" description="…">
  <p>Texto…</p>
  <h2>Sección</h2>
  <p>…</p>
</Pagina>
```
Sin clases en `<p>`, `<h2>`, `<ul>`: el estilo lo pone la plantilla. Las traducciones (`src/pages/[lang]`) usan
las mismas plantillas con el Markdown exportado del monorepo.

## Pendiente
- `src/pages/linaje.astro` usa los tokens pero conserva su estructura propia (árbol y fichas); pasarla a
  componentes cuando se defina el rediseño.
- El panel (`/dashboard`) es aparte: tema claro, sin estos tokens.

## Fotos de fondo — `src/data/fotos.ts` (rama `diseno/templo-noche`)
| Pieza | Uso |
|---|---|
| `ui/Portada` | portada: fotos limpias alternadas, a la derecha en escritorio, con el mensaje de los banners como texto real |
| `ui/BandaFoto` | franja baja de cada página interior (reemplaza el carrusel de banners) |
| `FOTOS` / `fotoDePagina()` | cada foto con su foco (`object-position`) para escritorio y teléfono; copias livianas en `public/images/portada` |

Nunca usar como fondo una imagen con texto incrustado (los `banner-web-*.png`): no admite recorte. Análisis
completo: `docs/diseno/templo-noche.md`.

