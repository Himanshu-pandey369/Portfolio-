import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const PUBLIC_ROUTES = ['/', '/projects/nexusmind', '/projects/ai-safe'];

function seoFilesPlugin(siteUrl: string): Plugin {
  const normalizedUrl = siteUrl.trim().replace(/\/+$/, '');

  return {
    name: 'portfolio-seo-files',
    generateBundle() {
      if (!normalizedUrl) {
        return;
      }

      const urlEntries = PUBLIC_ROUTES.map(
        (route) => `  <url>\n    <loc>${normalizedUrl}${route}</loc>\n  </url>`
      ).join('\n');

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${normalizedUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = env.VITE_SITE_URL || '';

  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin(siteUrl)],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});