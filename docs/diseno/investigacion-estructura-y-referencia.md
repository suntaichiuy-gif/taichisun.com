# Investigación de arquitectura de información — taichisun

Nota de método: la evidencia cuantitativa sobre estudios de artes marciales es escasa. La mayoría de las fuentes sobre "cómo eligen los alumnos" son blogs de proveedores y guías de maestros, no encuestas. Lo marco como tal. Lo sólido es NN/g, W3C y Google. Todo lo que dice "falta dato" necesita información de la escuela.

## 1. Hallazgos con fuentes

**1.1 Cómo elige un alumno potencial (evidencia débil pero consistente)**
- Las guías para elegir escuela ponen primero: instructor y cultura de clase, ubicación/distancia y horario, clase de prueba y precios claros. El estilo importa menos. La distancia es una causa frecuente de abandono. Fuentes: [Black Belt Mag](https://blackbeltmag.com/the-ultimate-checklist-for-choosing-the-best-martial-arts-school), [Fighting Arts](https://fightingarts.com/for-the-beginner-some-advice-on-choosing-a-martial-arts-school/), [Software Advice](https://www.softwareadvice.com/resources/4-ways-to-attract-martial-arts-students).
- Una escuela confiable muestra precios y gastos con claridad, y admite al menos una clase de prueba (mismas guías).
- La búsqueda empieza en Google y el sitio es la primera impresión ([Marketing360](https://blog.marketing360.com/?p=12559)).
- Yoga/estudios (fuentes de proveedores, sin metodología): la primera pregunta es "¿es para mí?", y el costo viene enseguida. Se recomienda una página "nuevo/a acá" con qué ponerse, qué llevar, cuándo llegar, dónde estacionar. Un solo botón claro en la primera pantalla, y no pedir cuenta/contraseña antes de confirmar un lugar. Reseñas y rostros del equipo resuelven la parte social. Fuentes: [Glofox](https://www.glofox.com/blog/yoga-website-examples/), [OfferingTree](https://www.offeringtree.com/?p=38567), [WebEngine](https://webengine.io/?p=741). La cifra "2–3 veces más conversión" que circula es una afirmación de proveedor sin método: no usarla.
- Causas de abandono que aparecen una y otra vez: no encontrar horario/precio, no saber qué pasa en la primera clase, sensación de compromiso o de que "hay que saber ya".

**1.2 Personas mayores**
- NN/g (estudio con 75 mayores de 65): texto de al menos 12 pt por defecto y poder agrandarlo; enlaces grandes y bien separados; evitar menús desplegables y de "caminata" jerárquica; colores distintos para enlaces visitados; no cambiar drásticamente la navegación. [Seniors as Web Users](https://www.nngroup.com/articles/usability-seniors-improvements/). NN/g reporta texto móvil demasiado pequeño y de bajo contraste ([Why design for older adults](https://www.nngroup.com/alertbox/seniors.html)).
- W3C WAI-AGE: la accesibilidad WCAG beneficia a los mayores ([W3C](https://www.w3.org/wai/older-users/)). Guía NIA: diseños simples, rótulos claros, secciones cortas, palabras cotidianas ([NIA vía archivo](https://webarchive.library.unt.edu/web/20120915102518/http://www.nia.nih.gov/health/publication/making-your-website-senior-friendly)).
- Los objetivos táctiles concretos (WCAG 2.2: mínimo 24 px, recomendable 44–48 px) son estándar W3C que conozco pero no re-verifiqué en esta ronda.

**1.3 Scroll largo vs varias páginas**
- Atención: 57% del tiempo sobre el pliegue; 74% en las dos primeras pantallas; 81% en las tres primeras. El contenido bajo es menos visto; hay que poner arriba lo prioritario y evitar "falsos suelos" ([NN/g Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)).
- Páginas largas con índice: poner un "En esta página" cerca del arriba, enlaces con el texto idéntico al encabezado, "volver arriba" al final de secciones, **no** índice pegajoso (muchos no lo notan), en móvil índice en el cuerpo o acordeones, cada sección con su fragmento de URL compartible ([NN/g Table of Contents](https://www.nngroup.com/articles/table-of-contents/)).
- SEO al fusionar: Google trata el 301 como señal fuerte de canónica; unir páginas finas es válido si se redirige cada URL vieja ([Google 301](https://developers.google.com/search/docs/crawling-indexing/301-redirects), [canónica](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls)). Una página que mezcla muchos temas rankea peor para cada consulta específica que páginas dedicadas; fusionar páginas finas ayuda, fusionar páginas con intención de búsqueda distinta no (juicio mío, no verificado con fuente oficial).

**1.4 Hubs y blogs**
- Categorías = jerarquía rígida, pocas y estables; etiquetas = libres, para búsqueda. Una página "Empezá acá" con los mejores artículos es un patrón clásico ([Ghost](https://ghost.org/resources/content-organization), [Content Harmony](https://contentharmony.com/blog/content-hubs/)). Hub-and-spoke: una cabecera con 5–20 subpáginas ([Seer](https://www.seerinteractive.com/blog/content-hubs-101-a-guide-to-seo-content-strategy/)).

## 2. Ejemplos (lo que se pudo verificar)
1. **Ji Hong Tai Chi (Mississauga) — [Cómo empezar](https://www.taichi.ca/how-to-get-started)**: tres pasos (cuenta, reservar, seguir), qué ponerse, qué esperar, avisar lesiones, FAQ enlazadas ("¿qué paquete me conviene?"). Menú: Escuela, Programas, Clases (con precios), Novedades, FAQ, Contacto. Lo que funciona: una página única de iniciación y precios dentro de Clases.
2. **Shoheijuku Aikido — [FAQ visitantes y nuevos](https://en.shoheijuku.org/faq-visitors-new-members/)**: una página con tres bloques (nuevos, visitantes, etiqueta). Prueba abierta, ropa deportiva cómoda, tarifa diaria y mensual publicadas, no ofrecen alojamiento (y lo dicen), consejos prácticos (tatamis duros, calor). Tono cálido que da permiso: "podés sentarte con las piernas cruzadas". Modelo para "¿Venís de otro país?".
3. **Shaolin Kung Fu Academy (estadías) — [FAQ](https://shaolin-kungfu.com/academy-info/faq/)**: preguntas cortas con duración mínima, alojamiento, visa, qué traer, horario diario, y enlace a "Precios". Modelo de estructura para estadías; ojo: escuela comercial a gran escala, no replicar el tono vendedor.
4. **Iyengar London / RIMYI Pune — [Instituto de Pune](https://iyengaryoga.org.uk/iyengar-yoga/pune-institute/)**: requisitos explícitos (años de práctica, visa, protocolo previo, formulario único). Una escuela de linaje que filtra con cortesía y dice qué *no* hacer. Modelo de "estadías" seria.
5. **Dojos universitarios de aikido** (p. ej. [UMich](https://public.websites.umich.edu/~aikidoum/beginner.html), [Greater Milwaukee](https://sites.google.com/site/aikidoofgreatermilwaukee/dojo/first-time-visitors)): páginas "Primera visita" y "Etiqueta" separadas del resto; llegar 15 min antes, saludo, calzado, trato al sensei. Patrón útil: la etiqueta explicada como cortesía, no como regla.
6. **Praguna Yoga Shala / Ashtanga Mysore** (listados en la búsqueda; no se pudo cargar el sitio oficial): estadías con alojamiento y comidas; se presentan por fuera en plataformas de terceros (BookRetreats). Señal: los extranjeros buscan en agregadores; el sitio propio debe responder lo que esos listados responden.
7. **Aikikai Hombu, yoshinkan, chenbing.org, suntaichi.com** (ya relevadas antes): coinciden en menús cortos y sección de linaje prominente.
8. **Escuelas con "Is it for me" y FAQ en tai chi** ([Lishi](https://lishi.org/?p=21492) —no se pudo cargar—, resultados de búsqueda sobre "qué ponerme" en [Tai Chi Club](https://www.taichiclub.com/faq/)): resultados repetidos de búsqueda muestran las mismas preguntas: ropa (suelta, calzado de interior o descalzo), "empezás en principiantes", clases de prueba gratuitas. No pude abrir esos sitios completos; los cito como patrón de contenido, no como modelo de navegación.

Limitación honesta: no logré cargar varias escuelas de linaje de tai chi (varios dominios no resolvieron). Hay más de 8 ejemplos de *patrones*, pero solo 4 con página leída; recomiendo que quien decida revise 3–4 más a mano.

Patrones que se repiten: (a) UNA página de "nuevos" con ropa, llegada, qué pasa, a quién avisar; (b) precios visibles o al menos "cómo se paga"; (c) página separada para visitantes del exterior con requisitos, alojamiento *no incluido* si es el caso, y cómo escribir; (d) etiqueta explicada con calidez; (e) menú de 5–6 entradas.

## 3. Comunicar un arte tradicional a principiantes y confianza
- Explicar primero el beneficio y la experiencia ("qué vas a sentir y hacer en la primera clase"), el término chino después y una sola vez. Un artículo de un maestro señala que para casi todos los novatos las diferencias entre estilos son académicas ([Medium](https://medium.com/@PaulRead/5-essential-tips-when-considering-a-tai-chi-class-ab54c9051232), blog personal, evidencia anecdótica).
- Las guías para elegir escuela ponen el linaje en la lista de verificación junto a "hay clase de prueba" y "se ven alumnos reales". Señales de confianza: biografía del maestro con hechos verificables, fotos y video de clases reales, relación con la sede (aquí: Dingxing), cantidad de años. Testimonios: solo reales y con permiso (hay que pedirlos).
- Tono: hospitalario, directo, voseo uruguayo, sin exotismo ni promesas médicas. En salud, decir "ayuda a" y no "cura"; las afirmaciones de la página Beneficios (p. ej. "previene caídas") deberían respaldarse o suavizarse.

## 4. Análisis del contenido real (parte B)

**Páginas institucionales (palabras visibles, aprox.)**: quienes-somos 745, linaje 555, clases 409, filosofía 403, características 305, beneficios 232, historia 213, principios 123, seminarios 163 (de las cuales casi todo es un formulario de contacto + lista de fechas), contacto 70. Maestros: Sun Lutang 828, Wang Delong 447, Sun Yukui 402, Qin Feng 369, Sun Yuren 354, Sun Zhendai 281.

**Finas**: *principios* (123 palabras: tres o cuatro viñetas) y *seminarios* (casi vacía: "Escribile al sifu para coordinar fechas") son las más finas. *Historia* (213) y *beneficios* (232) también.

**Duplicación y solapamiento**
- *Historia* (213) repite lo que dicen el artículo "Sun Tai Ji Quan: historia, características y relevancia" (593) y "Conociendo a Sun Lutang" (995) y la ficha de Sun Lutang (828).
- *Características* y *Beneficios* se solapan fuerte: ambos hablan de posturas altas, accesibilidad para mayores, fluidez. *Beneficios* termina con un párrafo resumen que repite *Características*.
- *Principios* (123) es un resumen del artículo "Principios del Sun Taiji Quan" (662) y de "Entrenamiento esencial".
- *Linaje* (555), *Quiénes somos* (745), la ficha de los maestros y los artículos "La importancia del linaje" y "Shifu Jorge Quiñones" cuentan partes de la misma historia; en lenguaje de usuario son *una sola pregunta*: "¿quién enseña y de dónde viene?".
- Nota de método: medí palabras con una limpieza grosera de HTML; los solapamientos los leí en las primeras 30 líneas de seis páginas y en títulos de artículos, no con una comparación textual completa. Verificar antes de fusionar.

**Artículos (29, 345–995 palabras)**: tamaño medio ~600. Los más largos: Sun Lutang (995), Tui Shou (923), Zhang Sanfeng (845), San Ti Shi (826), 24 períodos solares (812), forma tradicional (825). Los más cortos son los de Wuji (345, 419, 431).

**¿La taxonomía de 5 temas encaja?** Reparto actual en `temas.ts`: Técnica y forma 9, Práctica 5, Filosofía y cultura 6, Historia y linaje 8, Noticias 1.
- *Noticias* tiene **un** artículo: la entrada de menú/filtro se verá vacía; pero es el objetivo (4) del sitio, así que la categoría debe existir como *tipo* (evento/noticia), no como tema.
- *Práctica* mezcla el bloque Wuji (3 artículos, el único camino de práctica real) con saludo y uniforme (etiqueta/cultura). Y "Técnica y forma" incluye espada, trigramas y marcialidad (avanzado) junto a la forma básica. No distingue *nivel*: lo que un principiante necesita no se ve.
- *Filosofía y cultura* incluye "24 períodos solares" y "Quinto día del Año Nuevo chino", que son cultura general china: pueden quedar, pero no son parte del arte.
- Conclusión: los 5 temas sirven para ordenar el archivo, pero no responden a "por dónde empiezo". Sirve como segundo eje (tema) debajo de un primer eje (tipo: artículo/video/evento/noticia) y un camino de lectura por nivel.

**Artículos "de referencia" a promover a la estructura (propuesta; la revisa quien conozca el contenido)**
- Camino principiante: *Introducción a Wuji*, *Guía de ejecución postura Wuji*, *El saludo en Taiji Quan*, *El significado del uniforme*, *Experiencias en la práctica de Wuji*, *Entrenamiento esencial*.
- Entender el estilo: *Sun Tai Ji Quan: historia, características y relevancia*, *Principios del Sun Taiji Quan*, *La forma tradicional*.
- Confianza/linaje: *La importancia del linaje*, *Shifu Jorge Quiñones...*, *Dingxing Sun Lutang Wuxue She*, *Conociendo a Sun Lutang*.
- Los de Año Nuevo y noticias son cronología y no se promueven.

## 5. Evaluación de la estructura actual

**Fuerte**
- Orden de portada correcto en lo esencial: identidad, novedades, dos caminos (clases / venís de otro país), linaje, cierre con horario, dirección y WhatsApp. Cubre los 4 objetivos.
- "¿Venís de otro país?" como camino propio: coincide con Shoheijuku/Iyengar (público distinto con preguntas distintas).
- Contacto como botón, idiomas por nombre, enlaces "Más sobre <tema>": buenas prácticas.
- Menú de 4 + botón: dentro de lo razonable.

**Débil o equivocado**
1. **Falta la página de iniciación ("Tu primera clase")**. Es el patrón más repetido en los ejemplos y es el objetivo #1. La estructura actual tiene "Clases" con 409 palabras de descripción de niveles y *nada* de horario, precio, ropa, edad/salud, qué pasa en la primera clase, clase de prueba. El horario/dirección solo aparece en el cierre de la portada.
2. **"El Sun Taiji Quan" tiene cinco páginas, tres de ellas finas y solapadas** (Características, Beneficios, Principios + Historia + Filosofía). Cinco entradas de menú para ~1.300 palabras en total entre las cuatro más finas. Es el lugar donde la forma (muchas páginas) no corresponde al contenido.
3. **"La escuela" duplica** Quiénes somos / Linaje / 6 biografías (≈4.800 palabras entre todo): mejor un hub con tarjetas.
4. **Seminarios y estadías es una página casi vacía** y es el objetivo #2. Falta que responda lo que los visitantes extranjeros preguntan (modelo Shoheijuku/Shaolin): cuánto tiempo, dónde dormir (aunque sea "no ofrecemos"), idioma de la clase, nivel requerido, cómo y cuándo escribir, qué llevar, visa/seguro como responsabilidad propia.
5. **Novedades** mezcla cronología con "enseñanzas". Con 29 artículos casi todos atemporales y solo 1 noticia, una cronología hará que lo valioso quede enterrado. 5 temas sin nivel.
6. **Home**: son 9 bloques; el NN/g sugiere que lo importante esté en las tres primeras pantallas. "Para empezar a leer" y "filosofía foto" están muy abajo; el CTA "Probá una clase" debería estar *arriba*, no solo al cierre.
7. **Mayores**: si hay menú desplegable ("El Sun Taiji Quan" con 5 sub-ítems, "La escuela" con 7+), choca con la recomendación NN/g de evitar menús de caminata/desplegables. Preferir páginas hub con tarjetas.

## 6. La forma: ¿una página larga, varias páginas, o hubs? (parte A)

Criterios y resultado:
- **Intención de búsqueda / SEO**: personas buscan "tai chi estilo Sun historia", "beneficios del tai chi", "clases de tai chi en Montevideo" como consultas distintas. Páginas separadas pueden rankear por separado; una sola página las diluye. *Pero* páginas de 120–230 palabras no rankean ni convierten. → Lo que cuenta es la sustancia por URL, no el número.
- **Atención**: 74% del tiempo en las dos primeras pantallas (NN/g). Una página larga de 3.000 palabras con un índice funciona para quien ya está motivado (estudiante que quiere "todo sobre el estilo"), no para el visitante que viene por una clase.
- **Móvil y mayores**: el índice sticky se pasa por alto; hace falta índice en el cuerpo y acordeones. Mayores prefieren pocos toques y navegación estática; un anclaje largo puede desorientar. Una cadena de páginas cortas con "Siguiente" también es válida.
- **Mantenimiento y traducción x4**: menos URLs institucionales = menos traducciones a mantener (pt/fr/en). Es un argumento fuerte aquí.
- **Compartir**: una URL por pregunta frecuente se comparte mejor (fragmentos en página larga también sirven).

**Decisión recomendada (mixta, por tipo de contenido):**
- **Una sola página larga con índice ("En esta página")**: *El Sun Taiji Quan* = qué es + características + principios + beneficios + historia breve (≈1.200–1.800 palabras de contenido consolidado). Las URLs viejas redirigen con 301 al ancla correspondiente (Google: el 301 pasa señal). Título único y orientado a la consulta: "Qué es el Sun Taiji Quan". Filosofía queda aparte (más densa, y se refuerza con artículos).
- **Un hub con tarjetas + páginas separadas**: *La escuela* = Quiénes somos / Linaje (una sola página "Linaje y escuela") + fichas de los 6 maestros como páginas propias (son entidades con nombre y búsquedas propias, y las citan los artículos).
- **Páginas separadas y cortas, orientadas a tarea**: *Tu primera clase* (nueva), *Clases y horarios*, *Estadías y seminarios*, *Contacto*. Cada una responde una pregunta y termina en un CTA único.
- **Hub de lectura "Empezá acá"** (camino por nivel) + Novedades cronológico aparte.

Esto no es "todo en una página" ni "todo separado": se funde lo que son fragmentos de una misma pregunta ("¿qué es esto?") y se separa lo que es una tarea distinta o una entidad.

## 7. Cambios recomendados, por impacto

1. **Crear "Tu primera clase" (alto impacto, objetivo 1)** y enlazarla desde el hero y el menú (dentro de Clases o como botón). Contenido: quién puede venir (edad, condición física), qué ponerse y calzado, cuánto dura, qué se hace, cuándo llegar, cómo reservar o avisar, qué pasa después, WhatsApp. *Necesita datos de la escuela.*
2. **Poner horario, dirección y WhatsApp arriba en la portada y en la cabecera de "Clases"**, no solo en el cierre. Un solo CTA primario en la primera pantalla.
3. **Fusionar Características + Beneficios + Principios + Historia en una página "Qué es el Sun Taiji Quan"** con índice; 301 desde las URLs viejas; resolver el solapamiento y las promesas de salud. Reduce un submenú de 5 a 2 entradas (esa página + Filosofía).
4. **Reescribir "Seminarios y estadías" como página para visitantes** (ver §5.4), con el formulario/WhatsApp y un bloque "qué no ofrecemos" (alojamiento si es el caso). *Necesita datos.* Consolidar fechas de seminarios pasados como archivo (sirve de prueba social).
5. **Camino de lectura por nivel ("Empezá acá")** sobre los 29 artículos, además del eje de tema. Mostrar en Novedades un filtro "Para principiantes". Cuidar que Novedades no sea la única puerta a los artículos atemporales.
6. **Unificar Quiénes somos + Linaje**; mantener las 6 fichas; hub de tarjetas. Mostrar al sifu con foto y sus años de práctica *si la escuela los confirma*.
7. **Taxonomía**: separar *tipo* (artículo, video, evento, noticia) de *tema*; Noticias pasa a ser tipo. Revisar la asignación de "Práctica" (Wuji = camino; saludo y uniforme = etiqueta). Dejar los 5 temas si se acepta que "Historia y linaje" duplica parte de La escuela (enlazar, no repetir).
8. **FAQ corta** (8–10 preguntas con respuestas cortas en una sola página, con índice): ¿necesito flexibilidad?, ¿mayores?, ¿lesiones?, ¿diferencia con otros estilos?, ¿clase de prueba?, ¿precio?, ¿puedo ir de visita desde otro país? Atiende el objetivo 1 y 2 y alimenta SEO de búsqueda larga.
9. **Accesibilidad/mayores**: texto base 18 px (≥ 12 pt es el mínimo de NN/g, hoy se considera un piso bajo), contraste ≥ 4.5:1, objetivos táctiles ≥ 44 px, enlaces subrayados y con color distinto cuando visitados, sin menú desplegable al pasar el cursor (usar hubs), botón de WhatsApp grande, y el tema "noche" oscuro verificado con contraste (en un diseño oscuro con texto fino es un riesgo para mayores). *Verificar en el sitio real.*
10. **Pruebas sociales**: video de una clase real, fotos de alumnos de edades variadas, testimonios reales con permiso, mención explícita de la afiliación Dingxing. *Necesita material.*
11. **Reducir la portada** a 6–7 bloques, subiendo "Venís de otro país" y "Primera clase" y bajando video/filosofía.

## 8. Qué necesita datos de la escuela (no inventar)
- Horarios, niveles reales por día, duración, lugar exacto y cómo llegar.
- Precios y modalidades de pago (o decisión consciente de "consultar") y si hay clase de prueba gratuita o a precio especial.
- Requisitos para empezar (edad mínima, condición física, ropa, calzado), política con lesiones.
- Estadías: si el sifu recibe visitantes, fechas/épocas, duración mínima, idiomas de enseñanza, alojamiento (sí/no), nivel requerido, costo, cómo se reserva.
- Fotos y video reales de clases; testimonios con autorización.
- Datos del sifu (años de práctica, certificaciones, afiliación) validados por él; las marcas `tipo: origen` las resuelve una persona.
- Si se publican afirmaciones de salud: respaldo o formulación prudente (decisión editorial).
- Cuántos alumnos extranjeros preguntan hoy y por qué canal (para dimensionar la página de visitantes).

---

## 9. Objetivo adicional: ser fuente de referencia (SEO temático) — puede reordenar prioridades

**9.1 Qué dice la evidencia (y sus límites)**
- Google no avala "topic clusters" como concepto; lo más cercano oficial es diseñar una jerarquía conceptual clara. Ahrefs y Search Engine Land los defienden (página principal + subtemas + enlaces internos), y SEL sostiene que sitios nuevos, enfocados y bien conectados a veces superan a dominios viejos. Son observaciones de la industria, no confirmaciones de Google, y casi todos los ejemplos son sitios grandes. Fuentes: [Ahrefs, topic clusters](https://www.ahrefs.com/blog/topic-clusters), [Ahrefs, content pillars](https://ahrefs.com/blog/es/content-pillars/), [Search Engine Land](https://searchengineland.com/topic-clusters-2025). Regla práctica de Ahrefs: pilar ni tan estrecho que no tenga subtemas ni tan ancho que sea una página de 50.000 palabras.
- Contenido útil / E-E-A-T (Google): la confianza es lo central; E-E-A-T no es un factor directo de ranking. Hacer evidente quién escribió, con firma enlazada a una página del autor; decir cómo se hizo (traducción, IA) y por qué; no fabricar identidades; no cambiar fechas sin cambios reales; ojo con cubrir temas sin pericia real. [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Aquí hay una ventaja real: pericia de primera mano y linaje verificable.
- Datos estructurados: `Article` con `author` como `Person` + `url` (o `sameAs`) a una página que identifique al autor, `datePublished`/`dateModified` ([Google, Article](https://developers.google.com/search/docs/appearance/structured-data/article)). El resultado enriquecido de FAQ **dejó de mostrarse en mayo de 2026** ([Google, FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage)): no invertir en marcado FAQ por eso (una sección de preguntas sigue sirviendo al lector). `DefinedTerm` existe en schema.org pero no da resultado enriquecido en Google: úsese solo si cuesta poco; el valor está en la página, no en el marcado (juicio mío, no verifiqué un documento de Google sobre DefinedTerm).
- Multilingüe: hreflang recíproco (cada versión se lista a sí misma y a las demás; si falta el retorno se ignora), `x-default` para selector de idioma, códigos correctos (`pt-BR`, no región sola). El contenido traducido no cuenta como duplicado; el sin traducir sí ([Google, versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)). Ese doc no trata la traducción automática: la política de "solo `approved` se publica" del repo ya es la correcta. Implicación: **no indexar páginas con traducción parcial**; cada idioma debe tener las páginas pilar completas antes de publicarse.

**9.2 Quién rankea hoy (proxy tosco: WebSearch, resultados de EE. UU., una pasada, sin geolocalización ni personalización)**
- "taiji quan estilo sun": Wikipedia en inglés, artículos académicos de la *Revista de Artes Marciales Asiáticas* (U. de León), Wikiwand, wikis y blogs; en español casi solo la revista. Poca presencia de escuelas.
- "san ti shi": sin resultados útiles en español (aparecen salud/postura genérica). Lo que existe es en inglés (neigong.net, blogs de xingyi, shaolin.org, Wikipedia de zhan zhuang). **Hueco real en español.**
- "wuji postura": casi todo en inglés (blogs de escuelas, Insight Timer, PDFs); el español queda bajo la cola. Hueco claro para una guía bien hecha.
- "tui shou": Wikipedia (inglés), revista de León (español), Kung Fu Today, páginas de escuelas. Competencia en inglés; en español, pocas fuentes dedicadas.
- "sun lutang": Wikipedia, Wikiwand, Chinese Martial Studies (serie de biografías), revista de León, blogs.
- "artes marciales internas": Wikipedia, tesis (TFG UAB), revista de León, sitios genéricos.
Lectura: en español dominan **un par de fuentes académicas y Wikipedia**; el resto es escaso. Eso es una oportunidad (poca competencia directa para términos técnicos en español), pero también el listón: se compite con enciclopedias y papers, así que hace falta profundidad, fuentes citadas y firma de autor. Limite: no medí volumen de búsqueda ni dificultad; recomiendo validar con Search Console o una herramienta de palabras clave antes de decidir pilares.

**9.3 Evaluación de los 29 artículos como biblioteca**
- **Ya cerca de referencia** (largos, tema técnico, único en español): *San Ti Shi* (826), *Forma tradicional* (825), *Reflexiones sobre Tui Shou* (923), *Conociendo a Sun Lutang* (995), *Zhang Sanfeng* (845), *Los 8 trigramas* (588), *Principios* (662), *Dingxing Sun Lutang Wuxue She* (741), *Cinco enseñanzas del taoísmo* (738), *Yin Yang y el Taiji Tu* (693). Aún así, para cada uno hay que verificar fuentes, firma y fecha (ver 9.4).
- **Parciales o fragmentarios**: serie Wuji (3 artículos de 345–431 palabras: introducción, guía, experiencias) → conviene un solo pilar "Wuji" de 1.200+ palabras, con los tres como secciones o subpáginas. *Marcialidad* (353), *Principales escuelas del taoísmo* (386), *Dào* (458), *Espada* (468): cortos para competir.
- **No son biblioteca** (efímeros/cultura general): *Saludos de Año Nuevo*, *Quinto día del Año Nuevo chino*, *24 períodos solares* (esos dos son de interés cultural pero compiten con medios que ya lo cubren y no son tu especialidad: riesgo de "temas sin pericia" que menciona Google).
- **Canibalización/solapamiento probables** (verificar leyendo): *Sun Tai Ji Quan: historia, características y relevancia* vs *Principios del Sun Taiji Quan* vs *Entrenamiento esencial* vs la página *Historia*; *Las cinco familias* vs *La familia marcial*; *La importancia del linaje* vs *Shifu Jorge Quiñones* vs *Linaje*. Tres búsquedas distintas ("estilo Sun", "historia del tai chi", "linaje") no deben caer en dos páginas del propio sitio.
- **Huecos de temas centrales** (el sitio no tiene página dedicada):
  1. "Qué son las artes marciales internas (neijia)": xingyi, bagua, taiji y qué las une. Pilar principal; nadie lo cubre en español con linaje.
  2. Sun Lutang: biografía + obra (*Un estudio del Taijiquan*, 1921, etc.) + cronología. Hoy hay un artículo; falta una ficha de referencia con fechas contrastadas (las fuentes discrepan: 1860/1861 y 1932/1933; el sitio debe elegir y explicar).
  3. Xingyiquan y Baguazhang como entradas propias (sin ellos la fusión Sun no se explica).
  4. Glosario: Wuji, Taiji, San Ti Shi, Kai Shou/He Shou, Tui Shou, Qi, Jin, Neigong, Zhan zhuang, Yi/Xin, Dantian, ocho trigramas, etc. Una página por término solo para los 15–25 más buscados; el resto, una página de glosario con anclas.
  5. Comparación de estilos (Sun vs Yang/Chen/Wu): pregunta de búsqueda muy común.
  6. Qi Gong/neigong y zhan zhuang (relacionado con San Ti Shi y Wuji).
  7. Los textos clásicos (Sun Lutang, Wu Yuxiang, Hao Weizhen) con citas y traducción propia, con atribución.
  8. Tui shou: pilar con progresión (principios, ocho técnicas, ejercicios).
  Fechas y atribuciones son datos de linaje: no los inventa un redactor; las valida el sifu o una fuente citada (regla del repo).

**9.4 Señales de pericia que el sitio debe agregar**
- Firma visible en cada artículo + página de autor "Shifu Jorge Quiñones" con linaje (Person, `url`, `sameAs` hacia la sede/escuela en China si existen), y de quién escribe/traduce y revisó. Distinguir "autor: sifu" de "redacción asistida" con honestidad (Google pide declarar el cómo).
- Fuentes citadas (libros, Revista de Artes Marciales Asiáticas, traducciones) y fecha de revisión real.
- Aclarar que es el sitio de una escuela *y* una biblioteca: el contraste de "escuela local" frente a "fuente" se resuelve con página del autor y cita de fuentes, no con ocultar la escuela.

**9.5 Cómo coexisten biblioteca y escuela: estructura propuesta si la referencia lidera**
- Nuevo eje **"Biblioteca"** (o "Conocimiento") en el menú, en lugar de repartir lo técnico entre "El Sun Taiji Quan" y "Novedades". Estructura:
  - Pilares (7–9): Artes marciales internas · Sun Taiji Quan (qué es, historia, características, principios, beneficios en una sola página larga con índice) · Sun Lutang y su obra · Wuji · San Ti Shi · Tui Shou · Los ocho trigramas / Bagua · Filosofía taoísta (Yin Yang, Dao) · Linaje.
  - Cada pilar: 1.500–3.000 palabras, índice "En esta página", glosario enlazado, y debajo los artículos subordinados. Cada artículo enlaza hacia arriba al pilar con ancla descriptiva; el pilar enlaza hacia abajo a todos.
  - Glosario con páginas por término y anclas para el resto.
  - Páginas de autor/linaje al lado de la Biblioteca.
- **Novedades** queda solo para noticias, eventos y videos, con cronología (objetivo 4). Los artículos atemporales salen de la cronología y se leen por Biblioteca. Los 5 temas actuales se reordenan como pilares (Técnica y forma → Wuji, San Ti Shi, Tui Shou, forma; Historia y linaje → Sun Lutang, Linaje, familias; Filosofía; Práctica → Wuji y etiqueta).
- Menú sugerido si la referencia lidera: **Biblioteca · La escuela (linaje, sifu, quiénes somos) · Clases (primera clase, horarios, estadías) · Novedades · Contacto (botón)**. "El Sun Taiji Quan" pasa a ser el pilar principal de la Biblioteca, no una sección aparte. Es la misma cantidad de entradas; cambia dónde vive el contenido.
- **Home**: si la referencia lidera, el hero cambia de "escuela local" a "escuela y fuente de Sun Taiji Quan" con dos puertas de igual peso: *Aprender con nosotros* y *Leer/Biblioteca*; "Para empezar a leer" sube. Si la captación lidera, queda como ahora, con Biblioteca en el segundo viewport. Mi recomendación: **captación en el hero, referencia en la navegación**, porque el objetivo (1) convierte y el (4)-referencia atrae tráfico que se convierte vía enlaces contextuales ("¿Querés practicarlo? Primera clase") al final de cada pilar. No hay conflicto si cada pilar termina con un único CTA tranquilo.
- Idiomas: priorizar traducir los 7–9 pilares a pt/fr/en antes que los 29 artículos; pt/fr/en tienen menos competencia técnica específica (no medido) y hreflang debe quedar completo por pilar.
- Riesgo de la doble identidad: SEO de referencia y SEO local compiten por el mismo `<title>`. Mantener "Clases de Tai Chi en Montevideo" en `/clases` y que la Biblioteca use títulos de concepto ("San Ti Shi: qué es y cómo se practica").

**9.6 Ajuste a la lista de prioridades (§7)**
Si la referencia es objetivo explícito, sube a prioridad alta: (a) estructura de Biblioteca con pilares y glosario; (b) página de autor + firma + fuentes; (c) cubrir los huecos 1–3 y 8 de §9.3; (d) consolidar Wuji; (e) sacar los artículos atemporales de la cronología. Captación (primera clase, horarios, estadías) sigue siendo prioridad alta pero independiente: son páginas cortas y se hacen en paralelo.

**Qué necesita datos o decisiones de la escuela/sifu (adicional)**: validar fechas y atribuciones históricas; permiso y forma de firma del sifu; fuentes y bibliografía que respaldan cada pilar; si hay textos de Sun Lutang con derechos disponibles para citar; quién revisa traducciones técnicas (glosario).
