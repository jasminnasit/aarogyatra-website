import express from 'express';
import { db, logAudit } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { cleanText, escapeCsvCell, getClientIp } from '../utils/security.js';

const router = express.Router();

router.use(requireAuth);

const VALID_STATUSES = ['New', 'Contacted', 'In Review', 'Quoted', 'Closed', 'Spam'];

function getSinceIso(daysParam) {
  if (!daysParam || daysParam === 'all') return null;
  const days = Math.max(1, Math.min(365, Number(daysParam) || 30));
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

router.get('/overview', (req, res) => {
  try {
    const sinceIso = getSinceIso(req.query.days || '30');
    const hideBots = req.query.hideBots !== 'false';
    const botClause = hideBots ? 'AND is_bot = 0' : '';
    const dateFilter = sinceIso ? 'AND started_at >= ?' : '';
    const dateArgs = sinceIso ? [sinceIso] : [];

    const pvDateFilter = sinceIso ? 'AND pv.entered_at >= ?' : '';
    const leadDateFilter = sinceIso ? 'WHERE created_at >= ?' : '';
    const evDateFilter = sinceIso ? 'AND created_at >= ?' : '';

    const kpiSessions = db
      .prepare(
        `SELECT
           COUNT(*) AS total_sessions,
           COUNT(DISTINCT visitor_id) AS unique_visitors,
           COALESCE(AVG(NULLIF(total_duration_sec, 0)), 0) AS avg_session_duration_sec,
           COALESCE(SUM(page_count), 0) AS total_pageviews
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}`
      )
      .get(...dateArgs);

    const kpiLeads = db
      .prepare(`SELECT COUNT(*) AS total_leads FROM leads ${leadDateFilter}`)
      .get(...dateArgs);

    const kpiNewLeads = db
      .prepare(`SELECT COUNT(*) AS new_leads FROM leads WHERE status = 'New' ${sinceIso ? 'AND created_at >= ?' : ''}`)
      .get(...dateArgs);

    const whatsappClicks = db
      .prepare(`SELECT COUNT(*) AS count FROM events WHERE event_type = 'whatsapp_click' ${evDateFilter}`)
      .get(...dateArgs);

    const phoneClicks = db
      .prepare(`SELECT COUNT(*) AS count FROM events WHERE event_type = 'phone_click' ${evDateFilter}`)
      .get(...dateArgs);

    const totalSessions = Number(kpiSessions?.total_sessions || 0);
    const totalLeads = Number(kpiLeads?.total_leads || 0);
    const conversionRate = totalSessions > 0 ? Number(((totalLeads / totalSessions) * 100).toFixed(2)) : 0;

    // Daily trend (last N days, capped at 90 for chart readability)
    const dailySessions = db
      .prepare(
        `SELECT substr(started_at, 1, 10) AS day, COUNT(*) AS sessions, COUNT(DISTINCT visitor_id) AS visitors
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}
         GROUP BY day
         ORDER BY day ASC`
      )
      .all(...dateArgs);

    const dailyLeads = db
      .prepare(
        `SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS leads
         FROM leads
         ${leadDateFilter}
         GROUP BY day
         ORDER BY day ASC`
      )
      .all(...dateArgs);

    const dayMap = new Map();
    for (const row of dailySessions) {
      dayMap.set(row.day, { day: row.day, sessions: row.sessions, visitors: row.visitors, leads: 0 });
    }
    for (const row of dailyLeads) {
      const existing = dayMap.get(row.day) || { day: row.day, sessions: 0, visitors: 0, leads: 0 };
      existing.leads = row.leads;
      dayMap.set(row.day, existing);
    }
    const timeseries = Array.from(dayMap.values()).sort((a, b) => a.day.localeCompare(b.day));

    // Top pages with avg time spent & scroll depth
    const topPages = db
      .prepare(
        `SELECT
           pv.path,
           COUNT(*) AS views,
           COUNT(DISTINCT pv.session_id) AS unique_sessions,
           ROUND(COALESCE(AVG(NULLIF(pv.duration_sec, 0)), 0), 1) AS avg_duration_sec,
           ROUND(COALESCE(AVG(NULLIF(pv.scroll_depth, 0)), 0), 0) AS avg_scroll_depth
         FROM page_views pv
         JOIN visitor_sessions vs ON vs.session_id = pv.session_id
         WHERE 1=1 ${hideBots ? 'AND vs.is_bot = 0' : ''} ${pvDateFilter}
         GROUP BY pv.path
         ORDER BY views DESC
         LIMIT 12`
      )
      .all(...dateArgs);

    // Top countries
    const topCountries = db
      .prepare(
        `SELECT
           COALESCE(NULLIF(country, ''), 'Unknown') AS country,
           country_code,
           COUNT(*) AS sessions,
           COUNT(DISTINCT visitor_id) AS visitors
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}
         GROUP BY country, country_code
         ORDER BY sessions DESC
         LIMIT 10`
      )
      .all(...dateArgs);

    // Traffic sources (UTM source or referrer domain or Direct)
    const topSources = db
      .prepare(
        `SELECT
           CASE
             WHEN COALESCE(utm_source, '') != '' THEN utm_source || COALESCE(' / ' || NULLIF(utm_medium, ''), '')
             WHEN COALESCE(referrer_domain, '') != '' THEN referrer_domain
             ELSE 'Direct / Bookmark'
           END AS source,
           COUNT(*) AS sessions
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}
         GROUP BY source
         ORDER BY sessions DESC
         LIMIT 10`
      )
      .all(...dateArgs);

    const devices = db
      .prepare(
        `SELECT COALESCE(NULLIF(device_type, ''), 'unknown') AS device, COUNT(*) AS sessions
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}
         GROUP BY device
         ORDER BY sessions DESC`
      )
      .all(...dateArgs);

    const browsers = db
      .prepare(
        `SELECT COALESCE(NULLIF(browser, ''), 'Unknown') AS browser, COUNT(*) AS sessions
         FROM visitor_sessions
         WHERE 1=1 ${botClause} ${dateFilter}
         GROUP BY browser
         ORDER BY sessions DESC
         LIMIT 6`
      )
      .all(...dateArgs);

    const recentLeads = db
      .prepare(
        `SELECT id, name, country, treatment_category, form_type, status, ip_address, geo_country, geo_city, time_on_site_sec, created_at
         FROM leads
         ORDER BY created_at DESC
         LIMIT 6`
      )
      .all();

    return res.json({
      ok: true,
      kpis: {
        uniqueVisitors: Number(kpiSessions?.unique_visitors || 0),
        totalSessions,
        totalPageviews: Number(kpiSessions?.total_pageviews || 0),
        avgSessionDurationSec: Math.round(Number(kpiSessions?.avg_session_duration_sec || 0)),
        totalLeads,
        newLeads: Number(kpiNewLeads?.new_leads || 0),
        whatsappClicks: Number(whatsappClicks?.count || 0),
        phoneClicks: Number(phoneClicks?.count || 0),
        conversionRate
      },
      timeseries,
      topPages,
      topCountries,
      topSources,
      devices,
      browsers,
      recentLeads
    });
  } catch (err) {
    console.error('[admin/overview]', err.message);
    return res.status(500).json({ error: 'Failed to load analytics overview.' });
  }
});

router.get('/leads', (req, res) => {
  try {
    const status = cleanText(req.query.status, 40);
    const formType = cleanText(req.query.formType, 80);
    const search = cleanText(req.query.search, 120);
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.max(1, Math.min(100, Number(req.query.limit || 25)));
    const offset = (page - 1) * limit;

    const where = ['1=1'];
    const params = [];

    if (status && status !== 'All') {
      where.push('status = ?');
      params.push(status);
    }
    if (formType && formType !== 'All') {
      where.push('form_type = ?');
      params.push(formType);
    }
    if (search) {
      where.push('(name LIKE ? OR email LIKE ? OR phone_whatsapp LIKE ? OR country LIKE ? OR ip_address LIKE ? OR treatment_category LIKE ? OR message LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like, like, like, like, like);
    }

    const whereSql = where.join(' AND ');
    const totalRow = db.prepare(`SELECT COUNT(*) AS count FROM leads WHERE ${whereSql}`).get(...params);
    const rows = db
      .prepare(`SELECT * FROM leads WHERE ${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
      .all(...params, limit, offset);

    return res.json({
      ok: true,
      total: Number(totalRow?.count || 0),
      page,
      limit,
      leads: rows
    });
  } catch (err) {
    console.error('[admin/leads]', err.message);
    return res.status(500).json({ error: 'Failed to load leads.' });
  }
});

router.get('/leads/export/csv', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
    const headers = [
      'ID', 'Created At', 'Status', 'Form Type', 'Source Form', 'Name', 'Email',
      'Phone / WhatsApp', 'Country', 'Treatment Category', 'Preferred Contact',
      'Language', 'Message', 'IP Address', 'Geo Country', 'Geo City', 'Geo Region',
      'Submitted From Page', 'Landing Page', 'Referrer', 'UTM Source', 'UTM Medium',
      'UTM Campaign', 'Device', 'Browser', 'OS', 'Time On Site (sec)', 'Pages Viewed', 'Notes'
    ];
    const lines = [headers.map(escapeCsvCell).join(',')];
    for (const r of rows) {
      lines.push(
        [
          r.id, r.created_at, r.status, r.form_type, r.source_form, r.name, r.email,
          r.phone_whatsapp, r.country, r.treatment_category, r.preferred_contact_method,
          r.language, r.message, r.ip_address, r.geo_country, r.geo_city, r.geo_region,
          r.page_path, r.landing_page, r.referrer, r.utm_source, r.utm_medium,
          r.utm_campaign, r.device_type, r.browser, r.os, r.time_on_site_sec, r.pages_viewed, r.notes
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }

    logAudit(req.adminUser.username, 'export_leads_csv', getClientIp(req), `Exported ${rows.length} leads`);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="aarogyatra-leads-${new Date().toISOString().slice(0, 10)}.csv"`);
    return res.send(lines.join('\n'));
  } catch (err) {
    console.error('[admin/leads/export]', err.message);
    return res.status(500).json({ error: 'Failed to export CSV.' });
  }
});

router.get('/leads/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const lead = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
    if (!lead) return res.status(404).json({ error: 'Lead not found.' });

    let session = null;
    let pageViews = [];
    let events = [];

    if (lead.session_id) {
      session = db.prepare('SELECT * FROM visitor_sessions WHERE session_id = ?').get(lead.session_id);
      pageViews = db
        .prepare('SELECT * FROM page_views WHERE session_id = ? ORDER BY entered_at ASC')
        .all(lead.session_id);
      events = db
        .prepare('SELECT * FROM events WHERE session_id = ? ORDER BY created_at ASC')
        .all(lead.session_id);
    }

    return res.json({ ok: true, lead, session, pageViews, events });
  } catch (err) {
    console.error('[admin/leads/:id]', err.message);
    return res.status(500).json({ error: 'Failed to load lead details.' });
  }
});

