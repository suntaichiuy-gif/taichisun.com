# Rediseño «Templo de noche» — análisis y decisiones

> Rama `diseno/templo-noche`. `cmad/main` conserva el aspecto original con las correcciones (datos de la escuela
> en un solo lugar, dirección escrita, banner sin recorte, títulos y listas arreglados). Esta rama es la
> propuesta de diseño; se integra a `main` solo cuando el responsable la apruebe.

## Objetivo
Que el sitio **atraiga alumnos** sin dejar de ser lo que es: una escuela tradicional con un linaje documentado.
Un visitante nuevo tiene que entender en segundos **qué es, dónde y cuándo** se practica, y tener a mano
**cómo empezar** (clases, WhatsApp). La tradición (Dingxing, la familia Sun, el linaje) es el argumento: se
muestra con fotos reales, no con decoración.

## Restricciones (de la revisión de las direcciones 0, A, B, C y D)
- **El contenido no cambia:** mismos textos, mismas secciones, mismo orden que el sitio original. Nada de
  llamadas a la acción, tiras de linaje ni tarjetas de niveles inventadas (lo que no funcionó de la dirección B).
- **Organización del original:** el menú conserva sus 10 secciones, en el mismo orden.
- **Fotos reales** del sitio, nunca rellenos grises.
- Datos de linaje, fechas y cargos: no se tocan (las dudas van a una persona).

## Base: B «Templo de noche» + sistema D
Se toma de B la **atmósfera**: noche cálida, foto a sangre, título grande en Spectral, acentos dorado y rojo
sello. Del sistema D (ya implementado) quedan los tokens, tipografías y componentes (`docs/sistema-de-diseno.md`).

## 1. Composición de la foto de fondo (el problema principal)
**Diagnóstico.** Los cuatro banners originales (`banner-web-*.png`, 1900×702) son collages diurnos con texto,
sellos y logos pegados a la imagen: «定兴县孙禄堂武学社乌拉圭分社», «SHIFU Jorge Quiñones», «Asociación de Boxeo
de Sun Lu Tang de Dingxing». Consecuencias:
- No se pueden recortar (se corta el texto) → o se ven enteros, chicos y con franjas (lo que hacía D, con una
  copia difuminada a los costados), o se recortan y se pierde el nombre del sifu.
- En el teléfono el texto queda ilegible (≈ 375 px de ancho para una imagen pensada en 1900).
- Son cielos y fachadas a pleno día: chocan con una paleta de noche.
- El texto es imagen: no lo leen los buscadores ni los lectores de pantalla.

**Decisión.**
- **Fotos limpias**, sin texto, de las que el sitio ya tiene (galería y `shifu_barcaza`), en `src/data/fotos.ts`
  con su **foco** (`object-position`) para escritorio y teléfono, de modo que ningún recorte corte una cabeza.
- **El mensaje de los banners pasa a texto real** sobre la foto (`ui/Portada.astro`): la filial de Dingxing en
  chino (rojo sello), el nombre de la escuela como `h1` (el que el original ya tenía oculto para buscadores), la
  bajada, «Shifu Jorge Quiñones».
- **Escritorio:** la foto ocupa los dos tercios derechos y se funde hacia la izquierda (máscara), donde va el
  texto. Como el sujeto de cada foto está centrado, queda siempre a la derecha y el texto nunca lo tapa
  (primera prueba a sangre completa: el título caía sobre las dos personas del portal — descartado).
- **Teléfono:** foto completa arriba, velo que oscurece hacia abajo, texto y botones al pie, a ancho completo.
- Las fotos se alternan cada 7 s con fundido (4 fotos; con «reducir movimiento» queda la primera).
- **Peso:** copias de 1920 y 960 px en `public/images/portada` (los originales pesan 3–4 MB y miden hasta 4792 px).
- **Páginas interiores:** en lugar del carrusel de banners (que empujaba el contenido ~440 px hacia abajo en
  todas las páginas), una **franja baja** (`ui/BandaFoto.astro`) con una foto por sección, fundida con el título.
- Se retiró el texto vertical 孙式太极拳 de B: sobre fotos con caligrafía real (carteles, tablillas) competía con ellas.

