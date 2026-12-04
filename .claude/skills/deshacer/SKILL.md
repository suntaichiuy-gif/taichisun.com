---
name: deshacer
description: Vuelve atrás el último cambio guardado (o uno que el sifu señale), sin borrar la historia. Usar cuando el sifu dice que algo quedó mal o quiere volver a como estaba. Uso - /deshacer [qué cambio]
---
# /deshacer

1. `git log --oneline -10` en la rama de trabajo. Mostrale los últimos cambios en palabras simples (fecha y
   mensaje) y confirmá cuál quiere deshacer. Si hay cambios sin guardar, preguntale si los descarta.
2. `git revert --no-edit <id>`: crea un cambio nuevo que deja todo como estaba antes. Nunca `git reset --hard`,
   `rebase` ni `push --force` (además están bloqueados).
3. Si el revert da conflicto: `git revert --abort`, decíselo en una frase y anotalo en `docs/para-carlos.md`.
4. `npm run build` sin errores; mostrale con `/ver-sitio` que volvió a como estaba.
5. Con su «sí», subí.
