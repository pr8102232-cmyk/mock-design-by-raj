import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages at https://pr8102232-cmyk.github.io/mock-design-by-raj/
export default defineConfig({
  base: '/mock-design-by-raj/',
  plugins: [react()],
});