## 2. Atraer alumnos sin inventar contenido
En la portada, junto al título, solo **elementos que el sitio ya tiene**:
- «Ver nuestras clases» (botón existente) y WhatsApp (el mismo enlace del pie y de Contacto).
- Horario y dirección (de `src/data/escuela.ts`, los mismos del pie): martes y jueves 18:00 – 19:15,
  Francisco Araúcho 1186, Montevideo.
Después, el orden del original sin cambios: último artículo → filosofía → galería → videos → «¿Listo para comenzar?».

## 3. Linaje: corrección de cómo se muestra
**Antes:** carrusel automático infinito (las seis tarjetas duplicadas, desplazándose solas), títulos cortados
(«Importante MAESTRO, Shī tàigōng:…»), anillo azul al pasar el mouse (fuera de paleta), biografías en un
acordeón aparte sin relación visual con los retratos.

**Ahora** (`src/pages/linaje.astro`, mismos datos y textos):
- **Línea de transmisión**: las seis generaciones en orden, de izquierda a derecha, con número de generación;
  Sun Lutang en dorado, el sifu (la generación actual, Uruguay) en rojo sello.
- Retratos con su **fondo rojo** original (como los entregó la escuela), mismo alto, foco en el rostro.
- Nombre y **título completos**, sin cortar.
- Cada retrato **abre su biografía** (debajo, `<details>` nativos: accesibles y sin JavaScript para leer);
  la de Sun Lutang abierta por defecto; cada una con enlace a la ficha completa del maestro.
- Teléfono: la línea se recorre deslizando, en orden.

## 4. Pendiente / a decidir
**Devolución 2026-12-03 (Carlos):** la portada (hero) con la foto de la puerta del monasterio va bien. El resto de
la composición de la página de inicio no convence (último artículo → filosofía con logo → galería → video →
«¿Listo para comenzar?»); el orden de las secciones también queda abierto. Próximo paso: proponer variantes de
composición para debajo de la portada, con el mismo contenido.

**Dos audiencias (Carlos, 2026-12-03):** además de quien vive en Montevideo, la idea es atraer **estudiantes
internacionales** (que viajen, seminarios, otras actividades). El sitio ya está en pt/fr/en, pero hoy no tiene
ningún contenido para ellos: la oferta (seminarios, estadías, cómo coordinar) **la define el sifu**; en los
mockups va marcada «Contenido a definir con el sifu».

**Variantes en el lienzo** (misma portada, distinto «debajo»):
1. **Dos caminos:** justo bajo la portada, «En Montevideo» (clases, horario, WhatsApp) y «Desde otros países»
   (estudiar con la escuela). Después tres hechos que el sitio ya afirma (filial de Dingxing, linaje, formación en
   China), filosofía con foto, galería en mosaico, artículo y videos juntos, cierre con las dos llamadas.
2. **Tradición primero:** las seis generaciones del linaje bajo la portada; filosofía con foto, galería grande,
   «Estudiar con nosotros» (local / de afuera), artículo y videos, cierre.
3. **Orden original con ritmo:** mismas secciones y mismo orden; el artículo pasa a una línea, la filosofía va a
   sangre sobre una foto, galería en mosaico, un video destacado, franja para quien viene de afuera, cierre con horario.
Las variantes 1 y 2 cambian el orden del original: decidir si eso se permite.

**Decisiones 2026-12-03 (Carlos):**
- **El orden y la composición se pueden cambiar** (portada y demás páginas). Esto reemplaza, para la rama de diseño,
  la restricción «mismo orden que el original»; los textos siguen sin inventarse. El criterio es que se vea profesional.
- **Variante 4 (mezcla)**, en el lienzo:
  - dos caminos bien a mano bajo la portada;
  - linaje con título sobrio («Linaje de la familia Sun · Seis generaciones, de Dingxing a Montevideo»;
    no «De Sun Lutang a Montevideo»);
  - filosofía con la composición de la variante 3, sobre la foto del sifu compartiendo con la familia Sun;
  - imágenes y videos mezclados, con un clip corto en bucle (sin sonido) recortado de los videos propios;
  - blog con los tres últimos artículos.
