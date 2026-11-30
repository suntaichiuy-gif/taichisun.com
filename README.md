# taichisun.com — Escuela Sun Taiji Quan Uruguay

Sitio de la escuela de Sifu Jorge Quiñones: páginas institucionales, linaje, clases, contacto y blog con panel de
administración. Astro (modo servidor) + Vercel + Firebase, islas React y Tailwind. Español, con traducciones al
portugués, francés e inglés de las páginas y biografías (`/pt`, `/fr`, `/en`).

```sh
npm install
npm run dev                 # contra el Firebase configurado en .env
npm run emuladores          # o, sin tocar el Firebase real: emuladores…
npm run emuladores:seed     # …datos de prueba…
npm run dev:emuladores      # …y el sitio contra ellos (docs/emuladores.md)
npm run build
```

Documentación: `CLAUDE.md` (resumen para personas y agentes), `docs/sistema-de-diseno.md`, `docs/emuladores.md`,
`docs/ADMIN-SETUP.md`, `docs/plan-traducciones-articulos.md`.

Sitio original de Alexander Silvera; historial completo conservado.
