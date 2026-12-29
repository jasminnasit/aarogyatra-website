# Prioritized SEO, AEO & Ranking Action Plan — Aarogyatra Global Care

Updated: **2026-12-29** (based on `AgriciDaniel/claude-seo` v3.0.1)

## Completed in Codebase (Ready to Deploy)

- [x] Fix Helmet HTTP headers (`referrer-policy: strict-origin-when-cross-origin`, `dns-prefetch-control: allow`) in [server/index.js](server/index.js).
- [x] Fix duplicate `<h1>` bug (removed redundant `<noscript>` content block) and prerender `/` into `dist/index.html`.
- [x] Fix all 23 page titles (`39–53` chars) and meta descriptions (`140–149` chars).
- [x] Clean & enrich Schema.org JSON-LD: fixed email (`connect@`), real Modasa registered office + Gujarat `areaServed`, LLPIN `ACZ-7789`, founders `Dr. Dhyani Rathi` & `Dr. Nensi Savani`, official Instagram `sameAs`, valid `MedicalWebPage`, `BlogPosting` with `reviewedBy`, `AboutPage`, `ContactPage`, `CollectionPage`, `Blog`, page-scoped `FAQPage`, zero schema on `/admin/`.
- [x] Create crisp `1200x630` `54 KB` [public/og-image.jpg](public/og-image.jpg) and sync `og:type`/`article:*`/image dimensions on SSR & SPA.
- [x] Optimize `medical-tourism-india-journey.png` (`1.5 MB`) → `medical-tourism-india-journey.jpg` (`185 KB`, **88% reduction**), add explicit `width`/`height` + lazy loading.
- [x] Update [public/robots.txt](public/robots.txt) with RFC 9309 clean groups including `Claude-SearchBot` and `Claude-User`.
- [x] Add visible editorial dates & doctor-founder review bylines on all 4 medical blog guides (E-E-A-T / YMYL).
- [x] Fix heading hierarchy skip in `HospitalsPackagesPage.jsx` and write clean `noindex, follow` `dist/404.html`.
- [x] Code-split `AdminPage.jsx` via `React.lazy()` + `<Suspense>` (`54.01 kB` / `11.54 kB` gzipped separate chunk; main bundle dropped to `503.53 kB` / `121.88 kB` gzipped).
- [x] Remove unused `src/pages/WhyGujaratPage.jsx`.

## Next High-Impact Actions (Post-Deploy & Growth)

### Quick Wins (This Week)
1. **Deploy & Verify Live**
   - Push to `main` so Render rebuilds and deploys.
   - Verify live `curl -sI https://www.aarogyatraglobalcare.com/` shows `referrer-policy: strict-origin-when-cross-origin`.
   - Submit updated `https://www.aarogyatraglobalcare.com/sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools**; run URL Inspection on `/`, `/treatments/`, and `/medical-visa-for-india-international-patients/`.
2. **Compress Favicons & Remove Cached Duplicate**
   - Optimize `public/favicon.png` (189 KB) & `public/favicon.ico` (101 KB).
   - After ~30 days, remove duplicate `public/images/medical-visa-for-india.jpg` (MD5-identical to `-v2.jpg`).

### Strategic Ranking Investments (Next 30–90 Days)
3. **Build Real Off-Site Entity & Brand Presence (Strongest AI Citation Lever)**
   - Launch official **LinkedIn Company Page**, **YouTube** explainer shorts (founders answering real patient questions on visas, estimates, CABG/knee care), and verify **Google Business Profile** if eligible.
   - Add verified profile URLs to `sameAs` in `index.html` once live.
4. **Expand Unique, First-Hand Clinical & Country-Specific Content (Non-Commodity E-E-A-T)**
   - Create **deep, doctor-authored** treatment cost & planning guides for top specialties (e.g., *Knee Replacement in India: Cost Factors, Implant Types & Recovery Timeline*, *CABG Heart Bypass in India for International Patients*) — focused on real patient questions, NOT thin programmatic pages.
   - Add dedicated **individual author/reviewer bio cards or anchor sections** on `/about-us/` for Dr. Dhyani Rathi and Dr. Nensi Savani (supporting YMYL E-E-A-T).
5. **Measure & Iterate (30-Day Recheck)**
   - Track non-brand impressions, clicks, CTR, and average position in **Google Search Console**; watch `whatsapp_click` and `phone_click` conversions in **GA4**.
   - Test target queries manually in Google AI Overviews, ChatGPT Search, Perplexity, and Claude after indexing stabilizes.
   - Avoid fake reviews, doorway location pages, or `FAQPage` expectations for Google SERP stars (retired May 7, 2026).

## Optional: Installing `AgriciDaniel/claude-seo` v3.0.1 Locally

- The repo's launcher currently requires Python **3.11–3.14** (this machine has Python 3.15.3).
- Install Python 3.13 via Homebrew (`brew install python@3.13`) if you want to run `claude-seo`'s full Playwright/Lighthouse/PSI/GSC automation pipeline locally.
