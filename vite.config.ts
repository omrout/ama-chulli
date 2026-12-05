import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function spa404FallbackPlugin() {
  return {
    name: 'spa-404-fallback',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      const indexFile = resolve(distDir, 'index.html');
      const notFoundFile = resolve(distDir, '404.html');
      if (existsSync(indexFile)) {
        copyFileSync(indexFile, notFoundFile);
      }
    },
  };
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ama-chulli/' : '/',
  plugins: [react(), tailwindcss(), spa404FallbackPlugin()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
}));
