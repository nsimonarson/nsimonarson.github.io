import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // site: 'https://nsimonarson.github.io',
  site: 'https://www.studiofreunde.de',
  // Astro 7 changed the default to 'jsx', which drops whitespace between inline elements.
  // Keep the Astro 5 behaviour so the rendered pages stay the same.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: { entrypoint: 'astro/assets/services/noop' },
  },
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
      fallbackType: 'rewrite',
    },
    fallback: {
      en: 'de',
    },
  },
});
