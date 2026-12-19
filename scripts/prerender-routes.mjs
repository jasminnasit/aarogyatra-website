import fs from 'node:fs';
import path from 'node:path';
import { ROUTE_SEO_MAP } from '../src/utils/seoData.js';
import { renderSeoHtml } from '../server/utils/seoRenderer.js';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const templateHtml = fs.readFileSync(templatePath, 'utf-8');

let count = 0;
for (const urlPath of Object.keys(ROUTE_SEO_MAP)) {
  if (urlPath === '/') continue;
  const cleanDir = urlPath.replace(/^\/|\/$/g, '');
  const targetDir = path.join(distDir, cleanDir);
  fs.mkdirSync(targetDir, { recursive: true });
  const pageHtml = renderSeoHtml(templateHtml, urlPath);
  fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
  count += 1;
}

// Write 404.html fallback for static hosts
fs.writeFileSync(path.join(distDir, '404.html'), templateHtml, 'utf-8');

console.log(`Prerendered ${count} clean-URL route entry points (with JSON-LD + semantic HTML) + 404.html`);
