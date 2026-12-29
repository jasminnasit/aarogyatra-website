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

  const bylineHtml = seo.blog
    ? `<p style="font-size:0.875rem;color:#475569">Published: <time datetime="${escapeHtml(seo.blog.datePublished)}">${escapeHtml(seo.blog.datePublished)}</time> · Last updated: <time datetime="${escapeHtml(seo.blog.dateModified)}">${escapeHtml(seo.blog.dateModified)}</time> · Reviewed by <a href="/about-us/">Dr. Dhyani Rathi (BHMS, MHA, FMC) &amp; Dr. Nensi Savani (BDS, MHA)</a></p>`
    : '';

  const sectionsHtml = (seo.sections || [])
    .map(
      (sec) =>
        `<section><h2>${escapeHtml(sec.heading)}</h2><ul>${sec.items
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul></section>`
    )
    .join('');

  const specCondHtml =
    seo.specialty && seo.specialty.conditions?.length > 0
      ? `<section><h2>Conditions &amp; Concerns Treated</h2><ul>${seo.specialty.conditions
          .map((c) => `<li>${escapeHtml(c)}</li>`)
          .join('')}</ul></section>`
      : '';

  const specProcHtml =
    seo.specialty && seo.specialty.procedures?.length > 0
      ? `<section><h2>Surgeries &amp; Procedures</h2><ul>${seo.specialty.procedures
          .map((p) => `<li>${escapeHtml(typeof p === 'string' ? p : p?.name || p?.title || '')}</li>`)
          .join('')}</ul></section>`
      : '';

  const specIncHtml =
    seo.specialty && seo.specialty.whatsIncluded?.length > 0
      ? `<section><h2>What Is Included in Your Package</h2><ul>${seo.specialty.whatsIncluded
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul></section>`
      : '';

  const faqHtml =
    seo.faqs && seo.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${seo.faqs
          .map((f) => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`)
          .join('')}</section>`
      : '';

  return `<div id="root">
      <div style="min-height:100vh;display:flex;flex-direction:column;background:#f8fafc">
        <div style="height:80px;border-bottom:1px solid #e2e8f0;background:#ffffff"></div>
        <main style="flex:1;max-width:80rem;width:100%;margin:0 auto;padding:5rem 2rem 3rem;font-family:Inter,system-ui,sans-serif;color:#0f172a;line-height:1.6">
          <p style="font-size:0.875rem;font-weight:700;color:#0f766e">Aarogyatra Global Care LLP</p>
          <h1 style="font-size:clamp(2rem,4vw,3.25rem);font-weight:800;line-height:1.15;margin:0.75rem 0 1rem">${escapeHtml(seo.h1)}</h1>
          ${bylineHtml}
          <p style="max-width:42rem">${escapeHtml(seo.intro)}</p>
          ${sectionsHtml}
          ${specCondHtml}
          ${specProcHtml}
          ${specIncHtml}
          ${faqHtml}
          <nav aria-label="Primary links">
            <a href="/">Home</a> |
            <a href="/treatments/">Treatments</a> |
            <a href="/hospitals-packages/">Hospitals &amp; Packages</a> |
            <a href="/patient-journey/">Patient Journey</a> |
            <a href="/blog/">Blog</a> |
            <a href="/medical-tourism-india-guide/">Medical Tourism Guide</a> |
            <a href="/why-international-patients-choose-india-for-medical-treatment/">Why Choose India</a> |
            <a href="/medical-treatment-cost-in-india-international-patients/">Treatment Cost Guide</a> |
            <a href="/medical-visa-for-india-international-patients/">Medical Visa Guide</a> |
            <a href="/faqs/">FAQs</a> |
            <a href="/about-us/">About Us</a> |
            <a href="/contact/">Contact</a>
          </nav>
          <footer>
            <p style="font-size:0.8rem;color:#475569">Aarogyatra Global Care LLP · LLPIN ACZ-7789 · Modasa, Sabarkantha, Gujarat, India · +91 74339 28339 · connect@aarogyatraglobalcare.com</p>
            <p style="font-size:0.75rem;color:#64748b">Canonical: ${escapeHtml(canonical)}</p>
          </footer>
        </main>
      </div>
    </div>`;
}

function replaceRootBlock(html, replacement) {
  const markerRe = /<!--ssr-root-start-->[\s\S]*?<!--ssr-root-end-->/;
  if (markerRe.test(html)) {
    return html.replace(markerRe, `<!--ssr-root-start-->${replacement}<!--ssr-root-end-->`);
  }
  return html.replace(/<div id="root">[\s\S]*?<\/div>/, replacement);
}

export function renderSeoHtml(templateHtml, pathname = '/') {
  const normalized = normalizeSeoPath(pathname);
  const seo = getSeoForPath(normalized) || getSeoForPath('/');
  if (!seo) return templateHtml;

  const canonical = `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.description);
  const safeCanonical = escapeHtml(canonical);
  const safeImage = escapeHtml(seo.image || `${SITE_URL}/og-image.jpg`);
  const safeImageAlt = escapeHtml(seo.imageAlt || seo.title);
  const safeImageType = escapeHtml(seo.imageType || 'image/jpeg');
  const safeOgType = escapeHtml(seo.ogType || 'website');
  const safeRobots = escapeHtml(
    seo.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${safeTitle}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${safeRobots}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${safeCanonical}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${safeOgType}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${safeCanonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${safeImage}" />`)
    .replace(/<meta property="og:image:type" content="[^"]*"\s*\/>/, `<meta property="og:image:type" content="${safeImageType}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${safeImageAlt}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${safeCanonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${safeImage}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${safeImageAlt}" />`);

  // Update OG image dimensions accurately per route (remove stale 1200x630 when dimensions differ or are unknown)
  html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*"\s*\/>/g, '');
  if (seo.imageWidth && seo.imageHeight) {
    html = html.replace(
      `<meta property="og:image" content="${safeImage}" />`,
      `<meta property="og:image" content="${safeImage}" />\n    <meta property="og:image:width" content="${seo.imageWidth}" />\n    <meta property="og:image:height" content="${seo.imageHeight}" />`
    );
  }

  // Strip any previously injected article:* meta or route-jsonld (safe if renderSeoHtml is called twice)
  html = html
    .replace(/\s*<meta property="article:(published_time|modified_time)" content="[^"]*"\s*\/>/g, '')
    .replace(/\s*<script id="route-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

  // Inject article publication/modification meta for blog posts
  if (seo.blog) {
    const articleMeta = [
      `    <meta property="article:published_time" content="${escapeHtml(seo.blog.datePublished)}" />`,
      `    <meta property="article:modified_time" content="${escapeHtml(seo.blog.dateModified)}" />`
    ].join('\n');
    html = html.replace('</head>', `${articleMeta}\n  </head>`);
  }

  // Strip <meta http-equiv="X-Frame-Options"> when present (sent via HTTP header by Express)
  html = html.replace(/\s*<meta http-equiv="X-Frame-Options"[^>]*\/>/i, '');

  // Update per-route hreflang tags (omit on /admin/)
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

  // Strip global Organization/WebSite JSON-LD on private /admin/ route
  if (seo.page === 'admin') {
    html = html.replace(/\s*<script id="global-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  }

  // Inject page-specific JSON-LD structured data for AEO/GEO
  const routeLd = buildStructuredData(normalized);
  if (routeLd) {
    const ldScript = `    <script id="route-jsonld" type="application/ld+json">${JSON.stringify(routeLd)}</script>\n  </head>`;
    html = html.replace('</head>', ldScript);
  }

  // Replace root shell with rich semantic crawler content (React replaces on client mount)
  html = replaceRootBlock(html, buildCrawlerFallbackHtml(seo, canonical));

  return html;
}
