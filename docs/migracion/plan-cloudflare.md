# Plan: taichisun.com en Cloudflare, con cuentas a nombre del sifu

> Copia de trabajo para las sesiones del sitio. La original está en `CMAD/sitios-web-sifu`, en
> `docs/plan-taichisun-estatico.md`; desde 2026-12-04 se actualiza esta.

Propuesta del 2026-12-04, para decidir. Revisa la «Decisión 2026-11-11» de `docs/arquitectura.md` (taichisun
conserva su stack original): si se aprueba, esa decisión cambia.

## Por qué

- **Qué necesita el sifu:** publicar artículos, juntar los mails de los interesados para escribirles, y poder
  manejarlo él mismo con Claude, con pocas suscripciones.
- **Qué hay hoy:** Astro con servidor en Vercel, Firestore, Auth y Storage de Firebase, y un panel a medida
  (`/dashboard`, 14 rutas `/api/admin/*`). Hay muchas piezas, en cuentas de otra persona, y el que las conoce es una
  sola persona (Alexander).
- **Qué pasó (2026-12-03):** todas las páginas `/blog/...` devuelven 500 y `/blog` muestra cero artículos. Hasta una
  dirección inexistente da 500, así que el servidor no logra conectarse a Firestore. Lo más probable es que la
  credencial `FIREBASE_PRIVATE_KEY` de Vercel se haya revocado o vencido. Nadie se enteró.
- **Qué ya existe:**
  - Los 29 artículos publicados están en markdown en este monorepo (`sites/taichisun/src/content/articles/es`), con
    traducciones pt/fr/en, portadas y la URL de producción de cada uno (`legacyUrl`).
  - Ninguno tiene imágenes dentro del texto alojadas en Firebase: solo la portada.

## Criterios (2026-12-04)

- Todas las cuentas son **nuevas y a nombre del sifu**.
- **Stack seguro**, que se administre gratis o con costo bajo.
- Que **conserve o mejore las capacidades**, incluida la de hacer cosas del lado del servidor.

## Recomendación: Cloudflare, mitad estático y mitad servidor

Las páginas y los artículos se publican **estáticos**: no dependen de ninguna base de datos ni credencial, así que
lo de diciembre no puede repetirse. Lo que necesita servidor (comentarios, likes, suscripción, moderación, y lo que
venga) corre en **funciones de Cloudflare** del mismo proyecto. Astro lo soporta con `@astrojs/cloudflare`: cada
página elige si es estática o de servidor.

| Necesidad | Hoy | Propuesta | Costo |
|---|---|---|---|
| Alojamiento y servidor | Vercel (Hobby: su licencia es para uso no comercial) | **Cloudflare Workers/Pages**: páginas estáticas + funciones de servidor | Gratis hasta 100.000 pedidos de servidor por día; las páginas estáticas no cuentan |
| Artículos | Firestore + panel propio | Markdown en git (`CMAD/sitios-web-sifu` y un repositorio del sitio a nombre del sifu). El sifu los escribe con Claude y se publican solos al subirlos | Gratis |
| Traducciones del blog | No hay (el blog solo en español) | Salen del flujo del monorepo: `/pt/blog/...`, `/fr/blog/...`, `/en/blog/...` | Gratis |
| Imágenes | Firebase Storage | En el repositorio (portadas); **R2** si algún día hay muchas o pesadas | Gratis (R2: 10 GB) |
| Comentarios y likes | Firestore | **Se mantienen**, en **D1** (base de datos SQL de Cloudflare). Se migran los que hay desde la exportación de Firestore. Anti-spam con **Turnstile**, sin captchas molestos | Gratis (D1: hasta 500 MB por base; los comentarios de años entran en pocos MB) |
| Quién comenta | Login con Google | Nombre y mail, con Turnstile y moderación previa; opcional el login con Google | Gratis |
| Moderación y panel | `/dashboard` con login de Firebase | `/admin` protegido por **Cloudflare Access**: entra quien esté en la lista con un código que llega por mail. Sin contraseñas ni claves en el código | Gratis hasta 50 personas |
| Lista de correo | No hay | **Kit** (antes ConvertKit) con formulario en el sitio: doble confirmación, baja automática, envía desde el dominio de la escuela. Al publicar un artículo, Claude arma el envío y el sifu lo aprueba | Gratis hasta 10.000 suscriptores (verificar en kit.com/pricing al crear la cuenta) |
| Dominio y DNS | En el registrador actual | DNS en Cloudflare; si conviene, el dominio también (al precio de costo) | Lo que ya se paga o menos |

**Decisión (2026-12-04): comentarios propios**, en D1, con aprobación desde el mail. No se usa Disqus.

