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

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions from this IP. Please try again later or WhatsApp us.' }
});

router.post('/', leadLimiter, (req, res) => {
  try {
    const body = req.body || {};
    const name = cleanText(body.name || body.fullName, 160);
    if (!name) {
      return res.status(400).json({ error: 'Name is required.' });
    }

    const email = cleanText(body.email, 180);
    const phoneWhatsapp = cleanText(body.whatsapp || body.whatsappNumber || body.phone, 80);
    const country = cleanText(body.country, 120);
    const treatmentCategory = cleanText(body.treatmentCategory, 160);
    const preferredContactMethod = cleanText(body.preferredContactMethod, 60);
    const language = cleanText(body.language, 80);
    const message = cleanText(body.message || body.medicalCondition, 3000);
    const sourceForm = cleanText(body.sourceForm || 'Website Form', 120);
    const formType = cleanText(
      body.formType || (body.medicalCondition || body.fullName ? 'Free Medical Opinion' : 'Enquiry Form'),
      80
    );
    const pagePath = cleanText(body.pagePath, 300);
    const sessionId = cleanText(body.sessionId, 80);

    let filesJson = '[]';
    if (Array.isArray(body.files)) {
      filesJson = JSON.stringify(body.files.slice(0, 20).map((f) => cleanText(f, 160)));
    } else if (typeof body.files === 'string' && body.files.trim()) {
      filesJson = JSON.stringify([cleanText(body.files, 300)]);
    }

    const ip = getClientIp(req);
    const geo = lookupGeo(ip);
    const uaInfo = parseUserAgent(req.headers['user-agent'] || '');

    // Enrich lead with session analytics (time spent, pages viewed, landing page, UTMs)
    let session = null;
    if (sessionId) {
      session = db
        .prepare('SELECT * FROM visitor_sessions WHERE session_id = ?')
        .get(sessionId);
    }

    const nowIso = new Date().toISOString();
    const referrer = cleanText(body.referrer || session?.referrer || req.headers.referer || '', 500);
    const utmSource = cleanText(body.utmSource || session?.utm_source || '', 120);
    const utmMedium = cleanText(body.utmMedium || session?.utm_medium || '', 120);
    const utmCampaign = cleanText(body.utmCampaign || session?.utm_campaign || '', 160);
    const landingPage = cleanText(body.landingPage || session?.landing_page || pagePath, 300);

    const timeOnSiteSec = Math.max(
      Number(session?.total_duration_sec || 0),
      Math.round(Number(body.timeOnSiteSec || 0))
    );
    const pagesViewed = Math.max(
      Number(session?.page_count || 0),
      Math.round(Number(body.pagesViewed || 0))
    );

    const result = db
      .prepare(
        `INSERT INTO leads (
          session_id, form_type, source_form, name, email, phone_whatsapp, country,
          treatment_category, preferred_contact_method, language, message, files_json,
          status, notes, ip_address, geo_country, geo_city, geo_region,
          page_path, landing_page, referrer, utm_source, utm_medium, utm_campaign,
          device_type, browser, os, time_on_site_sec, pages_viewed, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', '', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        sessionId || null,
        formType,
        sourceForm,
        name,
        email,
        phoneWhatsapp,
        country,
        treatmentCategory,
        preferredContactMethod,
        language,
        message,
        filesJson,
        ip || session?.ip_address || '',
        session?.country && session.country !== 'Unknown' ? session.country : geo.country,
        session?.city || geo.city,
        session?.region || geo.region,
        pagePath || session?.last_page || '',
        landingPage,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        session?.device_type || uaInfo.deviceType,
        session?.browser || uaInfo.browser,
        session?.os || uaInfo.os,
        timeOnSiteSec,
        pagesViewed,
        nowIso,
        nowIso
      );

    // Record lead conversion event
    db.prepare(
      `INSERT INTO events (session_id, event_type, event_label, page_path, destination, metadata_json, ip_address, created_at)
       VALUES (?, 'form_submit', ?, ?, '', ?, ?, ?)`
    ).run(
      sessionId || null,
      `${formType} (${sourceForm})`,
      pagePath,
      JSON.stringify({ leadId: Number(result.lastInsertRowid), country, treatmentCategory, referrerDomain: extractDomain(referrer) }),
      ip,
      nowIso
    );

    return res.status(201).json({
      ok: true,
      id: Number(result.lastInsertRowid),
      message: 'Submission saved successfully.'
    });
  } catch (err) {
    console.error('[leads/create]', err.message);
    return res.status(500).json({ error: 'Unable to save submission right now.' });
  }
});

export default router;
