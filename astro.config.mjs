import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

// IMPORTANT: set this to your real deployed URL.
// When you connect the subdomain, change it to:
//   https://yuveda.yubhiantechnologies.in
// The sitemap and canonical/OG tags are all generated from this value.
export default defineConfig({
  site: 'https://yuveda.yubhiantechnologies.in',
  integrations: [sitemap()],
  output: "hybrid",
  adapter: cloudflare()
});