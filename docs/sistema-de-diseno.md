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

Los colores van en «R G B» para que funcione la opacidad (`bg-superficie/50`). Mapeo en `tailwind.config.mjs`.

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

## Datos de la escuela — `src/data/escuela.ts`
WhatsApp, horario, dirección, mapa y redes en un solo lugar: los usan el pie, Contacto (`ui/DatosContacto`), Clases
y las traducciones. La dirección siempre va escrita junto al mapa, con «Cómo llegar».

## Rediseño
Las propuestas de diseño nuevo viven en la rama `diseno/templo-noche` (análisis en `docs/diseno/`). `cmad/main`
conserva el aspecto original con las correcciones.