**Comentarios: cuánto trabajo dan y por qué no Disqus.**
- Todo sistema de comentarios abierto necesita moderación: si no, llega spam. Para que sea casi nada de trabajo:
  - Turnstile frena a los robots.
  - Cada comentario nuevo le llega al sifu por mail con dos enlaces, **Aprobar** y **Rechazar**: un clic, sin entrar
    a ningún panel.
  - Hasta que lo aprueba, no se publica.
- **Disqus** se instala rápido, pero en el plan gratuito muestra publicidad elegida por ellos debajo de los artículos,
  agrega rastreo de terceros (aviso de cookies, privacidad) y hace más lenta la página. Los comentarios quedan en su
  servicio, y sacar la publicidad es pago.
- **Giscus** (gratis) exige que quien comenta tenga cuenta de GitHub: no sirve para este público.
- **Hyvor Talk y similares:** sin publicidad, pero pagos.
- **Alternativa mínima:** publicar con likes y sin comentarios, y sumarlos si la gente los pide. Los likes no
  necesitan moderación.

**Comentarios: que el contenido no sea un riesgo** (para el sifu, el sitio ni terceros).
- **Solo texto.** Se guarda tal cual y se muestra siempre escapado: nada de HTML ni markdown, así que un comentario no
  puede inyectar código en la página (XSS). Largo máximo de 2.000 caracteres; nombre de 60.
- **Enlaces:** no se convierten en enlaces clickeables. Si en el futuro se permiten, irán con
  `rel="nofollow ugc noopener"`. Un comentario con enlaces queda marcado para revisión.
- **El mail al sifu es de texto plano**, no HTML:
  - el comentario va citado como texto, sin enlaces ni imágenes que se carguen solas;
  - nunca adjuntos;
  - el asunto es fijo («Comentario nuevo en <título del artículo>»), no lo escribe quien comenta, así no se puede usar
    para engañar.
  Los únicos enlaces son los de la escuela.
- **Aprobar y Rechazar** son enlaces con un código firmado, de un solo uso, que vence a los 7 días. Abren una página
  de confirmación con un botón: los antivirus del correo, que abren los enlaces solos, no pueden aprobar nada. La
  acción también se puede hacer desde `/admin`, protegido por Access.
- **Datos personales:**
  - el mail de quien comenta nunca se muestra ni se manda a nadie;
  - la IP no se guarda (solo una huella temporal para el límite de pedidos);
  - el aviso de privacidad dice qué se guarda y cómo pedir que se borre.
- **Abuso:** Turnstile, máximo 3 comentarios por hora por persona, lista de palabras que bloquean el envío, y un
  interruptor en `/admin` para cerrar los comentarios de un artículo o de todo el sitio.
- **Administrar después** (desde `/admin`, protegido por Access):
  - ocultar un comentario publicado (vuelve a «pendiente»);
  - borrarlo definitivamente, con confirmación;
  - editar solo para quitar un dato personal, y queda registrado;
  - **bloquear a quien comenta**, por mail y por la huella temporal, con o sin borrar todo lo suyo;
  - ver y deshacer bloqueos;
  - buscar por artículo, persona, estado o texto;
  - cerrar los comentarios de un artículo o de todo el sitio.
  - Cada acción queda en un registro (quién, qué, cuándo). Las mismas acciones existen para los likes: borrar los de
    una persona o reiniciar un artículo.
  - Si alguien pide que se borren sus datos, se borra todo lo asociado a su mail en un paso.
- **Pruebas:** escape de HTML, enlaces, largo, código vencido o reutilizado, que el mail salga en texto plano, y que bloquear y borrar funcionen y queden registrados.

### Cómo funciona por dentro

```
                 ┌──────────────── Cloudflare (cuenta del sifu) ────────────────┐
 visitante ───►  │  Worker del sitio                                            │
                 │   ├─ páginas y artículos estáticos (no tocan base ni claves) │
                 │   ├─ /api/comentarios, /api/likes ──► D1 (SQL)               │
                 │   │        └─ Turnstile (anti-spam)                          │
                 │   └─ /admin ── protegido por Access (código por mail) ──► D1 │
                 │  Cron semanal ──► copia de D1 en R2                          │
                 └───────────────────────────────────────────────────────────────┘
 formulario de suscripción ──► Kit (lista y envíos)
 Claude + git (repositorio del sifu) ──► cada cambio publica una versión nueva
```

- **Worker:** el sitio entero es un solo proyecto. Astro genera las páginas al publicar. Las pocas rutas que
  necesitan servidor (`/api/*`, `/admin`) corren en el momento, en el centro de datos más cercano al visitante.
  Plan gratuito: 100.000 pedidos de servidor por día y 10 ms de CPU por pedido, de sobra para leer y guardar
  comentarios. Las páginas estáticas no cuentan.
