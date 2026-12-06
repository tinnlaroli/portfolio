import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tinnlaroli.dev',
  output: 'static',
  build: { assets: '_astro' },
});
