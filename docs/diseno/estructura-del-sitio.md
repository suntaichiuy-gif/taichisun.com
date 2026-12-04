# Estructura del sitio: modelo sistemático

Propuesta del 2026-12-04 (rama `diseno/templo-noche`), aplicada en el código de esa rama (con la decisión de la sección 8): temas
(`src/data/temas.ts`), menú agrupado (`NAV` en `src/i18n`), Novedades con filtros y temas, Seminarios y estadías,
«Más sobre <tema>» al pie de artículos y páginas del estilo (`MasSobreTema`, `EnEstaSeccion`, que pone `Pagina` sola). Objetivo: que todo lo que la escuela
publique, hoy y en adelante, caiga solo en su lugar (menú, portada, cronología, temas) sin rearmar páginas a mano.
Base: relevamiento de sitios de escuelas tradicionales y guías de UX (sección 6).

## 1. Lo que hay hoy

- **Menú:** 10 entradas al mismo nivel: Blog, Quiénes somos, Historia, Características, Principios, Filosofía,
  Beneficios, Clases, Linaje, Contacto.
  - Cinco hablan del estilo (Historia, Características, Principios, Filosofía, Beneficios) y están mezcladas con las
    de la escuela.
  - Clases, la acción principal, está octava.
  - En el teléfono son 10 renglones.
- **Páginas:** 9 institucionales (de 80 a 3.100 palabras; Linaje es la más larga), 6 biografías de maestros, 29
  artículos, 4 videos y la galería.
- **Artículos:** sus etiquetas no ordenan nada. 29 tienen «Taiji Quan», 15 «Filosofía», 2 «Biografías» y 1
  «Noticias y Eventos».
- **No hay lugar para:** eventos (seminarios, visitas, saludos), una página para quien viene de otro país, ni
  preguntas frecuentes.

## 2. Tipos de contenido

Cada cosa que se publica es de un tipo, y cada tipo tiene campos fijos. Dos campos ordenan todo el sitio:
- **`fecha`:** decide dónde aparece en la cronología.
- **`tema`:** decide en qué sección entra y con qué se relaciona.

| Tipo | Campos | Dónde vive | Dónde aparece solo |
|---|---|---|---|
| **Página del estilo** | título, bajada, texto, orden | `src/pages` (+ traducciones) | Sección «El Sun Taiji Quan» (índice y submenú) |
| **Maestro** | nombre, hanzi, generación, título, retrato, biografía | `src/pages/maestros` + `src/data/linaje.ts` | Linaje, portada (bloque linaje) |
| **Artículo** | título, fecha, portada, resumen, **tema**, destacado (sí/no), texto | blog (Firestore hoy; markdown con el plan de Cloudflare) | Novedades, su tema, «Para empezar a leer» si es destacado, «Más sobre este tema» al pie de otros artículos |
| **Video** | id de YouTube, título, fecha, **tema** | `src/data/videos.ts` | Novedades, su tema, video destacado de la portada |
| **Evento** | fecha, título, tipo (seminario, visita, saludo, aniversario), lugar, enlace | `src/data/novedades.ts` (luego `/admin`) | Novedades, franja de la portada; si es a futuro, «Próximas fechas» en Clases |
| **Datos de la escuela** | horario, dirección, WhatsApp, redes | `src/data/escuela.ts` | Portada, Clases, Contacto, pie |

## 3. Temas (taxonomía única para artículos y videos)

Cuatro temas, más uno para avisos. Reemplazan a las etiquetas como orden principal; las etiquetas pueden seguir
como detalle.

