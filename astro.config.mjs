// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// Public site URL. Update to https://yasserghallab.com once the custom
// domain is attached in Cloudflare Pages. Used for canonical URLs, sitemap,
// hreflang and Open Graph tags.
const SITE = process.env.SITE_URL || 'https://yasserghallab.pages.dev';

export default defineConfig({
  site: SITE,
  output: 'server',
  adapter: cloudflare({
    platformProxy: { enabled: true },
    imageService: 'compile',
  }),
  integrations: [
    sitemap({
      // Keep admin/api out of the public sitemap.
      filter: (page) => !/\/(admin|api)(\/|$)/.test(page),
      // Emit hreflang alternates for the English/Arabic pair.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ar: 'ar' },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
  vite: {
    build: { cssMinify: 'lightningcss' },
  },
});
