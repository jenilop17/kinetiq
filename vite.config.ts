import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Production base path.
 *  • GitHub Pages project site → `/kinetiq/` (default)
 *  • Root domain / Vercel / Netlify / custom domain → set VITE_BASE=/
 * Dev always runs from `/` so local URLs stay clean.
 * A fixed absolute base (not `./`) is required for the static per-route HTML files
 * generated after the build to reference the same hashed assets from nested paths.
 */
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawBase = (env.VITE_BASE || '/kinetiq/').trim();
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base: command === 'build' ? base : '/',
    plugins: [react()],
    server: {
      port: 5173,
    },
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 1500,
    },
  };
});
