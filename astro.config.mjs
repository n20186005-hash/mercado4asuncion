import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL || 'https://mercado4asuncion.com';

// Cloudflare Workers Assets sirve la salida estática de ./dist.
export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: site ? [sitemap({filter: (page) => !/\/404(?:\.html|\/)?$/.test(new URL(page).pathname)})] : [],
});
