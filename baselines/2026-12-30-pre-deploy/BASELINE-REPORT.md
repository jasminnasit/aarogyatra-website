# Pre-Deployment SEO, AEO, Performance & Visibility Baseline

- **Site:** `https://www.aarogyatraglobalcare.com/`
- **Captured:** `2026-12-30` ~00:03 IST (`2026-12-29T18:32Z`)
- **Label:** `pre-deploy-baseline` (captured **before** deploying the 2026-12-29/30 SEO, AEO, schema, image, robots, header, and code-split updates)
- **Raw crawl data:** [live-crawl-baseline.json](live-crawl-baseline.json), [robots.txt](robots.txt), [sitemap.xml](sitemap.xml), [llms.txt](llms.txt), [llms-full.txt](llms-full.txt)

---

## 1. Google PageSpeed Insights (Lighthouse `13.9.0`)

Report URL: `https://pagespeed.web.dev/analysis/https-www-aarogyatraglobalcare-com/q6rbailizqrlwv0zdsq3gn`
CrUX Field Data (LCP, INP, CLS, FCP, TTFB): **`No Data`** (both Mobile & Desktop)

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| **Performance** | **88** | **99** |
| **Accessibility** | **100** | **100** |
| **Best Practices** | **92** | **92** |
| **SEO** | **100** | **100** |
| **Agentic Browsing** | **3/3** | **3/3** |
| FCP | `0.9 s` (`925 ms`) | `0.3 s` (`262 ms`) |
| LCP | `3.9 s` (`3943 ms`) | `0.9 s` (`930 ms`) |
| TBT | `60 ms` | `10 ms` (`6 ms`) |
| CLS | `0` | `0` |
| Speed Index | `2.4 s` (`2380 ms`) | `0.6 s` (`565 ms`) |

### Key Lighthouse Diagnostics (Before Fix)
- **Console error / Best Practices `-8` pts:** CSP `script-src-attr 'none'` blocked the inline `onload` attribute on the Google Fonts `<link rel="preload">` tag (causing fallback fonts to render + unused preload warning).
- **Image delivery savings:** `396 KiB` (Mobile) / `604 KiB` (Desktop) across `/treatments/*.jpg` and `/logo.jpg`, plus missing explicit `width`/`height`.
- **Unused JS:** `141 KiB` (`/assets/index-Fi4fILJA.js` `77.9 KiB` unused + `gtm.js` `63.5 KiB` unused).
- **Render-blocking CSS:** `140 ms` Mobile / `40 ms` Desktop (`/assets/index-BOhuvV_U.css`).
- **Mobile LCP breakdown:** TTFB `200 ms`, element render delay `1,460 ms` (LCP element = hero `<p>` paragraph).

---

## 2. Live Technical Crawl Summary (23 Sitemap URLs + Probes)

| Check | Pre-Deploy Live Value | Target After Deploy |
| --- | --- | --- |
| `<h1>` count per page | **`2`** on all 23 URLs | **`1`** on all 23 URLs |
| Crawler `#root` words (core pages) | `50–83` words | `112–396` words |
| Titles > 60 chars | `11` pages (`67–80c`) | **`0`** (`39–53c`) |
| Meta descriptions > 160 chars | `7` pages (`162–181c`) | **`0`** (`140–149c`) |
| `FAQPage` schema duplicates | `2` on `/faqs/` & all 4 blogs; `1` leaked on every other page | `1` strictly on `/faqs/` & 4 blogs; `0` elsewhere |
| `Referrer-Policy` header | `no-referrer` | `strict-origin-when-cross-origin` |
| `X-DNS-Prefetch-Control` header | `off` | `on` |
| `robots.txt` Claude search crawler | Missing `Claude-SearchBot` & `Claude-User` | Both allowed + clean RFC 9309 groups |
| `404` probe status | HTTP `404` | HTTP `404` (clean `noindex, follow`) |
| `medical-tourism-india-journey` image | `1.5 MB` PNG | `185 KB` JPG (`-88%`) |
| `og-image` | `logo.png` (`396 KB`, `828×736` declared as `1200×630`) | `og-image.jpg` (`54 KB`, exact `1200×630`) |

---

## 3. Schema.org Validator (`validator.schema.org`)

- **Total:** **`6` ERRORS**, **`9` WARNINGS**, `2` items (`WebSite` + nested `MedicalOrganization`, `FAQPage`)
- **6 Errors:**
  1. `medicalSpecialty`: `"Orthopedic"` invalid enum value
  2–6. `availableService` → `MedicalProcedure.procedureType`: `"SurgicalProcedure"` (4×) and `"TherapeuticProcedure"` (1×) invalid enum values
- **9 Warnings:** `priceRange`, `currenciesAccepted`, `paymentAccepted`, `geo`, and `availableService` (5×) unrecognized on `MedicalOrganization`
- **Target after deploy:** **`0` ERRORS, `0` WARNINGS**

---

## 4. Google Search & AI Overview Visibility (Thane, Maharashtra, India)

