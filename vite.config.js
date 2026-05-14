import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages (user site): publish from /docs on main — keeps repo root for source.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