| Tema | Qué entra | Artículos actuales (propuesta, a revisar por una persona) |
|---|---|---|
| **Técnica y forma** | la forma, principios, aplicaciones, armas, tui shou | Forma tradicional · Principios · Entrenamiento esencial · Kāi Shǒu y Hé Shǒu · Aplicaciones marciales · San Ti Shi · Los 8 trigramas · La espada · Reflexiones sobre el Tui Shou (9) |
| **Práctica** | Wuji, postura, cómo se practica, etiqueta y uniforme | Introducción a Wuji · Guía de ejecución: Wuji · Experiencias en Wuji · El saludo · El uniforme (5) |
| **Filosofía y cultura** | taoísmo, yin yang, cultura china | Cinco enseñanzas del taoísmo · Dào · Escuelas del taoísmo · Yīn Yáng · Los 24 períodos solares · Quinto día del Año Nuevo (6) |
| **Historia y linaje** | Sun Lutang, las familias, el linaje, la escuela | Conociendo a Sun Lutang · Las cinco familias · La familia marcial · La importancia del linaje · Zhang Sanfeng · Shifu Jorge Quiñones · Sun Tai Ji Quan: historia… · Dingxing Sun Lutang Wuxue She (8) |
| **Noticias** | avisos de la escuela y de Dingxing | Saludos de Año Nuevo de la Sede de Dingxing (1) |

## 4. Menú (5 secciones y Contacto)

| Sección | Contiene | Página índice |
|---|---|---|
| **El Sun Taiji Quan** | Qué es el Sun Taiji Quan · Filosofía | `/sun-taiji-quan`: Características, Historia, Principios y Beneficios en una sola página (ver sección 8) |
| **La escuela** | Quiénes somos · Linaje (y las 6 biografías) | `/quienes-somos` |
| **Clases** | Clases en Montevideo · Seminarios y estadías (quien viene de otro país) | `/clases` |
| **Novedades** | Cronología (todo) · Blog (filtro artículos) · Videos (filtro) · por tema | `/novedades`; `/blog` sigue igual (no se rompen URLs) |
| **Contacto** | botón destacado, a la derecha | `/contacto` |

- **Escritorio:** las 4 secciones con un desplegable corto, más el botón Contacto e idiomas por nombre (ES · PT ·
  FR · EN, como hoy).
- **Teléfono:** las 4 secciones como acordeón dentro del menú. Abajo de todo, Contacto y WhatsApp siempre visibles.
- **Las URLs no cambian:** solo cambia cómo se agrupan en el menú. `routes.json` y las traducciones siguen igual;
  `NAV` pasa a tener grupos.
- **Página nueva: Seminarios y estadías.** Empieza con lo único que se sabe («Seminarios y estadías de práctica con
  la escuela.»), el WhatsApp y los eventos a futuro de tipo seminario. El sifu completa fechas, duración, alojamiento
  y costos cuando los tenga. No se inventa nada.

## 5. Cómo se arma cada página desde el modelo

- **Portada** (variante 5, ya en el código):
  1. hero con la identidad;
  2. Novedades: lo fijado y lo último de la cronología;
  3. Características;
  4. Nuestras Clases / ¿Venís de otro país?;
  5. Linaje;
  6. video destacado;
  7. Filosofía;
  8. Para empezar a leer: los artículos marcados como destacados, agrupados por tema;
  9. cierre.

  Lo único elegido a mano sigue en `src/data/portada.ts`. Con el campo `tema`, «Para empezar a leer» deja de
  tener grupos escritos a mano: sale de los destacados.
- **Artículo:** al pie, «Más sobre <tema>» con tres del mismo tema, y el enlace al tema.
- **Novedades:** cronología con filtros (Todo · Artículos · Videos · Eventos) y por tema; paginada.
- **Tema** (`/novedades/tema/<tema>`): todo lo de ese tema, artículos y videos, del más nuevo al más viejo.
- **Clases:** el texto actual, el horario desde `escuela.ts` y «Próximas fechas» (eventos a futuro).
- **El Sun Taiji Quan:** cada página termina con enlaces a las otras de la sección y a los artículos de su tema
  (Historia → Historia y linaje; Principios → Técnica y forma; Filosofía → Filosofía y cultura).

## 6. De dónde sale (relevamiento, 2026-12-04)

- **Sitios mirados:**
  - **chenbing.org:** About con subpáginas de linaje y maestros; Register junta clases y seminarios.
  - **Aikikai** (aikikai.or.jp/eng): separa el arte, la organización y el entrenamiento; seminarios internacionales
    propios.
  - **Yoshinkan** (yoshinkan.net): «Joining», con visitar o probar y una sección para estudiantes internacionales.
  - **wudangkungfu.com:** estadías como sección propia, con alojamiento y costos.
  - **suntaichi.com:** linaje como secuencia de biografías.
  - **yangfamilytaichi.com:** ejemplo de menú sobrecargado.
