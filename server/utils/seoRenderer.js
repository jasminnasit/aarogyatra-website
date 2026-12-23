import {
  HREFLANG_REGIONS,
  SITE_URL,
  buildStructuredData,
  getSeoForPath,
  normalizeSeoPath
} from '../../src/utils/seoData.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildCrawlerFallbackHtml(seo, canonical) {
  if (seo.page === 'admin') {
    return `<div id="root"><main style="padding:2rem;font-family:Inter,system-ui,sans-serif"><h1>Admin Console</h1></main></div>`;
  }

  const faqHtml =
    seo.faqs && seo.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${seo.faqs
          .map((f) => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`)
          .join('')}</section>`
      : '';

  const procHtml =
    seo.specialty && seo.specialty.procedures?.length > 0
      ? `<section><h2>Procedures &amp; Treatments</h2><ul>${seo.specialty.procedures
          .slice(0, 12)
          .map((p) => `<li>${escapeHtml(typeof p === 'string' ? p : p?.name || p?.title || '')}</li>`)
          .join('')}</ul></section>`
      : '';

  return `<div id="root">
      <main style="max-width:960px;margin:0 auto;padding:2rem 1.25rem;font-family:Inter,system-ui,sans-serif;color:#0f172a">
        <p style="font-size:0.875rem;font-weight:700;color:#0f766e">Aarogyatra Global Care LLP</p>
        <h1>${escapeHtml(seo.h1)}</h1>
        <p>${escapeHtml(seo.intro)}</p>
        ${procHtml}
        ${faqHtml}
        <nav aria-label="Primary links">
          <a href="/">Home</a> |
          <a href="/treatments/">Treatments</a> |
          <a href="/blog/">Blog</a> |
          <a href="/medical-tourism-india-guide/">Medical Tourism Guide</a> |
          <a href="/why-international-patients-choose-india-for-medical-treatment/">Why Choose India</a> |
          <a href="/medical-treatment-cost-in-india-international-patients/">Treatment Cost Guide</a> |
          <a href="/medical-visa-for-india-international-patients/">Medical Visa Guide</a> |
          <a href="/faqs/">FAQs</a> |
          <a href="/contact/">Contact</a>
        </nav>
        <p style="font-size:0.75rem;color:#64748b">Canonical: ${escapeHtml(canonical)}</p>
      </main>
    </div>`;
}

export function renderSeoHtml(templateHtml, pathname = '/') {
  const normalized = normalizeSeoPath(pathname);
  const seo = getSeoForPath(normalized) || getSeoForPath('/');
  if (!seo) return templateHtml;

  const canonical = `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.description);
  const safeCanonical = escapeHtml(canonical);
  const safeImage = escapeHtml(seo.image || `${SITE_URL}/logo.png`);
  const safeRobots = escapeHtml(seo.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${safeTitle}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${safeRobots}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${safeCanonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${safeCanonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${safeImage}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${safeCanonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${safeImage}" />`);

  // Strip the <meta http-equiv="X-Frame-Options"> from HTML when served by Express (sent via HTTP header instead!)
  html = html.replace(/\s*<meta http-equiv="X-Frame-Options"[^>]*\/>/i, '');

  // Update per-route hreflang tags
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/>/g, '');
  if (seo.page !== 'admin') {
    const hreflangTags = HREFLANG_REGIONS.map(
      (lang) => `    <link rel="alternate" hreflang="${lang}" href="${safeCanonical}" />`
    ).join('\n');
    html = html.replace(
      `<link rel="canonical" href="${safeCanonical}" />`,
      `<link rel="canonical" href="${safeCanonical}" />\n${hreflangTags}`
    );
  }

  // Inject page-specific JSON-LD structured data for AEO/GEO
  const routeLd = buildStructuredData(normalized);
  if (routeLd) {
    const ldScript = `    <script id="route-jsonld" type="application/ld+json">${JSON.stringify(routeLd)}</script>\n  </head>`;
    html = html.replace('</head>', ldScript);
  }

  // Replace root shell with rich semantic crawler content (React hydrates/replaces on client)
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script type="module")/, `${buildCrawlerFallbackHtml(seo, canonical)}\n    `);

  return html;
}
