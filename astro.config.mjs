import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://klichuceratops-lab.github.io',
  base: '/forma-studio',
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
  server: {
    host: '0.0.0.0',
    port: 4321,
  },
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
    },
  },
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
});
