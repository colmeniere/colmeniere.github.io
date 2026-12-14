import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import optimizeImages from './scripts/optimize-images.mjs';

export default defineConfig({
  site: 'https://lacolmenacia.com',
  integrations: [mdx(), optimizeImages()],
  // Dirección antigua de la página de Laura: se redirige a la nueva.
  redirects: {
    '/laura-lopez-barrera': '/laura-barrera/',
    '/en/laura-lopez-barrera': '/en/laura-barrera/',
  },
});
