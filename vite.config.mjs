import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, strictPort: true, host: 'localhost' },
  build: { outDir: 'build' },
  test: { include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'], environment: 'jsdom', setupFiles: ['./src/setupTests.js'], globals: true },
});
