---
name: ver-sitio
description: Abre la versión de prueba del sitio en esta computadora y le muestra al sifu cómo queda una página, en computadora y en teléfono. Usar antes de subir cualquier cambio o cuando el sifu quiere ver algo. Uso - /ver-sitio [página]
---
# /ver-sitio

1. Si no está corriendo, arrancá la versión de prueba con `npm run dev` (en segundo plano, o con la vista previa
   del navegador si está disponible). Queda en `http://localhost:4321`.
   - La primera vez puede hacer falta `npm install` (pedile permiso: tarda unos minutos).
2. Abrí la página pedida. Las direcciones son las del sitio: `/`, `/clases`, `/novedades`, `/seminarios`,
   `/sun-taiji-quan`, `/linaje`, `/contacto`…; las traducciones empiezan con `/pt`, `/fr`, `/en`.
3. Mostrale una captura en ancho de computadora y otra en ancho de teléfono (375 px). Si no hay navegador
   disponible, describile en dos o tres líneas lo que cambió y dónde aparece.
4. Avisale lo que es normal en la versión de prueba: **el blog puede aparecer vacío** (los artículos están en un
   servidor al que esta computadora no se conecta). No es un error de su cambio.