- **D1:** base de datos SQL (SQLite). Tablas `comentarios` (artículo, nombre, mail, texto, fecha, estado) y `likes`
  (artículo, visitante, fecha). Se consulta con SQL común; se exporta con un comando.
- **Access:** antes de llegar a `/admin`, Cloudflare pide el mail y manda un código. Solo pasan los mails de la
  lista (el sifu, Carlos). El código del sitio no maneja contraseñas.
- **Turnstile:** la verificación anti-robots de Cloudflare, invisible para la mayoría de las personas.
- **R2:** almacenamiento de archivos, para las copias semanales y, si hace falta, imágenes grandes.
- **Más adelante, sin cambiar de stack:**
  - formulario de inscripción a seminarios;
  - aviso por mail al sifu cuando hay un comentario nuevo;
  - eventos cargados desde `/admin`;
  - búsqueda en el blog.

**Costo total:** el dominio. Se paga recién si se pasa de esos límites: Workers Paid USD 5 por mes; la lista, si pasa
de 10.000 personas.

**Lista de correo, por qué Kit:** MailerLite, la primera opción considerada, bajó en 2026 su plan gratuito a 250
suscriptores y 2.500 envíos al mes. Kit da 10.000 suscriptores gratis. Brevo no limita contactos pero sí 300 envíos
por día, con su marca en cada mail. Buttondown, 100 suscriptores. Con cualquiera, la lista se exporta en CSV cuando
se quiera.

**Comparado con lo de hoy:** hace todo lo que hace hoy, más:
- el blog traducido;
- RSS;
- la lista de correo;
- un sitio que sigue en pie aunque falle la parte de servidor;
- un solo proveedor y un solo panel (Cloudflare).

**Comparado con seguir en Firebase con cuentas nuevas:** también es gratis y deja hacer cosas del lado del servidor,
pero suma Google Cloud, Firebase y un alojamiento aparte, cada uno con su consola. Además repite la credencial
privada en el servidor, que es justamente lo que se rompió. Con D1 y Access no hay clave que se pueda vencer ni
filtrar.

Alternativas por si alguna no conviene:
- **Brevo** en vez de Kit: sin límite de contactos, 300 mails por día y su marca en cada envío.
- **Lista propia** en D1 + un servicio de envío (p. ej. Resend): los datos quedan en casa, pero hay que programar las
  bajas y cuidar que los mails no caigan en spam. Solo si un día hace falta algo que Kit no tenga.
- **Pages CMS**: si el sifu quiere un formulario web para escribir en vez de hacerlo con Claude. Es gratis y guarda
  en el mismo repositorio.

## Seguridad

- **Cuentas a nombre del sifu**, con su mail y **verificación en dos pasos** (Cloudflare, GitHub, Kit,
  registrador del dominio). Se agrega a Carlos como miembro con permisos, no se comparten contraseñas.
- **Sin secretos en el servidor** para entrar al panel: lo resuelve Cloudflare Access. El único secreto es la clave
  de Turnstile, guardada como variable del proyecto.
- **Repositorio privado** y despliegue solo desde la rama principal; cada cambio se ve antes en una dirección de
  prueba.
- **Copias:** el contenido vive en git. D1 se exporta automáticamente cada semana con una tarea programada gratuita
  (Cron Trigger) a R2.
- Formularios con Turnstile y límite de pedidos; comentarios con moderación previa.
- Aviso de privacidad para la lista y los comentarios (datos personales, Ley 18.331 de Uruguay).

## Etapas

### 0. Rescate (antes de todo, con o sin migración)
1. **Exportar todo Firestore** (artículos con borradores, comentarios, likes, usuarios) y **bajar el bucket de
   Storage**. Lo hace quien tenga acceso al proyecto `reino-da-mata-160a9`: Alexander o la cuenta de la escuela. Se
   hace desde la consola de Google Cloud (Firestore → Import/Export) o con
   `gcloud firestore export` + `gsutil cp -r`.
   - Ya hay una copia local: 29 publicados, traducciones y portadas en
     `~/Documents/respaldos/taichisun-articulos-2026-12-03.tar.gz`.
   - Falta: los borradores, lo editado después del 2026-11-12, los comentarios y los usuarios.
2. Si se quiere el blog de vuelta mientras tanto: que Alexander genere una clave nueva de la cuenta de servicio y
   la cargue en Vercel. Los registros de Vercel de una página `/blog/...` dicen exactamente qué falla.
3. Comparar la exportación con los 29 del monorepo e incorporar lo que falte, revisado por una persona.

