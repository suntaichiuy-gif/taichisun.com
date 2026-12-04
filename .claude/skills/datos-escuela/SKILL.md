---
name: datos-escuela
description: Cambia los datos de la escuela que aparecen en todo el sitio - horario de clases, dirección, WhatsApp, redes sociales. Usar cuando el sifu dice que cambió el horario, el lugar o un contacto. Uso - /datos-escuela [qué cambió]
---
# /datos-escuela

Todos estos datos están en **un solo archivo**, `src/data/escuela.ts`, y de ahí salen la portada, Clases,
Contacto y el pie de todas las páginas, en los cuatro idiomas. No se cambian en ningún otro lado.

| Dato | Dónde, en `escuela.ts` |
|---|---|
| WhatsApp | `WHATSAPP_NUMERO` (formato `+598…`, sin espacios) |
| Horario | `horario()` (hora de cada día) y `DIAS` (nombre del día en es, pt, fr y en) |
| Dirección | `DIRECCION` (`calle`, `ciudad`); el mapa: `MAPA_EMBED` y `MAPA_LINK` |
| Redes | `REDES` (`nombre`, `href`, `icono`: clase de Font Awesome, p. ej. `fa-brands fa-tiktok`) |

1. Leé el archivo y decile al sifu cómo está hoy el dato que quiere cambiar. Confirmá el valor nuevo exacto
   (días y horas, número completo, dirección completa).
2. Cambiá solo ese dato. Si el horario suma un día que no está en `DIAS`, agregalo con su nombre en los cuatro
   idiomas (p. ej. sábado: «Sábado», «Sábado», «Samedi», «Saturday») y usalo en `horario()`.
3. Si es la dirección: el mapa no se actualiza solo. Pedile al sifu el enlace de Google Maps del lugar nuevo, o
   anotá en `docs/para-carlos.md` que falta actualizar el mapa.
4. Buscá el dato viejo en todo el sitio (`grep -rn "<dato viejo>" src`): si aparece escrito a mano en otro lado,
   avisale y cambialo también.
5. `npm run build` sin errores. Mostrale `/clases` y el pie con `/ver-sitio`.
6. Con su «sí»: guardá (`Datos de la escuela: <qué cambió>`) y subí.
