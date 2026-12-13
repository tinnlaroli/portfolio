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
      name: 'Geist',
      cssVariable: '--font-body',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-display',
      weights: ['500 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--font-code',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'Consolas', 'monospace'],
    },
  ],
});