### 1. Cuentas y decisiones (con el sifu)
- Crear las cuentas a su nombre, con verificación en dos pasos:
  - Cloudflare;
  - GitHub, o usar `suntaichiuy-gif` si es suya;
  - Kit.
- Darle acceso a Carlos en cada una.
- Confirmar dónde está registrado el dominio y quién lo controla.
- Avisar y coordinar con Alexander: producción hoy es su repositorio y su proyecto de Vercel.

### 2. El sitio nuevo (repositorio del sitio, rama propia)
- **Configuración:** `@astrojs/cloudflare`. Las páginas y el blog son estáticos; solo `/api/*` y `/admin` corren en
  el servidor. Se quitan `@astrojs/vercel`, `firebase`, `firebase-admin`, `src/lib/firebase`, `/dashboard` y la isla
  de login.
- **Blog:** se genera desde la colección de contenido. La fuente es el markdown del monorepo, que ya pasa por
  `pnpm export:taichisun`.
  - Se ajusta ese export para que vuelva a llevar los artículos.
  - Se reactivan sus traducciones aprobadas.
- **URLs:** se mantienen exactas. `/blog/<slug>` con la misma forma de hoy, incluidas mayúsculas y tildes
  (p. ej. `/blog/Introducción-a-Wuji`). Las 29 `legacyUrl` sirven de lista de control.
- **Etiquetas, paginación, sitemap del blog y `/novedades`:** estáticos. Se agrega **RSS** (`/blog/rss.xml`).
- **Comentarios y likes:**
  - tablas en D1;
  - `/api/comentarios` y `/api/likes`, con Turnstile y límite de pedidos;
  - se migra lo exportado de Firestore.
- **`/admin`** detrás de Cloudflare Access: moderar comentarios y ver los likes.
- **Suscripción:** el formulario embebido de Kit.
- **Redirecciones:** `/dashboard*` → `/admin`; lo que hoy tenga otra forma, a su equivalente.
- **Pruebas:** las de reglas (`tests/firestore-rules`) se reemplazan por pruebas de las funciones de servidor
  (permisos, validación, Turnstile).
- `npm run build` sin errores; `pnpm check` en el monorepo.

### 3. Flujo para publicar (lo que va a hacer el sifu)
1. Le cuenta a Claude el tema o le pasa el texto, con fotos si tiene. Claude arma el artículo
   (`/nuevo-articulo taichisun <tema>`), lo valida y le muestra cómo queda.
2. Con su OK, Claude lo sube. Cloudflare publica solo en uno o dos minutos.
3. Las traducciones siguen el flujo de siempre (`/traducir`, revisión, solo se publica lo aprobado).
4. Si el sifu quiere avisar a la lista, Claude prepara el envío en Kit con el enlace al artículo y él lo aprueba.
5. Moderar comentarios: entrar a `/admin` con el código que llega por mail.

Se escribe una guía corta en `docs/guias/` con estos pasos.

### 4. Pasar a producción
1. Desplegar en Cloudflare con su dirección de prueba y revisar todo ahí:
   - las páginas en los 4 idiomas;
   - las 29 URLs del blog;
   - comentarios y likes;
   - el formulario de suscripción;
   - `/admin`;
   - escritorio y teléfono (`/revisar-sitio`).
2. Pasar el DNS de `taichisun.com` y `www` a Cloudflare, en un horario tranquilo. Dejar el proyecto de Vercel
   intacto unos días para poder volver atrás.
3. Revisar Search Console: el sitemap nuevo y que no aparezcan 404.

### 5. Cierre
- Con la exportación verificada y el sitio nuevo andando unas semanas, coordinar con Alexander el apagado del
  proyecto de Vercel y de Firebase.
- Actualizar `docs/arquitectura.md`, `CLAUDE.md` de los dos repositorios y `docs/backlog.md`.

## Riesgos y cómo se cubren
- **Perder datos de Firestore:** la etapa 0 va primero; no se apaga nada sin la exportación revisada.
- **Romper URLs:** la lista de `legacyUrl` se compara con el sitio de prueba antes de tocar el DNS.
- **Spam en comentarios:** Turnstile, límite de pedidos y moderación previa.
- **El sifu sin Claude a mano:** el sitio sigue funcionando igual. Publicar es subir un archivo de texto, y se puede
  sumar Pages CMS como formulario.
- **Pasar los límites gratuitos:** Workers Paid (USD 5 por mes); para la lista, Brevo o el plan pago de Kit.
- **Cambios de precios de los proveedores** (como el de MailerLite en 2026): todo se puede exportar y nada depende
  de un solo servicio; se revisan los límites una vez por año.
