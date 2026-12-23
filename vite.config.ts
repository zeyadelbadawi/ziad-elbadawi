import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import fs from 'node:fs';
import path from 'path';
import { viteSourceLocator } from '@metagptx/vite-plugin-source-locator';
import { atoms } from '@metagptx/web-sdk/plugins';
import { vitePrerenderPlugin } from 'vite-prerender-plugin';
import Sitemap from 'vite-plugin-sitemap';
import { getBlogRoutes, hasBlogContent } from './prerender/blog-routes.js';
import { getSitemapLastmod } from './prerender/blog-sitemap.js';

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

process.env.VITE_APP_TITLE ??= process.env.OVERVIEW_TITLE ?? 'Ziad Elbadawi, Full-Stack Developer';
process.env.VITE_APP_DESCRIPTION ??= process.env.OVERVIEW_DESCRIPTION ?? 'Full-stack developer in Egypt. I build web platforms, online stores and WordPress plugins end to end, from the database to the server they run on. See the live work.';
process.env.VITE_APP_TITLE = escapeHtmlAttr(process.env.VITE_APP_TITLE);
process.env.VITE_APP_DESCRIPTION = escapeHtmlAttr(process.env.VITE_APP_DESCRIPTION);
// Canonical address, used for social cards, the sitemap and structured data.
process.env.VITE_SITE_URL = (process.env.VITE_SITE_URL ?? 'https://ziad-elbadawi.vercel.app').replace(/\/+$/, '');
process.env.VITE_APP_LOGO_URL ??= process.env.OVERVIEW_LOGO_URL ?? '/favicon.svg';
function ensureBuildOutDir() {
  let outDir = path.resolve(__dirname, 'dist');

  return {
    name: 'ensure-build-out-dir',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      fs.mkdirSync(outDir, { recursive: true });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const blogPrerenderRoutes = command === 'build' && hasBlogContent() ? getBlogRoutes() : [];

  return {
    plugins: [
      // Atoms editor tooling: only useful while editing, so it stays out of production.
      ...(command === 'serve'
        ? [
            viteSourceLocator({
              prefix: 'mgx', // Prefix used to identify source locations; do not change.
            }),
            atoms(),
          ]
        : []),
      react(),
      ensureBuildOutDir(),
      Sitemap({
        hostname: process.env.VITE_SITE_URL,
        lastmod: getSitemapLastmod(),
        readable: true,
        generateRobotsTxt: true,
        exclude: ['/404'],
      }),
      vitePrerenderPlugin({
        renderTarget: '#root',
        prerenderScript: path.resolve(__dirname, 'prerender/pages.js'),
        additionalPrerenderRoutes: blogPrerenderRoutes,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: '0.0.0.0', // Listen on all network interfaces.
      port: parseInt(process.env.VITE_PORT || '3000'),
      proxy: {
        '/api': {
          target: `http://localhost:${process.env.BACKEND_PORT || '8000'}`,
          changeOrigin: true,
        },
      },
      watch: { usePolling: true, interval: 600 },
    },
    build: {
      assetsDir: 'static',
      rollupOptions: {
        output: {
          // Only React is shared. Keeping the prerender script out of the entry
          // chunk stops react-dom/server from being shipped to visitors.
          manualChunks: (id: string) =>
            /node_modules\/(react|react-dom|scheduler)\//.test(id) && !id.includes('server')
              ? 'react'
              : undefined,
        },
      },
    },
  };
});
