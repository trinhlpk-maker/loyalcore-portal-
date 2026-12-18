import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' so the build works from any sub-path (GitHub Pages, a static bucket, opening dist/ via a server).
// assetsDir is renamed because the screens load their images from ./assets/* (public/assets).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { assetsDir: '_app', chunkSizeWarningLimit: 6000 },
});
