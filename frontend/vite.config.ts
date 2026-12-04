import { readFileSync } from 'node:fs';
import { env } from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { DICTIONARIES, LOCALES } from './src/i18n';
import { getPageMetadata } from './src/pageMetadata';
import { INDEXABLE_PATHS, type Page } from './src/routes';

const siteUrl = env.SITE_URL ? new URL(env.SITE_URL) : undefined;
if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.href !== siteUrl.origin + '/')) {
  throw new Error('SITE_URL must be the public HTTPS site origin without a path.');
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function pageHtml(template: string, page: Page) {
  const meta = getPageMetadata(DICTIONARIES.en, page);
  const head = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  ];
  if (page === 'notFound') {
    head.push('<meta name="robots" content="noindex" />');
  } else {
    head.push(
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Ehsan Bali" />',
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    );
    if (siteUrl) {
      const imageUrl = escapeHtml(new URL('/social-preview.png', siteUrl).href);
      const canonical = escapeHtml(new URL(INDEXABLE_PATHS[page], siteUrl).href);
      head.push(
        `<link rel="canonical" href="${canonical}" />`,
        `<meta property="og:url" content="${canonical}" />`,
        `<meta property="og:image" content="${imageUrl}" />`,
        '<meta property="og:image:type" content="image/png" />',
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt" content="Ehsan Bali portfolio with the cobalt EB monogram" />',
        `<meta name="twitter:image" content="${imageUrl}" />`,
        '<meta name="twitter:image:alt" content="Ehsan Bali portfolio with the cobalt EB monogram" />',
      );
    }
  }
  return template.replace(
    /<!-- page-metadata-start -->[\s\S]*?<!-- page-metadata-end -->/,
    () => head.join('\n    '),
  );
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-boot-subtitle',
      transformIndexHtml(html) {
        const subtitles = LOCALES.map((locale) =>
          `<span lang="${locale}">${escapeHtml(DICTIONARIES[locale].bootSubtitle)}</span>`,
        );
        return html.replace('<!-- boot-subtitle -->', () => subtitles.join(''));
      },
    },
    {
      name: 'portfolio-pages',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_, bundle) {
          const home = bundle['index.html'];
          if (home?.type !== 'asset') this.error('Could not find the generated portfolio HTML.');
          const template = home.source.toString();
          home.source = pageHtml(template, 'home');
          this.emitFile({ type: 'asset', fileName: 'contact/index.html', source: pageHtml(template, 'contact') });
          this.emitFile({ type: 'asset', fileName: '404.html', source: pageHtml(template, 'notFound') });

          if (!siteUrl) return;
          const urls = Object.values(INDEXABLE_PATHS).map((path) => {
            const location = escapeHtml(new URL(path, siteUrl).href);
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
          const robots = readFileSync(new URL('./public/robots.txt', import.meta.url), 'utf8').trimEnd();
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `${robots}\n\nSitemap: ${new URL('/sitemap.xml', siteUrl).href}\n`,
          });
        },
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
