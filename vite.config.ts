import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Source entry is dev.html; the root index.html is the built, deployable site.
// `npm run build` builds dev.html into one file and copies it over index.html.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { target: 'es2020', chunkSizeWarningLimit: 4000, rollupOptions: { input: 'dev.html' } },
});
