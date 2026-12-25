// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// Which letters each font file holds, so that a browser loads only the files a page needs.
const LATIN = /** @type {const} */ (['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2212']);
const MORE_LATIN = /** @type {const} */ (['U+0100-0130', 'U+0132-0151', 'U+0154-02BA', 'U+1E00-1E9F']);
const ARABIC = /** @type {const} */ (['U+0600-06FF', 'U+200C-200E', 'U+FB50-FDFF', 'U+FE70-FEFC']);
const KUMBH = '@fontsource-variable/kumbh-sans/files/kumbh-sans';

export default defineConfig({
  site: 'https://unknownyahia.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: false },
  // Nothing is loaded from any other address: no trackers, no outside fonts, no outside scripts.
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Kumbh Sans',
      cssVariable: '--font-text',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { src: [`${KUMBH}-latin-wght-normal.woff2`], weight: '100 900', style: 'normal', unicodeRange: [...LATIN] },
          { src: [`${KUMBH}-latin-ext-wght-normal.woff2`], weight: '100 900', style: 'normal', unicodeRange: [...MORE_LATIN] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Amiri',
      cssVariable: '--font-verse',
      fallbacks: ['serif'],
      optimizedFallbacks: false,
      options: {
        variants: [{ src: ['@fontsource/amiri/files/amiri-arabic-400-normal.woff2'], weight: 400, style: 'normal', unicodeRange: [...ARABIC] }],
      },
    },
  ],
});
