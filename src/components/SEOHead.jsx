import { useEffect } from 'react';
import { getPathForRoute, getCanonicalUrl } from '../utils/routes';
import { HREFLANG_REGIONS, buildStructuredData, getSeoForPath } from '../utils/seoData';
import { trackPageView } from '../utils/analytics';
import { trackBackendPageView } from '../utils/tracker';

export function getMetaForRoute(page, specialtyId) {
  const path = getPathForRoute(page, specialtyId);
  const seo = getSeoForPath(path) || getSeoForPath('/');
  return {
    path,
    title: seo.title,
    description: seo.description,
    canonical: getCanonicalUrl(page, specialtyId),
    image: seo.image,
    robots: seo.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  };
}

export default function SEOHead({ page, specialtyId }) {
  useEffect(() => {
    const currentMeta = getMetaForRoute(page, specialtyId);

    // Update Document Title
    document.title = currentMeta.title;

    // Update Meta Description, Title & Robots
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', currentMeta.description);

    const titleMeta = document.querySelector('meta[name="title"]');
    if (titleMeta) titleMeta.setAttribute('content', currentMeta.title);

    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) robotsMeta.setAttribute('content', currentMeta.robots);

    // Update Canonical Link
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', currentMeta.canonical);

    // Update per-route Hreflang links (skip on /admin)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (page !== 'admin') {
      HREFLANG_REGIONS.forEach((lang) => {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = lang;
        link.href = currentMeta.canonical;
        document.head.appendChild(link);
      });
    }

    // Update Open Graph Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', currentMeta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', currentMeta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', currentMeta.canonical);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && currentMeta.image) ogImage.setAttribute('content', currentMeta.image);

    // Update Twitter Card Tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', currentMeta.title);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', currentMeta.description);

    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (twitterUrl) twitterUrl.setAttribute('content', currentMeta.canonical);

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage && currentMeta.image) twitterImage.setAttribute('content', currentMeta.image);

    // Inject/update page-specific JSON-LD schema (AEO / GEO)
    const existingLd = document.getElementById('route-jsonld');
    if (existingLd) existingLd.remove();
    const routeLd = buildStructuredData(currentMeta.path);
    if (routeLd) {
      const script = document.createElement('script');
      script.id = 'route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(routeLd);
      document.head.appendChild(script);
    }

    // Skip analytics tracking on private admin console
    if (page === 'admin') return;

    // Trigger GA4 & GTM page_view
    trackPageView({
      title: currentMeta.title,
      location: currentMeta.canonical || window.location.href,
      path: window.location.pathname + window.location.search
    });

    // Trigger first-party backend analytics (IP, geo, duration, scroll, journey)
    trackBackendPageView(currentMeta.path, currentMeta.title);
  }, [page, specialtyId]);

  return null;
}
