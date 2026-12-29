# Full SEO, AEO & GEO Audit Report — Aarogyatra Global Care

- **URL:** `https://www.aarogyatraglobalcare.com/`
- **Methodology:** [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) **v3.0.1** (Google AI Optimization Guide, May 2026 FAQPage retirement, RFC 9309 AI crawler separation, Schema.org validation, E-E-A-T / YMYL framework)
- **Date:** 2026-12-29
- **Business Type:** Doctor-founded medical travel facilitator (YMYL healthcare adjacent) — **Aarogyatra Global Care LLP** (`LLPIN: ACZ-7789`)

> Note: Google treats AEO and GEO as SEO fundamentals applied to AI-search surfaces (no separate AI index, no ranking boost from `llms.txt`, and no Google SERP FAQ rich results as of May 7, 2026). All scores/checks below are deterministic codebase and live-header observations — not Google internal ranking signals.

## Fixes Applied & Verified (2026-12-29)

| Area | Before | After (Verified) |
| --- | --- | --- |
| **H1 tags per prerendered page** | `2` H1s on every subpage (`<noscript>` + `#root`); `0` words on `dist/index.html` | **`1` exact H1** on all 24 routes + `404.html` |
| **Crawler-visible HTML (`#root`)** | `0` words on static `dist/index.html`; `50–83` words on core pages | **`396`** words on `/`, **`247`** on `/treatments/`, **`183`** on `/about-us/`, **`140–164`** on specialty pages, **`331–476`** on blog guides |
| **Title lengths (23 indexable pages)** | 11 titles truncated (`67–80` chars) | **All `39–53` chars** (0 truncated) |
| **Meta description lengths** | 7 descriptions truncated (`162–181` chars) | **All `140–149` chars** (0 truncated) |
| **JSON-LD entity & schema integrity** | Wrong email (`care@`), self-referencing `sameAs` + personal GitHub, missing founders/LLPIN/Instagram, invalid `MedicalWebPage.provider`, duplicate `FAQPage` on `/faqs/` & blogs, homepage `FAQPage` leaked everywhere including `/admin/` | Clean, deduplicated `@graph`: `MedicalOrganization` (`legalName`, `LLPIN`, `connect@`, both phones, 6 languages, Instagram `sameAs`, `Dr. Dhyani Rathi` & `Dr. Nensi Savani` founders, `areaServed`), `WebSite`, `AboutPage`, `ContactPage`, `CollectionPage`/`ItemList`, `Blog`, `BlogPosting` (`reviewedBy`), `MedicalWebPage` (`publisher`, `specialty` URLs, `MedicalProcedure` + `MedicalCondition`), page-scoped `FAQPage`, **`0` schema on `/admin/`** |
| **Open Graph / Twitter social cards** | `og:image` declared `1200x630` for square `828x736` (396 KB) PNG; `og:type=website` on blogs | New **`54 KB` `1200x630` `public/og-image.jpg`**, `og:type=article` + `article:published_time`/`modified_time` + exact image dimensions on blog guides |
| **HTTP security / SEO headers (`server/index.js`)** | Helmet sent `referrer-policy: no-referrer` (overriding meta tag) & `x-dns-prefetch-control: off` | **`strict-origin-when-cross-origin`** & **`dnsPrefetchControl: { allow: true }`** |
| **AI crawler access (`public/robots.txt`)** | Missing `Claude-SearchBot` & `Claude-User`; stale `anthropic-ai` | RFC 9309 clean, explicit Search (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`), User-Triggered (`ChatGPT-User`, `Claude-User`), and Training (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`) groups with `Disallow: /admin/` & `/api/` repeated in each group |
| **Image payload & CLS** | `1.5 MB` PNG journey infographic; missing `width`/`height` on blog & home card images | Converted to **`185 KB` `medical-tourism-india-journey.jpg`** (**88% smaller**), removed unused PNG, added `width`/`height` + `loading="lazy"`/`decoding="async"` |
| **YMYL / E-E-A-T editorial signals** | Blog posts lacked visible dates and medical reviewer attribution | Added visible `Published` / `Updated` `<time>` dates and `Reviewed by Dr. Dhyani Rathi & Dr. Nensi Savani` links to `/about-us/` on all 4 blog guides |
| **Heading hierarchy & 404** | `HospitalsPackagesPage` jumped `h1` → `h3`; `404.html` copied homepage canonical/schema | Fixed card/CTA headings to `h2`; `dist/404.html` is now clean `noindex, follow` with 0 JSON-LD |

## Verification Summary

- `npm run build`: succeeded cleanly (`24` prerendered routes including `/` + `noindex` `404.html`).
- Static HTML audit across all 24 `dist/**/index.html` + `404.html`: **`0` errors**.
- Express SSR idempotency check (`renderSeoHtml` run on built `dist/index.html` for `/`, `/medical-visa-for-india-international-patients/`, `/cardiac-treatment-in-india/`, `/admin/`): **passed**.

## Known Remaining Opportunities (Not Changed in This Pass)

1. **Off-site Entity & Authority (High Impact for Rankings & AI Citations):**
   - Create and verify a **Google Business Profile** (if eligible for service-area/office) and official **LinkedIn Company Page** / **YouTube channel** — brand mentions across platforms correlate strongly with AI search visibility.
   - Add verified LinkedIn/YouTube URLs to `sameAs` in `index.html` **only after** those profiles exist and are live.
2. **Deploy & Verify Live:**
   - Push changes to `main` (Render auto-deploys) and verify live `referrer-policy`, `robots.txt`, `/`, `/medical-visa-for-india-international-patients/`, and Google Rich Results Test / URL Inspection.
   - Check Google Search Console → **Search generative AI** setting (`include` is default).
3. **Codebase Hygiene / Minor Items:**
   - ~~`src/pages/WhyGujaratPage.jsx` is unreferenced/unrouted~~ — **Removed (2026-12-30).**
   - ~~Lazy-load `AdminPage.jsx`~~ — **Done (2026-12-30):** carved into `AdminPage-BFKgDkBF.js` (`54.01 kB` / `11.54 kB` gzipped); main public bundle dropped from `556.16 kB` (`132.43 kB` gzip) to `503.53 kB` (`121.88 kB` gzip).
   - `public/images/medical-visa-for-india.jpg` is an identical MD5 copy of `medical-visa-for-india-v2.jpg` (kept temporarily to avoid breaking cached URLs; remove after 30 days).
   - `public/favicon.png` (189 KB) and `public/favicon.ico` (101 KB) can be compressed further.
   - Specialty hero images in `seoData.js` do not yet specify `imageWidth`/`imageHeight` (optional nice-to-have).

## Environment Limitations

- `AgriciDaniel/claude-seo` v3.0.1's managed Python launcher (`scripts/claude-seo`) requires **Python 3.11–3.14**; this machine currently has Homebrew Python **3.15.3** (and no `uv`, `requests`, `bs4`, or Chromium/Playwright). All deterministic audits were run using stdlib Python 3.15 + Node 26 + `curl` + `ffmpeg`, and verified directly against `claude-seo` v3.0.1 rules.
- Live CrUX / PageSpeed Insights / Google Search Console / Bing Webmaster / Backlinks data were not queried because no API credentials are configured in this session.
