// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Host-agnostic: GitHub Pages project site by default, override for a root domain
// (e.g. SITE_URL=https://www.huurbaken.example BASE_PATH=/).
const site = process.env.SITE_URL ?? 'https://nirjharff2.github.io';
const base = process.env.BASE_PATH ?? '/huurbaken';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: {
    format: 'directory',
    // ~12 kB gzipped of CSS inlined per page: no render-blocking stylesheet request on first visit.
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
