import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dzvou.vercel.app',
  // Keep the addresses the site already uses, such as /projects/wizards.html
  build: { format: 'file' },
  compressHTML: false,
});
