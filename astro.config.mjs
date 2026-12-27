import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// To serve from a different address (for example mccpas.github.io), set SITE_URL and BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL || 'https://andrewvijaykumar123.github.io',
  base: process.env.BASE_PATH ?? '/MCC_PAS',
  build: { format: 'file' },
  // The minifier folds animation-timeline into the animation shorthand, which browsers reject.
  vite: { build: { cssMinify: false, target: 'es2019' } },
  integrations: [sitemap()],
});
