# Pre-Deploy vs Post-Deploy Comparison (2026-12-30)

- **Baseline (before):** [../2026-12-30-pre-deploy/BASELINE-REPORT.md](../2026-12-30-pre-deploy/BASELINE-REPORT.md) (`q6rbailizqrlwv0zdsq3gn`)
- **Intermediate deploy (`6e4814c`):** `iyi3sjfyul8bpthyi9iiqh` (Mobile `99`, Desktop `79` due to CLS `0.441`, `2` Schema warnings)
- **Final verified deploy (`8e8a5f4`):** [live-crawl-post-deploy.json](live-crawl-post-deploy.json) (`50ops0szn54mx8v7y14bpy`, captured `30 Dec 2026, 00:15 IST`)

## PageSpeed Insights (Lighthouse `13.9.0`)

| Metric | Mobile Before | Mobile Final (`8e8a5f4`) | Desktop Before | Desktop Final (`8e8a5f4`) |
| --- | ---: | ---: | ---: | ---: |
| **Performance** | `88` | **`100`** (+12) | `99` | **`98`** |
| **Accessibility** | `100` | **`100`** | `100` | **`100`** |
| **Best Practices** | `92` | **`100`** (+8) | `92` | **`100`** (+8) |
| **SEO** | `100` | **`100`** | `100` | **`100`** |
| **Agentic Browsing** | `3/3` | **`3/3`** | `3/3` | **`3/3`** |
| **LCP** | `3.9 s` | **`0.9 s`** (-3.0 s!) | `0.9 s` | `1.1 s` |
| **FCP** | `0.9 s` | **`0.9 s`** | `0.3 s` | **`0.3 s`** |
| **TBT** | `60 ms` | **`0 ms`** | `10 ms` | **`0 ms`** |
| **CLS** | `0` | **`0.008`** | `0` | **`0.034`** |
| **Speed Index** | `2.4 s` | **`1.4 s`** | `0.6 s` | **`0.6 s`** |

## Live Technical Crawl (All 23 Sitemap URLs)

| Check | Before | After |
| --- | --- | --- |
| Live crawl errors | Multiple (H1, titles, descs, FAQ dups, email, enum, headers) | **`0`** |
| `<h1>` count per page | `2` on all 23 URLs | **`1` on all 23 URLs** |
| Titles > 60 chars | `11` (`67–80c`) | **`0` (`39–53c`)** |
| Descriptions > 160 chars | `7` (`162–181c`) | **`0` (`140–149c`)** |
| Crawler `#root` words | `50–83` (core pages) | **`112–396`** |
| `FAQPage` duplicates | `2` on `/faqs/` & 4 blogs; `1` leaked elsewhere | **`1` strictly on `/faqs/` & 4 blogs; `0` elsewhere** |
| `Referrer-Policy` header | `no-referrer` | **`strict-origin-when-cross-origin`** |
| `X-DNS-Prefetch-Control` | `off` | **`on`** |
| `robots.txt` Claude search | Missing `Claude-SearchBot`/`Claude-User` | **Both allowed, RFC 9309 clean** |
| `og-image` | `logo.png` (396 KB, `828×736`) | **`og-image.jpg` (`54 KB`, `1200×630`)** |
| Journey infographic | `1.5 MB` PNG | **`185 KB` JPG (`-88%`)** |
| Console / CSP errors | `1` error (`script-src-attr 'none'`) | **`0` errors, `0` warnings** |
| Fonts (`Inter` + `Outfit`) | Blocked (fallback rendered) | **Both HTTP 200 loaded** |

## Schema.org Validator

| URL | Before | Final (`8e8a5f4`) |
| --- | --- | --- |
| `/` | `6` errors, `9` warnings | **`0` errors, `0` warnings** |
| `/cardiac-treatment-in-india/` | — | **`0` errors, `0` warnings** |
| `/medical-visa-for-india-international-patients/` | — | **`0` errors, `0` warnings** |
