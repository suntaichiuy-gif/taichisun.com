// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import alpinejs from '@astrojs/alpinejs';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.taichisun.com',
  // Sitio estático: todo se genera en el build y se sirve desde Cloudflare (docs/migracion/plan-cloudflare.md).
  // `format: 'file'` → /clases.html servido como /clases, sin barra final (las URLs de siempre).
  output: 'static',
  build: { format: 'file' },
  // Las cuatro páginas cortas del estilo pasaron a ser secciones de una sola (docs/diseno/estructura-del-sitio.md).
  redirects: {
    '/blog/tag': '/blog',
    '/caracteristicas': '/sun-taiji-quan',
    '/historia': '/sun-taiji-quan#historia',
    '/principios': '/sun-taiji-quan#principios',
    '/beneficios': '/sun-taiji-quan#beneficios',
    '/pt/caracteristicas': '/pt/sun-taiji-quan',
    '/pt/historia': '/pt/sun-taiji-quan#historia',
    '/pt/principios': '/pt/sun-taiji-quan#principios',
    '/pt/beneficios': '/pt/sun-taiji-quan#beneficios',
    '/fr/caracteristiques': '/fr/sun-taiji-quan',
    '/fr/histoire': '/fr/sun-taiji-quan#historia',
    '/fr/principes': '/fr/sun-taiji-quan#principios',
    '/fr/bienfaits': '/fr/sun-taiji-quan#beneficios',
    '/en/features': '/en/sun-taiji-quan',
    '/en/history': '/en/sun-taiji-quan#historia',
    '/en/principles': '/en/sun-taiji-quan#principios',
    '/en/benefits': '/en/sun-taiji-quan#beneficios',
  },
  integrations: [
    tailwind(),
    alpinejs(),
    react(),
    sitemap({
      filter: (page) => !page.includes('/blog/tag/') && !page.includes('/blog/page/'),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://www.taichisun.com/') {
          item.priority = 1.0;
          item.changefreq = /** @type {any} */ ('weekly');
        }
        else if (item.url.match(/\/(quienes-somos|clases|contacto|blog)\/?$/)) {
          item.priority = 0.9;
          item.changefreq = /** @type {any} */ ('monthly');
        }
        return item;
      }
    }),
    icon()
  ],
  vite: {
    optimizeDeps: {
      include: ['swiper']
    }
  }
});