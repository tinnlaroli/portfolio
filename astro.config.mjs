import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://tinnlaroli.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { assets: '_astro', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true },
  image: { responsiveStyles: false },
  markdown: {
    // Resaltado con tema claro y oscuro: global.css elige uno según data-theme.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' }, defaultColor: false, wrap: true },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Nunito Sans',
      cssVariable: '--font-body',
      weights: ['400 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'DM Serif Display',
      cssVariable: '--font-display',
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
});
