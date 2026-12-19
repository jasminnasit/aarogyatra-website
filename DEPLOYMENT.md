# Deployment Guide — Aarogyatra Global Care (Node.js + SQLite + Admin Panel)

Your website now runs as a **single portable Node.js + Express + SQLite app** that serves:
- The public React website with per-route SEO/AEO/GEO HTML & JSON-LD (true HTTP `200` status codes)
- First-party analytics & visitor journey tracking (`/api/track/*`)
- Lead storage enriched with IP, approximate location, time spent, UTMs & page journey (`/api/leads`) + backup Google Sheets/Formspree/Web3Forms alerts
- Private Admin Panel at **`/admin/`** (login-protected, `noindex`, excluded from `sitemap.xml` & `robots.txt`)

> **Important GoDaddy Note:** Your current GoDaddy account holds only the **domain**, **Professional Email**, and the free **Website Builder** — it does **not** include a VPS or Node.js hosting plan. To host this Node.js app directly on your domain (no GitHub Pages), pick Option A or Option B below and point GoDaddy DNS directly to your server.

---

## Option A — VPS Deployment (GoDaddy VPS / Hostinger VPS / DigitalOcean)

### 1. Prepare Server (Ubuntu 22.04/24.04)
```bash
sudo apt update && sudo apt install -y curl git nginx certbot python3-certbot-nginx
# Install Node.js 22 LTS (required for built-in node:sqlite)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### 2. Clone, Configure & Set Your Private Admin Password
```bash
git clone https://github.com/jasminnasit/aarogyatra-website.git /var/www/aarogyatra
cd /var/www/aarogyatra
cp .env.example .env
# Edit .env with your real VITE_* backup URLs and ENFORCE_CANONICAL_HOST=true
nano .env

npm ci
npm run setup-admin   # Interactively sets your private admin username & password
npm run build         # Builds dist/ + prerendered routes with JSON-LD
pm2 start ecosystem.config.cjs
pm2 save && pm2 startup
```

### 3. (Alternative) Run with Docker Compose
```bash
cp .env.example .env
docker compose up -d --build
docker compose exec aarogyatra node scripts/setup-admin.mjs
```
The SQLite database persists on disk in `./data/aarogyatra.sqlite`.

### 4. Configure Nginx + Free Let's Encrypt SSL
```bash
sudo cp deploy/nginx.conf.example /etc/nginx/sites-available/aarogyatra
sudo ln -s /etc/nginx/sites-available/aarogyatra /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d aarogyatraglobalcare.com -d www.aarogyatraglobalcare.com
```

---

## Option B — Managed Node.js Host (Render / Railway / Fly.io)
1. Connect this GitHub repo to **Render** or **Railway**.
2. Set **Build Command**: `npm ci && npm run build`
3. Set **Start Command**: `node server/index.js`
4. Attach a **Persistent Disk** mounted at `/app/data` and set `DB_PATH=/app/data/aarogyatra.sqlite`.
5. Add env vars from `.env.example` (`ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `ENFORCE_CANONICAL_HOST=true`, `SECURE_COOKIES=true`, `TRUST_PROXY=true`, and your `VITE_*` backup keys).
6. Generate `ADMIN_PASSWORD_HASH` locally with `npm run setup-admin` and paste the hash (never your raw password) into the host's environment variables.

---

## GoDaddy DNS Cutover (Keep Email Working!)

In GoDaddy → **DNS Management** for `aarogyatraglobalcare.com`:

### Update ONLY these 2 website records:
- **Delete** the 4 GitHub Pages `A` records (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`).
- **Add** `@` (`A`) → **your new VPS IP** (or Render/Railway target IP).
- **Update** `www` (`CNAME`) → `aarogyatraglobalcare.com` (or your host's custom domain target, replacing `jasminnasit.github.io.`).

### Do NOT touch any of these email records:
- `MX` (`smtp.secureserver.net`, `mailstore1.secureserver.net`)
- `TXT` (`v=spf1 include:secureserver.net -all` and `_dmarc`)
- `CNAME` (`email`, `secureserver1._domainkey`, `secureserver2._domainkey`, `_domainconnect`)
- `SRV` (`_autodiscover._tcp.@`)

---

## Local Development (Frontend + Backend Together)
Run in two terminals:
```bash
# Terminal 1: Express API + SQLite (http://localhost:3001)
npm run setup-admin   # first time only
npm run server

# Terminal 2: Vite Dev Server with /api proxy (http://localhost:3000)
npm run dev
```
Then open:
- Public Site: `http://localhost:3000/`
- Admin Panel: `http://localhost:3000/admin/`
