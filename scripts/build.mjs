// Builds the app into dist/: the page, its styles and fonts, and one bundled
// script with the Claude API client inside. dist/ is the whole app; put it on
// any static host, or open it with `npm run dev`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

await build({
  entryPoints: [path.join(src, 'app.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  legalComments: 'linked',
  outfile: path.join(dist, 'app.js'),
  logLevel: 'warning',
});

for (const f of ['index.html', 'app.css', 'logo.svg', 'favicon.svg']) fs.copyFileSync(path.join(src, f), path.join(dist, f));
fs.cpSync(path.join(src, 'fonts'), path.join(dist, 'fonts'), { recursive: true });

const size = fs.statSync(path.join(dist, 'app.js')).size;
console.log(`Built dist/ (app.js is ${(size / 1024).toFixed(0)} KB).`);