- **Patrón común:** cuatro bloques (el arte, la escuela y el linaje, entrenar, recursos y novedades) en vez de diez
  entradas sueltas.
- **Guías de UX:**
  - NN/g, menús agrupados con etiquetas cortas: https://www.nngroup.com/articles/mega-menus-work-well/
  - NN/g, en el teléfono pocas categorías y enlaces cruzados dentro de las páginas:
    https://www.nngroup.com/articles/mobile-navigation-patterns/
  - NN/g, portada que dice quién es la escuela y muestra contenido real:
    https://www.nngroup.com/articles/homepage-design-principles/
  - Idiomas por su nombre, sin banderas: https://www.smashingmagazine.com/2022/05/designing-better-language-selector

## 8. Decisión del 2026-12-04: manda la captación de alumnos

Leída la investigación (`investigacion-estructura-y-referencia.md`), Carlos decidió:
- **La estructura se ordena para conseguir alumnos.** Lo que busca quien quiere empezar (horario, lugar, WhatsApp,
  cómo es empezar) tiene que estar a mano en todas partes.
- **Ser fuente de referencia es la forma de traer visitas, no una sección.** No hay «Biblioteca» en el menú: son los
  artículos y las páginas del estilo, bien escritos, enlazados entre sí y con un camino hacia las clases.

Aplicado en esta rama:
- **Una sola página del estilo:** `/sun-taiji-quan` reúne Características, Historia, Principios y Beneficios (eran
  cuatro páginas de 120 a 305 palabras que se repetían), con «En esta página» arriba. Mismo texto, sin agregados.
  Las URLs viejas redirigen con 301 a su sección, en los cuatro idiomas (`redirects` en `astro.config.mjs`).
  Al pie: los últimos artículos de Técnica y forma, Práctica e Historia y linaje.
- **Clases:** horario, dirección y WhatsApp arriba de todo, antes del texto (`DatosClase`), en los cuatro idiomas.
  La portada ya los tenía en la primera pantalla.
- **Menú del estilo:** Qué es el Sun Taiji Quan · Filosofía.

Textos nuevos (para revisar): el título «Qué es el Sun Taiji Quan» y sus traducciones («O que é o Sun Taiji Quan»,
«Qu'est-ce que le Sun Taiji Quan», «What is Sun Taiji Quan»), el título y la descripción para buscadores de la
página en español, y «En esta página» en los cuatro idiomas. En pt, fr y en, el título y la descripción para
buscadores siguen siendo los de Características hasta que se traduzcan los nuevos.

Próximo, por orden (detalle en la investigación):
1. «Tu primera clase» (qué ropa, si hace falta experiencia, cómo es la primera clase, costo): necesita los datos del
   sifu.
2. Seminarios y estadías: responder lo que pregunta quien viene de afuera; necesita datos.
3. Artículos que traen visitas: unir los tres de Wuji en uno fuerte; escribir sobre lo que en español casi no tiene
   resultados (San Ti Shi, Wuji) y sobre artes internas, Sun Lutang, Xingyi y Bagua; autor visible y página del sifu;
   fuentes. Cada artículo termina con una invitación a las clases. Lo escribe o lo aprueba el sifu.
4. Quiénes somos y Linaje en una sola página.
5. Portada: de 9 bloques a 6 o 7.
6. Lectura para mayores: texto de 18 px, contraste, enlaces subrayados, botones grandes.

## 7. Pendiente de una persona

- Revisar la asignación de temas de la sección 3.
- Revisar los textos nuevos de la sección 8.
- Elegir los nombres finales de las secciones y de los temas (los de arriba son propuesta).
- Datos para Seminarios y estadías.
- Portadas de artículos: varias parecen generadas con IA vieja y se ven de mala calidad. Reemplazarlas por fotos
  reales de la escuela o por imágenes mejores (lo decide una persona; no se tocan por ahora).
- Preguntas frecuentes para principiantes (qué ropa, si hace falta experiencia, cómo es la primera clase): solo
  si el sifu las escribe o las aprueba.
