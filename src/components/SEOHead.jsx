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
    imageWidth: seo.imageWidth,
    imageHeight: seo.imageHeight,
    imageType: seo.imageType || 'image/jpeg',
    imageAlt: seo.imageAlt || seo.title,
    ogType: seo.ogType || 'website',
    robots: seo.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  };
}

function setMeta(selector, value, attr = 'content') {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

export default function SEOHead({ page, specialtyId }) {
  useEffect(() => {
    const currentMeta = getMetaForRoute(page, specialtyId);

    // Update Document Title
    document.title = currentMeta.title;

    // Update Meta Description, Title & Robots
    setMeta('meta[name="description"]', currentMeta.description);
    setMeta('meta[name="title"]', currentMeta.title);
    setMeta('meta[name="robots"]', currentMeta.robots);

    // Update Canonical Link
    setMeta('link[rel="canonical"]', currentMeta.canonical, 'href');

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
    setMeta('meta[property="og:type"]', currentMeta.ogType);
    setMeta('meta[property="og:title"]', currentMeta.title);
    setMeta('meta[property="og:description"]', currentMeta.description);
    setMeta('meta[property="og:url"]', currentMeta.canonical);
    setMeta('meta[property="og:image"]', currentMeta.image);
    setMeta('meta[property="og:image:type"]', currentMeta.imageType);
    setMeta('meta[property="og:image:alt"]', currentMeta.imageAlt);

    document.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach((el) => el.remove());
    if (currentMeta.imageWidth && currentMeta.imageHeight) {
      const wMeta = document.createElement('meta');
      wMeta.setAttribute('property', 'og:image:width');
      wMeta.setAttribute('content', String(currentMeta.imageWidth));
      const hMeta = document.createElement('meta');
      hMeta.setAttribute('property', 'og:image:height');
      hMeta.setAttribute('content', String(currentMeta.imageHeight));
      document.head.appendChild(wMeta);
      document.head.appendChild(hMeta);
    }

    // Update Twitter Card Tags
    setMeta('meta[name="twitter:title"]', currentMeta.title);
    setMeta('meta[name="twitter:description"]', currentMeta.description);
    setMeta('meta[name="twitter:url"]', currentMeta.canonical);
    setMeta('meta[name="twitter:image"]', currentMeta.image);
    setMeta('meta[name="twitter:image:alt"]', currentMeta.imageAlt);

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
