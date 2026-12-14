import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.PUBLIC_BASE_PATH || '/',
  site: process.env.PUBLIC_SITE_URL ? new URL(process.env.PUBLIC_SITE_URL).origin : undefined,
  outDir: process.env.DEPLOY_OUT_DIR || './dist',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  server: { port: 4321, host: '127.0.0.1' },
});
