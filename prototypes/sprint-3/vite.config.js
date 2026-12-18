import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works from any sub-path (GitHub Pages, a static bucket, opening dist/ locally via a server).
// assetsDir is renamed because the screens load their images from ./assets/* (public/assets).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsDir: '_app', chunkSizeWarningLimit: 6000 },
});
