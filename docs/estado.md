# Estado del sitio (leer al empezar cada sesión)

Actualizado: 2026-12-04, por Carlos con Claude.

## Rama de trabajo
**`diseno/templo-noche`**: tiene todo lo nuevo (Novedades, eventos, Seminarios, artículos en cuatro idiomas,
sitio estático listo para Cloudflare). Si se decide volver al aspecto
original, Carlos cambia esta línea. Todo lo que pida el sifu se guarda en esta rama.

## Repositorios y ramas
- **Producción:** `taichisun.com` se publica desde el repositorio y el proyecto de Vercel de Alexander Silvera
  (`alexandersilvera/tai-chi-chuan-uruguay`). Nada de lo que se suba acá cambia el sitio publicado.
- **Este repositorio:** `suntaichiuy-gif/taichisun.com` (de la escuela, público) y `CMAD/tai-chi-sun-uruguay`
  (copia de trabajo, privado). Mismo contenido.
  - `main` / `cmad/main`: el aspecto original del sitio con correcciones.
  - `diseno/templo-noche`: el rediseño propuesto (portada nueva, menú en cuatro secciones, Novedades, Seminarios y
    estadías). Sin aprobar; no se mezcla con `main` hasta que se decida.

## Publicación
- **Cloudflare (preparado, sin cuenta todavía):** el sitio es estático y se publica solo con cada subida a la
  rama de trabajo, una vez conectado. Guía: `docs/migracion/publicar-en-cloudflare.md`. Dirección de prueba:
  (anotar cuando exista).
- **Artículos:** viven en este repositorio (`src/content/articulos` y sus traducciones). Se publican con
  `/articulo`. Comentarios, likes e inicio de sesión no están en esta versión (dependían de Firebase).

## Problemas abiertos
- **El blog está caído en producción** (error 500): el servidor de Vercel no logra conectarse a Firebase. Lo
  arregla Alexander con una clave nueva (`docs/migracion/etapa-0-rescate.md`).
- **Copia de Firebase pendiente:** comentarios, likes, borradores y usuarios solo están en Firebase, y solo
  Alexander tiene acceso. Mismo documento.

## En curso
- **Migración a Cloudflare** (`docs/migracion/plan-cloudflare.md`): cuentas nuevas a nombre del sifu, sitio
  estático con funciones de servidor, comentarios propios con moderación, lista de correo en Kit. Etapa actual: 0.
- **Claude del sifu** (`docs/claude/diseno.md`): cómo va a trabajar el sifu con Claude. En diseño.
- **Rediseño** (`docs/diseno/templo-noche.md`, `docs/diseno/estructura-del-sitio.md`): implementado en la rama
  `diseno/templo-noche`, pendiente de aprobación.

## Para decidir (personas)
- Aprobar o no el rediseño, y los textos nuevos que trae.
- Revisar la asignación de temas de los artículos (`src/data/temas.ts`).
- Datos para Seminarios y estadías.
- Portadas de artículos de mala calidad (algunas parecen hechas con IA vieja).
