import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures all assets resolve correctly on GitHub Pages
// whether hosted at root or under a repository subpath (/repo-name/).
export default defineConfig({
  plugins: [react()],
  base: '/mohamed-mariam/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          animation: ['gsap', 'lenis'],
        },
      },
    },
  },
});
