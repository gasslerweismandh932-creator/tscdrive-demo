import { defineConfig } from 'astro/config';
import siteData from './src/data/site.json' with { type: 'json' };

const rawBase = (process.env.TSCDRIVE_BASE_PATH || '/').trim();
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const site = (process.env.TSCDRIVE_SITE_URL || siteData.siteUrl).trim();

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  server: {
    host: '127.0.0.1',
    port: 4321,
  },
  preview: {
    host: '127.0.0.1',
    port: 4321,
  },
});
