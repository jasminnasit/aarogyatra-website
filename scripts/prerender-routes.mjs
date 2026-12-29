import fs from 'node:fs';
import path from 'node:path';
import { ROUTE_SEO_MAP } from '../src/utils/seoData.js';
import { renderSeoHtml } from '../server/utils/seoRenderer.js';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const rawTemplateHtml = fs.readFileSync(templatePath, 'utf-8');

let count = 0;
for (const urlPath of Object.keys(ROUTE_SEO_MAP)) {
  const pageHtml = renderSeoHtml(rawTemplateHtml, urlPath);
  if (urlPath === '/') {
    fs.writeFileSync(templatePath, pageHtml, 'utf-8');
  } else {
    const cleanDir = urlPath.replace(/^\/|\/$/g, '');
    const targetDir = path.join(distDir, cleanDir);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
  }
  count += 1;
}

// Write a clean noindex 404.html fallback for static hosts
const notFoundHtml = rawTemplateHtml
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | Aarogyatra Global Care</title>')
  .replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, follow" />'
  )
  .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/>/, '')
  .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/>/g, '')
  .replace(/\s*<script id="global-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
  .replace(
    /<!--ssr-root-start-->[\s\S]*?<!--ssr-root-end-->/,
    `<!--ssr-root-start--><div id="root"><main style="max-width:720px;margin:0 auto;padding:4rem 1.25rem;font-family:Inter,system-ui,sans-serif;text-align:center"><h1>Page Not Found</h1><p>The page you requested could not be found.</p><nav aria-label="Recovery links"><a href="/">Home</a> | <a href="/treatments/">Treatments</a> | <a href="/blog/">Blog</a> | <a href="/contact/">Contact</a></nav></main></div><!--ssr-root-end-->`
  );
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

console.log(`Prerendered ${count} clean-URL routes (including /, JSON-LD, semantic HTML) + noindex 404.html`);