- **Lo que el sifu va a ir subiendo** (artículos, fotos nuevas) tiene que lucirse igual que la portada: muestra la
  profundidad de la escuela. Pendiente de desarrollo: la galería está fija en el código (`HorizontalGalleryWrapper`);
  pasarla al panel para que las fotos nuevas aparezcan solas, y cuidar el listado y la página de cada artículo.
- **Idiomas:** el sitio **sigue traducido a pt, fr y en** (selector en el encabezado, como hoy). Lo que no se hace
  es dar a entender que las clases se dan en otros idiomas: el sifu habla solo español. En la tarjeta para
  extranjeros: «Las clases son en español».
- ¿Aprobar esta dirección para `main`? Si sí: revisar las páginas interiores una por una con la franja de foto.
- Elegir las fotos de cada franja con el sifu (hoy: asignación provisional en `src/data/fotos.ts`).
- Retratos: dos estilos conviven (medallón para los cuatro primeros, foto carnet para los dos últimos).
  Unificar requiere material nuevo de la escuela; no se retoca.
- Datos con dudas (no se tocan): fechas de Sun Lutang (1861–1932 vs. 1933), cargos en la biografía de Jorge.

### Implementado en la rama (2026-12-03) — portada «variante 4», ajustada
Página de inicio (`src/pages/index.astro`, componentes en `src/components/portada/`):
1. **Portada** (sin cambios de composición). Bajada: «Primera filial fuera de China de la Asociación de Artes
   Marciales de Sun Lutang de Dingxing»; es la frase de «Quiénes somos» y de sus traducciones aprobadas
   (`BAJADA_PORTADA` en `src/data/escuela.ts`; la usan también /pt, /fr, /en). Reemplaza «El arte marcial
   tradicional chino en Montevideo», demasiado local para el público internacional.
2. **Linaje** (`LinajeResumen`): el **cuadro oficial del linaje** de la escuela (`public/images/linaje.jpeg`) como
   pieza central y, al lado, las seis generaciones como texto con su nombre en chino (del cuadro),
   enlazadas a cada ficha, con su título **textual** de la página Linaje (sin resumir ni agregar frases).
   Título de la sección: «Linaje de la familia Sun».
   **No se presenta como «linaje de la asociación»** (Carlos, 2026-12-03): daría a entender que el sifu es un alumno
   de una asociación, cuando es discípulo por ceremonia Bàishī; y la asociación tampoco es de Wang Delong. La
   escuela es filial de la asociación (eso va en la bajada de la portada), el linaje es de maestro a discípulo.
   **Dingxing no es la cuna del estilo:** las fuentes chinas ubican el nacimiento de Sun Lutang en Dongrentuan,
   condado de Wangdu (antes Wan), y señalan Wangdu como zona central de transmisión del estilo (registro de
   patrimonio inmaterial); el estilo se formó en Beijing tras 1912. Ojo: «Dingxian» (定县) no es Dingxing (定兴).
   Los títulos (Zǔshī, Shīfù, Shīgōng…) van tal cual los tiene el sitio: ni se reescriben ni se les agregan frases.
   El texto de la página Linaje sobre Dingxing («centro de referencia… mayor concentración de practicantes») queda
   para que lo confirme una persona.
3. **Nuestra Filosofía** sobre la foto del sifu compartiendo con la familia Sun (`FilosofiaFoto`), fundida como la portada.
4. **Imágenes y videos** juntos (`ImagenesVideos`): mosaico con fotos de la galería y videos que abren en el modal.
   La pieza grande admite un clip en bucle (`CLIP_PORTADA` en `src/data/videos.ts`; hoy, una foto).
5. **Escritos de la escuela** (`UltimosArticulos`): los tres últimos artículos, solos desde Firestore.
6. **Cierre** del original («¿Listo para Comenzar?») y una línea para quien viene de otro país.

Descartado tras verlo: las tarjetas «En Montevideo / Desde otros países» (repetían los botones de la portada).