router.patch('/leads/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const existing = db.prepare('SELECT id, status, notes FROM leads WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Lead not found.' });

    const status = req.body?.status !== undefined ? cleanText(req.body.status, 40) : existing.status;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }
    const notes = req.body?.notes !== undefined ? cleanText(req.body.notes, 4000) : existing.notes;
    const nowIso = new Date().toISOString();

    db.prepare('UPDATE leads SET status = ?, notes = ?, updated_at = ? WHERE id = ?').run(status, notes, nowIso, id);
    logAudit(req.adminUser.username, 'lead_updated', getClientIp(req), `Lead #${id} -> status: ${status}`);

    const updated = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
    return res.json({ ok: true, lead: updated });
  } catch (err) {
    console.error('[admin/leads/:id PATCH]', err.message);
    return res.status(500).json({ error: 'Failed to update lead.' });
  }
});

router.delete('/leads/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const existing = db.prepare('SELECT id, name FROM leads WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Lead not found.' });

    db.prepare('DELETE FROM leads WHERE id = ?').run(id);
    logAudit(req.adminUser.username, 'lead_deleted', getClientIp(req), `Deleted lead #${id} (${existing.name})`);
    return res.json({ ok: true });
  } catch (err) {
    console.error('[admin/leads/:id DELETE]', err.message);
    return res.status(500).json({ error: 'Failed to delete lead.' });
  }
});

