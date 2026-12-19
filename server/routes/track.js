import express from 'express';
import rateLimit from 'express-rate-limit';
import { db } from '../db.js';
import {
  cleanText,
  extractDomain,
  getClientIp,
  lookupGeo,
  parseUserAgent
} from '../utils/security.js';

const router = express.Router();

const trackLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded' }
});

router.use(trackLimiter);

// Parse sendBeacon text/plain payloads safely as JSON
function parseBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

function upsertVisitorSession(req, payload) {
  const sessionId = cleanText(payload.sessionId, 80);
  const visitorId = cleanText(payload.visitorId, 80) || sessionId;
  if (!sessionId) return null;

  const ip = getClientIp(req);
  const geo = lookupGeo(ip);
  const uaInfo = parseUserAgent(req.headers['user-agent'] || '');
  const nowIso = new Date().toISOString();

  const pagePath = cleanText(payload.path || '/', 300) || '/';
  const referrer = cleanText(payload.referrer, 500);
  const referrerDomain = extractDomain(referrer);
  const utmSource = cleanText(payload.utmSource, 120);
  const utmMedium = cleanText(payload.utmMedium, 120);
  const utmCampaign = cleanText(payload.utmCampaign, 160);
  const utmTerm = cleanText(payload.utmTerm, 120);
  const utmContent = cleanText(payload.utmContent, 160);
  const screenSize = cleanText(payload.screenSize, 40);
  const language = cleanText(payload.language, 40);
  const clientTimezone = cleanText(payload.timezone, 80);

  const existing = db
    .prepare('SELECT session_id FROM visitor_sessions WHERE session_id = ?')
    .get(sessionId);

  if (!existing) {
    db.prepare(
      `INSERT INTO visitor_sessions (
        session_id, visitor_id, ip_address, country, country_code, region, city, timezone,
        user_agent, device_type, browser, os, screen_size, language,
        referrer, referrer_domain, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
        landing_page, last_page, page_count, total_duration_sec, started_at, last_seen_at, is_bot
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)`
    ).run(
      sessionId,
      visitorId,
      ip,
      geo.country,
      geo.countryCode,
      geo.region,
      geo.city,
      clientTimezone || geo.timezone,
      uaInfo.ua,
      uaInfo.deviceType,
      uaInfo.browser,
      uaInfo.os,
      screenSize,
      language,
      referrer,
      referrerDomain,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      pagePath,
      pagePath,
      nowIso,
      nowIso,
      uaInfo.isBot
    );
  } else {
    db.prepare(
      `UPDATE visitor_sessions
       SET last_seen_at = ?, last_page = ?, ip_address = COALESCE(NULLIF(ip_address, ''), ?)
       WHERE session_id = ?`
    ).run(nowIso, pagePath, ip, sessionId);
  }

  return { sessionId, ip, pagePath, nowIso };
}