**Retratos del linaje (página Linaje):** los medallones recortados del mismo cuadro (`public/images/linaje/`,
`ui/RetratoLinaje`): mismo tamaño de cabeza, ninguno cortado. **No se tocan los formatos**: el medallón en
blanco y negro con greca es el del retrato conmemorativo (maestros fallecidos); el cuadro distingue anillo dorado
(familia Sun) y plateado (Wang Delong y el sifu). Pasar a todos a blanco y negro o a un mismo formato cambiaría lo
que significan.

**Datos:** galería y videos pasaron a `src/data/galeria.ts` y `src/data/videos.ts` (los usan la portada y los
componentes viejos). Pendiente de desarrollo: que la galería se cargue desde el panel, para que las fotos nuevas
del sifu aparezcan solas.

**Traducciones:** las secciones nuevas de la portada existen solo en español; /pt, /fr y /en mantienen su portada
anterior con la bajada nueva. Traducir los textos nuevos en el monorepo antes de integrar.

**Local:** las portadas viejas de los artículos se restauran solo para los emuladores (`public/images/blog/`,
ignorado por git; ver `.gitignore`).

## 5. Qué dicen las fotos (revisión de inscripciones, 2026-12-03)
Lectura hecha por un agente: **confirmarla con alguien que lea chino** antes de publicar.

| Foto (uso) | Inscripción | Lectura | ¿Encaja? |
|---|---|---|---|
| `sifu_monasterio_1` (portada, la de la puerta) | Tablilla 孫公園 · coplas 德清如天比儒也亞聖孟軻 / 藝高蓋世若佛也六祖慧能 | «Jardín (memorial) del señor Sun»; las coplas elogian a Sun Lutang: virtud como Mencio, el Segundo Sabio confuciano; arte como Huineng, el Sexto Patriarca budista | Sí, es un lugar dedicado a Sun Lutang. **Pero el texto alternativo y el título de galería dicen «Viaje de Formación al Monasterio»: no parece un monasterio.** A confirmar por una persona antes de cambiarlo |
| `sifu_con_maestro_1` (portada) | Tablilla 定興縣孫祿堂… · emblema 定兴县孙禄堂武学社 | Asociación de Sun Lutang de Dingxing | Sí |
| `sifu_con_familia_sun` (fondo de Filosofía, var. 4) | La misma tablilla 定興縣… y el emblema | Sede de la asociación de Dingxing | Sí |
| `familia_sun_templo_1` (portada) | Placa del edificio, ilegible en la resolución disponible | Torre de un templo (por los faroles, budista) | Probablemente; sin poder leer la placa |
| `shifu_barcaza` (portada) | Faroles con 太行水鎮 (parece) | Nombre de un pueblo turístico («Taihang Water Town») | Neutra: lugar turístico, no de la escuela. Mejor como foto secundaria que como principal |

## 6. Variante 5: portada para captar estudiantes (2026-12-04)

La variante 4 era la preferida; la 5 la reordena para quien llega por primera vez. Orden: portada → **Novedades**
(último artículo, automático, y una novedad puntual elegida, p. ej. saludos de año nuevo, con su video) →
**Características** (frase principal y tres rasgos, textuales de esa página) → **Nuestras Clases / ¿Venís de otro
país?** (dos columnas, sin tarjetas) → linaje → **video destacado** → filosofía → **Para empezar a leer** (artículos
elegidos en tres grupos: El estilo, La práctica, Filosofía) → cierre «Te esperamos en clase» (días, hora, dirección,
clases y WhatsApp).

- Lo elegido a mano (lecturas, novedad puntual, video) está en `src/data/portada.ts`.
- No se aclara en la web que las clases son en español (decisión 2026-12-04).
- El enlace del blog es fijo («Ver el blog →»), no «Los N artículos».
- **Texto nuevo, a confirmar con el sifu:** «Escribile al sifu para coordinar fechas.», «Seminarios y estadías de
  práctica con la escuela.», «Te esperamos en clase», y los nombres de sección y de grupos (Novedades, Para empezar
  a leer, El estilo, La práctica, Filosofía).
- Pendiente: estas secciones existen solo en español (en /pt, /fr y /en la portada sigue la versión anterior).

## Verificación
`npm run build` sin errores; portada en español y portugués, Clases y Linaje revisadas a 1440 px y 375 px sin
desborde horizontal.
