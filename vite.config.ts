import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/config/site';
import { tDefault } from './src/i18n';

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Fills the `%SITE_*%` placeholders in index.html from src/config/site.ts,
 * in the default language. The prerender step rewrites them per language.
 */
function siteMetadata() {
  return {
    name: 'site-metadata',
    transformIndexHtml(html: string) {
      return html
        .replaceAll('%SITE_NAME%', escapeHtml(tDefault(site.name)))
        .replaceAll('%SITE_DESCRIPTION%', escapeHtml(tDefault(site.description)));
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMetadata()],
  base: './',
  build: {
    // GitHub Pages can cache an older HTML document across deployments. Keep
    // its entry URLs valid; prerender adds a revision query to fresh documents.
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/portfolio.js',
        assetFileNames: asset => asset.names.some(name => name.endsWith('.css'))
          ? 'assets/portfolio.css'
          : 'assets/[name]-[hash][extname]',
      },
    },
  },
});
