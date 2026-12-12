import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import optimizeImages from './scripts/optimize-images.mjs';

export default defineConfig({
  site: 'https://lacolmenacia.com',
  integrations: [mdx(), optimizeImages()],
});