router.get('/sessions', (req, res) => {
  try {
    const search = cleanText(req.query.search, 120);
    const country = cleanText(req.query.country, 80);
    const device = cleanText(req.query.device, 40);
    const hideBots = req.query.hideBots !== 'false';
    const onlyLeads = req.query.onlyLeads === 'true';
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.max(1, Math.min(100, Number(req.query.limit || 25)));
    const offset = (page - 1) * limit;

    const where = ['1=1'];
    const params = [];

    if (hideBots) where.push('vs.is_bot = 0');
    if (country && country !== 'All') {
      where.push('vs.country = ?');
      params.push(country);
    }
    if (device && device !== 'All') {
      where.push('vs.device_type = ?');
      params.push(device);
    }
    if (onlyLeads) {
      where.push('EXISTS (SELECT 1 FROM leads l WHERE l.session_id = vs.session_id)');
    }
    if (search) {
      where.push('(vs.ip_address LIKE ? OR vs.country LIKE ? OR vs.city LIKE ? OR vs.landing_page LIKE ? OR vs.referrer_domain LIKE ? OR vs.utm_source LIKE ? OR vs.browser LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like, like, like, like, like);
    }

    const whereSql = where.join(' AND ');
    const totalRow = db.prepare(`SELECT COUNT(*) AS count FROM visitor_sessions vs WHERE ${whereSql}`).get(...params);
    const rows = db
      .prepare(
        `SELECT vs.*,
                (SELECT COUNT(*) FROM leads l WHERE l.session_id = vs.session_id) AS lead_count,
                (SELECT COUNT(*) FROM events e WHERE e.session_id = vs.session_id) AS event_count
         FROM visitor_sessions vs
         WHERE ${whereSql}
         ORDER BY vs.last_seen_at DESC
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return res.json({
      ok: true,
      total: Number(totalRow?.count || 0),
      page,
      limit,
      sessions: rows
    });
  } catch (err) {
    console.error('[admin/sessions]', err.message);
    return res.status(500).json({ error: 'Failed to load sessions.' });
  }
});

router.get('/sessions/:sessionId', (req, res) => {
  try {
    const sessionId = cleanText(req.params.sessionId, 80);
    const session = db.prepare('SELECT * FROM visitor_sessions WHERE session_id = ?').get(sessionId);
    if (!session) return res.status(404).json({ error: 'Session not found.' });

    const pageViews = db
      .prepare('SELECT * FROM page_views WHERE session_id = ? ORDER BY entered_at ASC')
      .all(sessionId);
    const events = db
      .prepare('SELECT * FROM events WHERE session_id = ? ORDER BY created_at ASC')
      .all(sessionId);
    const leads = db
      .prepare('SELECT id, name, form_type, status, treatment_category, created_at FROM leads WHERE session_id = ? ORDER BY created_at DESC')
      .all(sessionId);

    return res.json({ ok: true, session, pageViews, events, leads });
  } catch (err) {
    console.error('[admin/sessions/:id]', err.message);
    return res.status(500).json({ error: 'Failed to load session journey.' });
  }
});

router.get('/events', (req, res) => {
  try {
    const type = cleanText(req.query.type, 80);
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.max(1, Math.min(100, Number(req.query.limit || 40)));
    const offset = (page - 1) * limit;

    const where = ['1=1'];
    const params = [];
    if (type && type !== 'All') {
      where.push('e.event_type = ?');
      params.push(type);
    }

    const whereSql = where.join(' AND ');
    const totalRow = db.prepare(`SELECT COUNT(*) AS count FROM events e WHERE ${whereSql}`).get(...params);
    const events = db
      .prepare(
        `SELECT e.*, vs.country, vs.city, vs.device_type, vs.browser
         FROM events e
         LEFT JOIN visitor_sessions vs ON vs.session_id = e.session_id
         WHERE ${whereSql}
         ORDER BY e.created_at DESC
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    return res.json({
      ok: true,
      total: Number(totalRow?.count || 0),
      page,
      limit,
      events
    });
  } catch (err) {
    console.error('[admin/events]', err.message);
    return res.status(500).json({ error: 'Failed to load events.' });
  }
});

router.get('/audit', (req, res) => {
  try {
    const logs = db.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100').all();
    return res.json({ ok: true, logs });
  } catch (err) {
    console.error('[admin/audit]', err.message);
    return res.status(500).json({ error: 'Failed to load audit logs.' });
  }
});

export default router;
