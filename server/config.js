import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';

export const config = {
  port: Number(process.env.PORT || 3001),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd,
  siteUrl: (process.env.SITE_URL || 'https://www.aarogyatraglobalcare.com').replace(/\/$/, ''),
  canonicalHost: process.env.CANONICAL_HOST || 'www.aarogyatraglobalcare.com',
  enforceCanonicalHost: process.env.ENFORCE_CANONICAL_HOST === 'true',
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/aarogyatra.sqlite'),
  tursoDatabaseUrl: (process.env.TURSO_DATABASE_URL || '').trim(),
  tursoAuthToken: (process.env.TURSO_AUTH_TOKEN || '').trim(),
  distDir: path.resolve(process.cwd(), 'dist'),
  trustProxy: process.env.TRUST_PROXY !== undefined ? (process.env.TRUST_PROXY === 'true' ? 1 : Number(process.env.TRUST_PROXY) || false) : 1,
  secureCookies: process.env.SECURE_COOKIES !== undefined ? process.env.SECURE_COOKIES === 'true' : isProd,
  sessionCookieName: 'ag_admin_session',
  sessionTtlDays: Number(process.env.SESSION_TTL_DAYS || 7),
  adminUsername: (process.env.ADMIN_USERNAME || 'admin').trim(),
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || '',
  adminPassword: process.env.ADMIN_PASSWORD || ''
};
