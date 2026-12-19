import crypto from 'node:crypto';
import geoip from 'geoip-lite';
import { UAParser } from 'ua-parser-js';

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string' || !storedHash.startsWith('scrypt:')) {
    return false;
  }
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const [, salt, originalHex] = parts;
  try {
    const derived = crypto.scryptSync(String(password), salt, 64);
    const original = Buffer.from(originalHex, 'hex');
    if (derived.length !== original.length) return false;
    return crypto.timingSafeEqual(derived, original);
  } catch {
    return false;
  }
}

export function generateSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

export function normalizeIp(rawIp) {
  if (!rawIp || typeof rawIp !== 'string') return '';
  let ip = rawIp.split(',')[0].trim();
  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  return ip.slice(0, 64);
}

export function getClientIp(req) {
  const cfIp = req.headers['cf-connecting-ip'];
  const realIp = req.headers['x-real-ip'];
  const forwarded = req.headers['x-forwarded-for'];
  return normalizeIp(
    (typeof cfIp === 'string' && cfIp) ||
      (typeof realIp === 'string' && realIp) ||
      (typeof forwarded === 'string' && forwarded) ||
      req.ip ||
      req.socket?.remoteAddress ||
      ''
  );
}

const REGION_NAMES = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' });
  } catch {
    return null;
  }
})();

export function lookupGeo(ip) {
  const empty = { country: 'Unknown', countryCode: '', region: '', city: '', timezone: '' };
  if (!ip || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.') || ip.startsWith('172.16.')) {
    return { country: 'Localhost / Private', countryCode: 'LOCAL', region: '', city: 'Local', timezone: '' };
  }
  try {
    const geo = geoip.lookup(ip);
    if (!geo) return empty;
    const countryCode = geo.country || '';
    const country = (countryCode && REGION_NAMES?.of(countryCode)) || countryCode || 'Unknown';
    return {
      country,
      countryCode,
      region: geo.region || '',
      city: geo.city || '',
      timezone: geo.timezone || ''
    };
  } catch {
    return empty;
  }
}

const BOT_PATTERN = /(bot|crawl|spider|slurp|mediapartners|facebookexternalhit|bingpreview|whatsapp|telegrambot|twitterbot|linkedinbot|pingdom|uptime|headlesschrome|lighthouse|gtmetrix|semrush|ahrefs|mj12bot|dotbot|yandex|baidu|gptbot|claudebot|perplexitybot|ccbot|google-extended|bytespider|amazonbot|applebot)/i;

export function parseUserAgent(uaString = '') {
  const ua = String(uaString || '').slice(0, 500);
  const isBot = BOT_PATTERN.test(ua);
  const parser = new UAParser(ua);
  const result = parser.getResult();
  const deviceType = isBot
    ? 'bot'
    : result.device.type || 'desktop';
  const browser = result.browser.name
    ? `${result.browser.name}${result.browser.major ? ` ${result.browser.major}` : ''}`
    : 'Unknown';
  const os = result.os.name
    ? `${result.os.name}${result.os.version ? ` ${result.os.version}` : ''}`
    : 'Unknown';
  return { deviceType, browser, os, isBot: isBot ? 1 : 0, ua };
}

export function extractDomain(urlStr) {
  if (!urlStr || typeof urlStr !== 'string') return '';
  try {
    const u = new URL(urlStr);
    return u.hostname.replace(/^www\./, '').slice(0, 150);
  } catch {
    return '';
  }
}

export function cleanText(value, maxLen = 500) {
  if (value === undefined || value === null) return '';
  return String(value).trim().slice(0, maxLen);
}

export function escapeCsvCell(value) {
  const str = value === undefined || value === null ? '' : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}
