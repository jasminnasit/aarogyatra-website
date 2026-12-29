import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import { dbUrl, initDatabase } from './db.js';
import authRoutes from './routes/auth.js';
import trackRoutes from './routes/track.js';
import leadsRoutes from './routes/leads.js';
import adminRoutes from './routes/admin.js';
import { renderSeoHtml } from './utils/seoRenderer.js';
import { getSeoForPath } from '../src/utils/seoData.js';
import { ROUTE_PATHS, SPECIALTY_PATHS } from '../src/utils/routes.js';

await initDatabase();

const app = express();
app.set('trust proxy', config.trustProxy);
app.disable('x-powered-by');

// Security headers (replacing meta X-Frame-Options with proper HTTP header)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          'https://www.googletagmanager.com',
          'https://www.google-analytics.com',
          'https://googleads.g.doubleclick.net',
          'https://www.googleadservices.com'
        ],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        connectSrc: ["'self'", 'https:'],
        frameSrc: ["'self'", 'https://www.googletagmanager.com', 'https://td.doubleclick.net'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        ...(config.isProd ? {} : { upgradeInsecureRequests: null })
      }
    },
    frameguard: { action: 'sameorigin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    dnsPrefetchControl: { allow: true },
    strictTransportSecurity: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// Canonical HTTPS + www redirect when enabled in production
if (config.enforceCanonicalHost) {
  app.use((req, res, next) => {
    if (req.path === '/api/health') return next();
    const host = (req.headers.host || '').split(':')[0].toLowerCase();
    const proto = req.headers['x-forwarded-proto'] || req.protocol;
    const isWrongHost = host && host !== config.canonicalHost && !host.startsWith('localhost') && !host.startsWith('127.');
    const isInsecure = proto === 'http' && !host.startsWith('localhost') && !host.startsWith('127.');
    if (isWrongHost || isInsecure) {
      return res.redirect(301, `https://${config.canonicalHost}${req.originalUrl}`);
    }
    return next();
  });
}

app.use(cookieParser());
app.use(express.json({ limit: '512kb' }));
app.use(express.text({ type: 'text/plain', limit: '64kb' }));

// Health check for hosting platforms (Render, Railway, Docker, uptime monitors)
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, status: 'healthy', time: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/track', trackRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/admin', adminRoutes);

// Load built dist/index.html once if available
const templatePath = path.join(config.distDir, 'index.html');
function getTemplateHtml() {
  if (fs.existsSync(templatePath)) {
    return fs.readFileSync(templatePath, 'utf-8');
  }
  return null;
}

// Serve static assets from dist/ (do NOT auto-serve index.html so we can inject per-route SEO HTML)
if (fs.existsSync(config.distDir)) {
  app.use(
    '/assets',
    express.static(path.join(config.distDir, 'assets'), {
      maxAge: '1y',
      immutable: true
    })
  );
  app.use(
    express.static(config.distDir, {
      index: false,
      maxAge: '30d',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('sitemap.xml') || filePath.endsWith('robots.txt') || filePath.endsWith('llms.txt') || filePath.endsWith('llms-full.txt')) {
          res.setHeader('Cache-Control', 'public, max-age=3600');
        }
      }
    })
  );
}

// Unknown API endpoints return clean JSON 404
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Server-side 301 redirects for legacy ?page=... query-string URLs (consolidates SEO authority in GSC)
const LEGACY_PAGE_ALIASES = {
  'your-journey': 'patient-journey',
  privacy: 'privacy-policy',
  terms: 'terms-of-service',
  disclaimer: 'medical-disclaimer'
};

app.get('/', (req, res, next) => {
  const rawPage = typeof req.query.page === 'string' ? req.query.page.trim() : '';
  if (!rawPage) return next();

  const mappedPage = LEGACY_PAGE_ALIASES[rawPage] || rawPage;
  let targetPath = null;

  if (mappedPage === 'specialty-detail') {
    const specialtyId = typeof req.query.id === 'string' ? req.query.id.trim() : 'cardiac-care';
    targetPath = SPECIALTY_PATHS[specialtyId] || SPECIALTY_PATHS['cardiac-care'];
  } else if (ROUTE_PATHS[mappedPage] && mappedPage !== 'admin') {
    targetPath = ROUTE_PATHS[mappedPage];
  } else {
    targetPath = '/';
  }

  // Preserve unrelated tracking params like utm_source if present
  const remaining = new URLSearchParams();
  for (const [k, v] of Object.entries(req.query)) {
    if (k !== 'page' && k !== 'id' && typeof v === 'string') {
      remaining.set(k, v);
    }
  }
  const qs = remaining.toString();
  return res.redirect(301, qs ? `${targetPath}?${qs}` : targetPath);
});

// SPA routes with per-route SEO/AEO/GEO HTML & true HTTP 200 status codes
app.get(/.*/, (req, res) => {
  const templateHtml = getTemplateHtml();
  if (!templateHtml) {
    return res
      .status(503)
      .send('Frontend build not found. Run "npm run build" before starting the production server.');
  }

  const seo = getSeoForPath(req.path);

  if (req.path.startsWith('/admin')) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.setHeader('Cache-Control', 'no-store');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=300');
  }

  // Return 404 status for genuinely unknown non-asset URLs while still showing the app shell
  const statusCode = seo ? 200 : 404;
  const html = renderSeoHtml(templateHtml, seo ? req.path : '/');
  return res.status(statusCode).type('html').send(html);
});

app.listen(config.port, '0.0.0.0', () => {
  console.log(`[server] Aarogyatra Global Care running on http://0.0.0.0:${config.port} (${config.nodeEnv})`);
  console.log(`[server] Database: ${dbUrl.startsWith('libsql://') ? 'Turso Cloud (' + dbUrl + ')' : dbUrl}`);
});
