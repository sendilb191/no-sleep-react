import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Browsers block module scripts and CORS-mode assets on file://, so the build
// emits a classic script (deferred) without type="module" / crossorigin.
const fileProtocolCompat = () => ({
  name: 'file-protocol-compat',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml(html) {
    return html
      .replace(/ type="module"/g, '')
      .replace(/ crossorigin/g, '')
      .replace(/<script ([^>]*)><\/script>/, '<script defer $1></script>');
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), fileProtocolCompat()],
  appType: 'spa',
  server: {
    open: true,
  },
  base: './',
  css: {
    devSourcemap: true,
  },
  build: {
    target: 'es2015',
    minify: 'esbuild',
    sourcemap: true,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
