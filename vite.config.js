import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Build output goes to dist/ (git-ignored); GitHub Actions deploys it (.github/workflows/deploy.yml).
export default defineConfig({
  plugins: [react()],
  base: './',
});
