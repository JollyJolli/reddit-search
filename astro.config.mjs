import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rs.formen.cc',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !/\/(privacy|terms)\/?$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
