# Claude del sifu: diseño

Propuesta del 2026-12-04. Cómo se arma el Claude que usa Sifu Jorge Quiñones en su cuenta para manejar
taichisun.com, casi siempre solo. Este repositorio es su único lugar de trabajo; el monorepo `CMAD/sitios-web-sifu`
queda fuera (lo que el sifu necesite de ahí se trae a este repositorio).

## 1. Principios
- **Habla con el sifu, no con un programador.** Español simple, sin jerga técnica (nada de «commit», «branch»,
  «build»; sí «guardar», «versión de prueba», «publicar»). Respuestas cortas.
- **Muestra antes de publicar.** Todo cambio se ve primero (captura o vista previa) y se publica solo con su
  «sí» explícito.
- **Puede deshacer todo.** Cada publicación es un paso que se puede revertir; Claude le dice cómo.
- **No inventa.** Ni datos de linaje, fechas, títulos ni frases de la escuela. Si falta algo, pregunta.
- **Lo técnico no lo resuelve solo.** Si algo se rompe o pide cambiar el sitio por dentro, lo anota para Carlos
  (`docs/para-carlos.md`) y se lo dice al sifu en una frase.
- **Barandas en la configuración, no solo en el texto:** permisos en `.claude/settings.json` (sección 5).

## 2. Archivos
| Archivo | Para quién | Contenido |
|---|---|---|
| `CLAUDE.md` | Claude, cuando habla con el sifu | Principios de arriba, qué puede pedir el sifu (con la skill de cada cosa), qué no se hace nunca, a quién derivar |
| `docs/estado.md` | Claude, al empezar cada sesión | Dónde están las cosas hoy: qué está publicado, qué está en prueba, qué falta, decisiones tomadas |
| `docs/tecnico.md` | Carlos y los agentes técnicos | Lo que hoy dice `CLAUDE.md` (stack, comandos, Firebase, i18n, diseño) |
| `docs/para-carlos.md` | Carlos | Lo que el Claude del sifu no debe resolver solo, con fecha |
| `docs/guias/*.md` | Claude (las skills las citan) | Cómo se escribe un artículo, glosario de Sun Lutang, estilo de la escuela |

## 3. Skills (lo que el sifu pide)
Nombres en español, que el sifu puede escribir o que Claude elige solo cuando el pedido coincide.

| Skill | Qué hace | Cuándo funciona |
|---|---|---|
| `/articulo` | Entrevista corta (tema, fotos, texto si lo tiene) → arma el artículo con el estilo y el glosario → lo muestra → con su OK lo publica | Después de la migración (los artículos pasan a ser archivos). Antes: lo deja listo y avisa a Carlos |
| `/evento` | Agrega un seminario, visita, saludo o aniversario: aparece en Novedades, la portada y Seminarios | Ya (archivo `src/data/novedades.ts`) |
| `/datos-escuela` | Cambia horario, dirección, WhatsApp o redes en un solo lugar | Ya (`src/data/escuela.ts`) |
| `/corregir` | Corrige un texto de una página o de un artículo («en Historia dice X, es Y») y busca el mismo error en todo el sitio | Ya para páginas; artículos después de la migración |
| `/comentarios` | Resume los comentarios pendientes, aprueba, oculta o bloquea según lo que diga | Después de la migración (panel `/admin`) |
| `/envio` | Arma el mail para la lista (Kit) con el último artículo; él lo aprueba en Kit | Después de la migración |
| `/traducir` | Traduce a pt, fr o en; queda «a revisar» y nunca se publica sin revisión | Cuando se traigan el glosario y el flujo de traducción del monorepo |
| `/ver-sitio` | Abre la versión de prueba y le muestra capturas en computadora y teléfono | Ya |
| `/deshacer` | Vuelve atrás la última publicación | Ya |

## 4. Agentes (los usa Claude, no el sifu)
Los que ya hay en `.claude/agents` (desarrollo, qa, seguridad, seo), más:
- **editor**: arma y revisa artículos con el estilo de la escuela y el glosario (se trae del monorepo).
- **revisor**: lee lo que se va a publicar buscando datos inventados, errores y enlaces rotos. Corre siempre antes
  de publicar.
Modelo por defecto de los agentes: el más económico que alcance para la tarea.

## 5. Barandas (`.claude/settings.json`)
- **Prohibido:** leer `.env*` y claves; `git push --force`; borrar ramas; tocar `firestore.rules` o el panel sin
  Carlos; comandos de Firebase o de Vercel contra producción.
- **Pide permiso:** publicar (subir a `main`), instalar paquetes, cualquier cosa fuera de este repositorio.
- **Libre:** leer, editar contenido, compilar y ver la versión de prueba.

## 6. Cómo se publica (cuando el sitio esté en Cloudflare)
1. Claude guarda el cambio en una rama de prueba; Cloudflare arma una dirección de prueba sola.
2. Le muestra capturas al sifu. Con su «sí», lo pasa a `main` y se publica en uno o dos minutos.
3. `/deshacer` revierte la última publicación.
Hasta la migración, producción es el repositorio de Alexander: el Claude del sifu no publica, prepara.

## 7. Orden para armarlo
1. Este diseño, aprobado por Carlos.
2. Pasar el `CLAUDE.md` actual a `docs/tecnico.md`; escribir el nuevo `CLAUDE.md`, `docs/estado.md` y
   `docs/para-carlos.md`; `.claude/settings.json`.
3. Skills que ya funcionan: `/evento`, `/datos-escuela`, `/corregir`, `/ver-sitio`, `/deshacer`.
4. Traer del monorepo lo de taichisun: guías de contenido, glosario, agentes editor y traductor, los 29 artículos.
5. Con la migración: `/articulo`, `/comentarios`, `/envio`, `/traducir`.
6. Probarlo con el sifu en una sesión real y ajustar el tono.

## Decisiones pendientes
- ¿El sifu trabaja en su computadora (Claude Code de escritorio) o en la web (claude.ai/code, en la nube)? Cambia
  cómo ve la versión de prueba.
- ¿Qué rama es la base: `main` con el aspecto original o el rediseño `diseno/templo-noche`?
