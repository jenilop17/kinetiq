import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base in production builds keeps asset URLs working whether the site is
// served from a domain root (Vercel, Netlify, custom domain) or a sub-path
// (GitHub Pages project site: https://<user>.github.io/<repo>/).
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
  },
}));