router.post('/pageview', (req, res) => {
  try {
    const body = parseBody(req);
    const pagePath = cleanText(body.path || '/', 300) || '/';

    // Never track admin pages
    if (pagePath.startsWith('/admin')) {
      return res.json({ ok: true, skipped: true });
    }

    const sessionCtx = upsertVisitorSession(req, body);
    if (!sessionCtx) {
      return res.status(400).json({ error: 'sessionId is required' });
    }

    // Close out previous page view duration if provided
    if (body.previousPageViewId && Number.isFinite(Number(body.previousPageDurationSec))) {
      const prevDur = Math.max(0, Math.min(86400, Math.round(Number(body.previousPageDurationSec))));
      const prevScroll = Math.max(0, Math.min(100, Math.round(Number(body.previousScrollDepth || 0))));
      db.prepare(
        `UPDATE page_views
         SET exited_at = ?, duration_sec = MAX(duration_sec, ?), scroll_depth = MAX(scroll_depth, ?)
         WHERE id = ? AND session_id = ?`
      ).run(sessionCtx.nowIso, prevDur, prevScroll, Number(body.previousPageViewId), sessionCtx.sessionId);
    }

    const title = cleanText(body.title, 250);
    const referrer = cleanText(body.referrer, 500);

    const insertResult = db
      .prepare(
        `INSERT INTO page_views (session_id, path, title, entered_at, duration_sec, scroll_depth, referrer)
         VALUES (?, ?, ?, ?, 0, 0, ?)`
      )
      .run(sessionCtx.sessionId, pagePath, title, sessionCtx.nowIso, referrer);

    // Recalculate session page_count and total duration accurately
    db.prepare(
      `UPDATE visitor_sessions
       SET page_count = (SELECT COUNT(*) FROM page_views WHERE session_id = ?),
           total_duration_sec = COALESCE((SELECT SUM(duration_sec) FROM page_views WHERE session_id = ?), 0),
           last_page = ?,
           last_seen_at = ?
       WHERE session_id = ?`
    ).run(sessionCtx.sessionId, sessionCtx.sessionId, pagePath, sessionCtx.nowIso, sessionCtx.sessionId);

    return res.json({ ok: true, pageViewId: Number(insertResult.lastInsertRowid) });
  } catch (err) {
    console.error('[track/pageview]', err.message);
    return res.status(500).json({ error: 'Tracking error' });
  }
});

router.post('/heartbeat', (req, res) => {
  try {
    const body = parseBody(req);
    const sessionId = cleanText(body.sessionId, 80);
    const pageViewId = Number(body.pageViewId);
    if (!sessionId) return res.status(204).end();

    const pagePath = cleanText(body.path, 300);
    if (pagePath.startsWith('/admin')) return res.status(204).end();

    const durationSec = Math.max(0, Math.min(86400, Math.round(Number(body.durationSec || 0))));
    const scrollDepth = Math.max(0, Math.min(100, Math.round(Number(body.scrollDepth || 0))));
    const nowIso = new Date().toISOString();

    if (Number.isInteger(pageViewId) && pageViewId > 0) {
      db.prepare(
        `UPDATE page_views
         SET duration_sec = MAX(duration_sec, ?),
             scroll_depth = MAX(scroll_depth, ?),
             exited_at = ?
         WHERE id = ? AND session_id = ?`
      ).run(durationSec, scrollDepth, nowIso, pageViewId, sessionId);
    }

    db.prepare(
      `UPDATE visitor_sessions
       SET total_duration_sec = COALESCE((SELECT SUM(duration_sec) FROM page_views WHERE session_id = ?), total_duration_sec),
           last_seen_at = ?
       WHERE session_id = ?`
    ).run(sessionId, nowIso, sessionId);

    return res.status(204).end();
  } catch (err) {
    console.error('[track/heartbeat]', err.message);
    return res.status(204).end();
  }
});

router.post('/event', (req, res) => {
  try {
    const body = parseBody(req);
    const eventType = cleanText(body.eventType, 80);
    if (!eventType) return res.status(400).json({ error: 'eventType is required' });

    const pagePath = cleanText(body.pagePath, 300);
    if (pagePath.startsWith('/admin')) return res.status(204).end();

    const sessionCtx = body.sessionId ? upsertVisitorSession(req, { ...body, path: pagePath }) : null;
    const ip = sessionCtx?.ip || getClientIp(req);
    const nowIso = new Date().toISOString();

    let metadataJson = '';
    if (body.metadata && typeof body.metadata === 'object') {
      try {
        metadataJson = JSON.stringify(body.metadata).slice(0, 1500);
      } catch {
        metadataJson = '';
      }
    }

    db.prepare(
      `INSERT INTO events (session_id, event_type, event_label, page_path, destination, metadata_json, ip_address, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      sessionCtx?.sessionId || null,
      eventType,
      cleanText(body.eventLabel, 200),
      pagePath,
      cleanText(body.destination, 400),
      metadataJson,
      ip,
      nowIso
    );

    return res.json({ ok: true });
  } catch (err) {
    console.error('[track/event]', err.message);
    return res.status(500).json({ error: 'Event tracking error' });
  }
});

export default router;
