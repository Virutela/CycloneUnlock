import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'android-brands': resolve(__dirname, 'android-brands.html'),
        'iphone-models': resolve(__dirname, 'iphone-models.html'),
        terms: resolve(__dirname, 'terms.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        cancellation: resolve(__dirname, 'cancellation.html'),
        refund: resolve(__dirname, 'refund.html'),
      },
      output: {
        manualChunks: {
          vendor: ['script.js', 'models.js'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  optimizeDeps: {
    include: ['script.js', 'models.js'],
  },
});