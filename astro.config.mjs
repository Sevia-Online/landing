import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sevia.io',
  output: 'static',
  build: {
    format: 'file',
  },
});
