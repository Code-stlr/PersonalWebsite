import { env } from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { CONTACT_PATH } from './src/routes';

const siteUrl = env.SITE_URL ? new URL(env.SITE_URL) : undefined;
if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.href !== siteUrl.origin + '/')) {
  throw new Error('SITE_URL must be the public HTTPS site origin without a path.');
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-sitemap',
      apply: 'build',
      generateBundle() {
        if (!siteUrl) return;
        const urls = ['/', CONTACT_PATH].map((path) => {
          const location = new URL(path, siteUrl).href.replaceAll('&', '&amp;');
          return `  <url><loc>${location}</loc></url>\n`;
        });
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            urls.join('') +
            '</urlset>\n',
        });
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion', 'lenis'],
          'vendor-three': ['three'],
        },
      },
    },
  },
  server: {
    proxy: {
      '/api': {
        target: env.LOCAL_API_PROXY_TARGET ?? 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
