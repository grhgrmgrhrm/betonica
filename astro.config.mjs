import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Временно GitHub Pages (project site): base /betonica/, canonical на github.io.
  // При подключении своего домена: убрать base, site -> https://домен,
  // siteConfig.domain -> https://домен, public/CNAME с доменом.
  site: 'https://grhgrmgrhrm.github.io',
  base: '/betonica/',
  integrations: [sitemap()],
});
