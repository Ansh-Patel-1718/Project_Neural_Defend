// Copies the single-file build (dist/dev.html) to the repo root as index.html,
// so GitHub Pages (Deploy from branch → main → / root) serves the latest build.
import { copyFileSync, existsSync } from 'node:fs';
if (!existsSync('dist/dev.html')) {
  console.error('dist/dev.html not found. Run "vite build" first.');
  process.exit(1);
}
copyFileSync('dist/dev.html', 'index.html');
console.log('Copied dist/dev.html -> index.html');