### A. `site:aarogyatraglobalcare.com`
- **Total indexed results:** **`28`** (`23` clean canonical URLs + **`5` legacy `?page=` URLs**):
  - `/?page=hospitals-packages`
  - `/?page=free-opinion`
  - `/?page=specialty-detail&id=oncology`
  - `/?page=specialty-detail&id=cardiac-care`
  - `/?page=specialty-detail&id=orthopedics-joint-replacement`

### B. Brand Query: `Aarogyatra Global Care`
- **Default query:** Auto-corrected to **`Aarogyasri Global Care`**
  - Knowledge Panel: **None**
  - AI Overview: **Yes** — distinguishes Aarogyatra Global Care (LLPIN `ACZ-7789`, Modasa, Gujarat), cites `www.aarogyatraglobalcare.com` (+2)
  - Page 1 highlights: #1 homepage, #2 `/about-us/`, #3 LinkedIn (`in.linkedin.com/company/aarogyatra-global-care`, 20+ followers), #4 `/contact/`, #6 **competitor** Instagram (`@aarogyaglobal`), #8 competitor `aarogyaglobal.com/about/`
- **Exact query (`nfpr=1`):**
  - Knowledge Panel: **None**
  - AI Overview: **Yes** — accurately describes Aarogyatra Global Care LLP, cites `www.aarogyatraglobalcare.com` (+2)
  - Page 1 (9 results): #1 homepage, #2 `/about-us/`, #3 LinkedIn, #4 Facebook (`Aarogyatra Global Care LLP`), #5 Instagram (`@aarogyatra_global_care`), #6 `/contact/`, #7 Tracxn, #8 Instagram Reel, #9 Falconebiz (`ACZ-7789`)

### C. Target Non-Brand Queries (Page 1 & AI Overview)

| Query | AI Overview Present | Cited in AI Overview | Organic Page 1 Position | Top 3 Competitors |
| --- | :---: | :---: | :---: | --- |
| `medical visa for India guide international patients` | Yes | **No** | **Not in top 10** | `marlinmedicalassistance.com`, `sgvpholistichospital.org`, `isichealthcare.org` |
| `medical treatment in Gujarat India international patients` | Yes | **No** | **Not in top 10** | `sterlinghospitals.com`, `kdhospital.co.in`, `zydushospitals.com` |

---

## 5. Additional Live UI / CSP Bugs Discovered
1. **CSP blocks Google Fonts `onload` handler** (`script-src-attr 'none'`), preventing `Inter`/`Outfit` fonts from loading and costing 8 points on Lighthouse Best Practices (`92` → `100` once fixed!).
2. **Floating WhatsApp pill** slightly overlaps the bottom-right corner of the `AAROGYATRA PROMISE` card at `1680×765`.
3. **Hero CTAs** sit right at the `765px` viewport fold (bottom edge clips slightly on shorter laptop screens).
4. **Live site's `sameAs`** was missing the real existing **LinkedIn** (`https://in.linkedin.com/company/aarogyatra-global-care`) and **Facebook** pages.

---

## 6. Google Search Console First-Party Baseline (`sc-domain:aarogyatraglobalcare.com`)

Captured `2026-12-30` (property added `2026-12-19`, Web data range `Dec 18–27, 2026`):

| Metric | Value |
| --- | ---: |
| Total clicks | **13** |
| Total impressions | **347** |
| Average CTR | **3.7%** |
| Average position | **22.6** |
| Indexed pages (`12/25/26`) | **28** |
| Not indexed pages | **9** (`5` Page with redirect, `4` Crawled – currently not indexed) |
| Crawl requests (90 days) | **144** |
| AI Controls → **Search generative AI** | **`Include`** |
| `robots.txt` status | **`All files are valid`** |
| `sitemap.xml` (resubmitted `Dec 30, 2026`) | **`Success` (`23` discovered pages)** |

**Top 5 Queries (of 42 total):**
1. `co founder` — 1 click, 2 impressions
2. `globalcare health` — 0 clicks, 24 impressions
3. `advanced cancer treatment in india` — 0 clicks, 13 impressions
4. `medical treatment cost` — 0 clicks, 10 impressions
5. `global patient care` — 0 clicks, 7 impressions

**Priority URLs Requested for Re-Indexing (`5/5` succeeded, `Dec 30, 2026`):**
- `/`
- `/treatments/`
- `/medical-visa-for-india-international-patients/`
- `/cardiac-treatment-in-india/`
- `/about-us/`

**Bing Webmaster Tools (`https://aarogyatraglobalcare.com/`, imported `2026-12-30`):**
- **Status:** Verified & active (data processing — check back in 48 hours for clicks/impressions/AI Performance BETA).
- **Sitemap submitted:** `https://www.aarogyatraglobalcare.com/sitemap.xml` (`Processing`, `0` errors, `0` warnings).
- **URL Submission (`5/5` succeeded, `95/100` daily quota left):** `/`, `/treatments/`, `/medical-visa-for-india-international-patients/`, `/cardiac-treatment-in-india/`, `/about-us/`.
- **IndexNow:** Available for later setup (not yet enabled).
