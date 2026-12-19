import express from 'express';
import { dbAll, dbGet, dbRun, logAudit } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { cleanText, escapeCsvCell, getClientIp } from '../utils/security.js';
import { buildAnalyticsPdfBuffer } from '../utils/pdfReport.js';

const router = express.Router();

router.use(requireAuth);

const VALID_STATUSES = ['New', 'Contacted', 'In Review', 'Quoted', 'Closed', 'Spam'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function resolveDateRange(query = {}) {
  const daysParam = String(query.days || query.preset || '30').trim().toLowerCase();
  const rawStart = typeof query.startDate === 'string' ? query.startDate.trim() : '';
  const rawEnd = typeof query.endDate === 'string' ? query.endDate.trim() : '';

  if (daysParam === 'all') {
    return {
      sinceIso: null,
      untilIso: null,
      label: 'All Time',
      fileSlug: 'all-time'
    };
  }

  if (daysParam === 'custom' || (rawStart && rawEnd)) {
    if (!DATE_RE.test(rawStart) || !DATE_RE.test(rawEnd)) {
      return { error: 'Please select valid start and end dates (YYYY-MM-DD).' };
    }
    const startMs = Date.parse(`${rawStart}T00:00:00.000Z`);
    const endMs = Date.parse(`${rawEnd}T23:59:59.999Z`);
    if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
      return { error: 'Invalid date range.' };
    }
    if (startMs > endMs) {
      return { error: 'Start date must be before or equal to end date.' };
    }
    return {
      sinceIso: new Date(startMs).toISOString(),
      untilIso: new Date(endMs).toISOString(),
      label: `${rawStart} to ${rawEnd}`,
      fileSlug: `${rawStart}_to_${rawEnd}`
    };
  }

  const days = Math.max(1, Math.min(365, Number(daysParam) || 30));
  const untilDate = new Date();
  const sinceDate = new Date(untilDate.getTime() - days * 24 * 60 * 60 * 1000);
  const startLabel = sinceDate.toISOString().slice(0, 10);
  const endLabel = untilDate.toISOString().slice(0, 10);
  return {
    sinceIso: sinceDate.toISOString(),
    untilIso: null,
    label: `Last ${days} Days (${startLabel} to ${endLabel})`,
    fileSlug: `last-${days}-days-${endLabel}`
  };
}

function buildRangeClause(column, range) {
  const parts = [];
  const args = [];
  if (range.sinceIso) {
    parts.push(`${column} >= ?`);
    args.push(range.sinceIso);
  }
  if (range.untilIso) {
    parts.push(`${column} <= ?`);
    args.push(range.untilIso);
  }
  return {
    andSql: parts.length > 0 ? `AND ${parts.join(' AND ')}` : '',
    whereSql: parts.length > 0 ? `WHERE ${parts.join(' AND ')}` : '',
    args
  };
}

async function fetchAnalyticsBundle(range, hideBots) {
  const botClause = hideBots ? 'AND is_bot = 0' : '';
  const sessRange = buildRangeClause('started_at', range);
  const pvRange = buildRangeClause('pv.entered_at', range);
  const leadRange = buildRangeClause('created_at', range);
  const evRange = buildRangeClause('created_at', range);

  const [
    kpiSessions,
    kpiLeads,
    kpiNewLeads,
    whatsappClicks,
    phoneClicks,
    emailClicks,
    dailySessions,
    dailyLeads,
    topPages,
    topCountries,
    topCities,
    topSources,
    devices,
    browsers,
    recentLeads
  ] = await Promise.all([
    dbGet(
      `SELECT
         COUNT(*) AS total_sessions,
         COUNT(DISTINCT visitor_id) AS unique_visitors,
         COALESCE(AVG(NULLIF(total_duration_sec, 0)), 0) AS avg_session_duration_sec,
         COALESCE(SUM(page_count), 0) AS total_pageviews
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}`,
      sessRange.args
    ),
    dbGet(`SELECT COUNT(*) AS total_leads FROM leads ${leadRange.whereSql}`, leadRange.args),
    dbGet(
      `SELECT COUNT(*) AS new_leads FROM leads WHERE status = 'New' ${leadRange.andSql}`,
      leadRange.args
    ),
    dbGet(`SELECT COUNT(*) AS count FROM events WHERE event_type = 'whatsapp_click' ${evRange.andSql}`, evRange.args),
    dbGet(`SELECT COUNT(*) AS count FROM events WHERE event_type = 'phone_click' ${evRange.andSql}`, evRange.args),
    dbGet(`SELECT COUNT(*) AS count FROM events WHERE event_type = 'email_click' ${evRange.andSql}`, evRange.args),
    dbAll(
      `SELECT substr(started_at, 1, 10) AS day, COUNT(*) AS sessions, COUNT(DISTINCT visitor_id) AS visitors
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY day
       ORDER BY day ASC`,
      sessRange.args
    ),
    dbAll(
      `SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS leads
       FROM leads
       ${leadRange.whereSql}
       GROUP BY day
       ORDER BY day ASC`,
      leadRange.args
    ),
    dbAll(
      `SELECT
         pv.path,
         COUNT(*) AS views,
         COUNT(DISTINCT pv.session_id) AS unique_sessions,
         ROUND(COALESCE(AVG(NULLIF(pv.duration_sec, 0)), 0), 1) AS avg_duration_sec,
         ROUND(COALESCE(AVG(NULLIF(pv.scroll_depth, 0)), 0), 0) AS avg_scroll_depth
       FROM page_views pv
       JOIN visitor_sessions vs ON vs.session_id = pv.session_id
       WHERE 1=1 ${hideBots ? 'AND vs.is_bot = 0' : ''} ${pvRange.andSql}
       GROUP BY pv.path
       ORDER BY views DESC
       LIMIT 20`,
      pvRange.args
    ),
    dbAll(
      `SELECT
         COALESCE(NULLIF(country, ''), 'Unknown') AS country,
         country_code,
         COUNT(*) AS sessions,
         COUNT(DISTINCT visitor_id) AS visitors
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY country, country_code
       ORDER BY sessions DESC
       LIMIT 15`,
      sessRange.args
    ),
    dbAll(
      `SELECT
         COALESCE(NULLIF(city, ''), 'Unknown') AS city,
         COALESCE(region, '') AS region,
         COALESCE(NULLIF(country, ''), 'Unknown') AS country,
         COUNT(*) AS sessions
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY city, region, country
       ORDER BY sessions DESC
       LIMIT 15`,
      sessRange.args
    ),
    dbAll(
      `SELECT
         CASE
           WHEN COALESCE(utm_source, '') != '' THEN utm_source || COALESCE(' / ' || NULLIF(utm_medium, ''), '')
           WHEN COALESCE(referrer_domain, '') != '' THEN referrer_domain
           ELSE 'Direct / Bookmark'
         END AS source,
         COUNT(*) AS sessions
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY source
       ORDER BY sessions DESC
       LIMIT 15`,
      sessRange.args
    ),
    dbAll(
      `SELECT COALESCE(NULLIF(device_type, ''), 'unknown') AS device, COUNT(*) AS sessions
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY device
       ORDER BY sessions DESC`,
      sessRange.args
    ),
    dbAll(
      `SELECT COALESCE(NULLIF(browser, ''), 'Unknown') AS browser, COUNT(*) AS sessions
       FROM visitor_sessions
       WHERE 1=1 ${botClause} ${sessRange.andSql}
       GROUP BY browser
       ORDER BY sessions DESC
       LIMIT 8`,
      sessRange.args
    ),
    dbAll(
      `SELECT id, name, country, treatment_category, form_type, status, ip_address, geo_country, geo_city, time_on_site_sec, created_at
       FROM leads
       ${leadRange.whereSql}
       ORDER BY created_at DESC
       LIMIT 6`,
      leadRange.args
    )
  ]);

  const totalSessions = Number(kpiSessions?.total_sessions || 0);
  const totalLeads = Number(kpiLeads?.total_leads || 0);
  const conversionRate = totalSessions > 0 ? Number(((totalLeads / totalSessions) * 100).toFixed(2)) : 0;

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

  return {
    kpis: {
      uniqueVisitors: Number(kpiSessions?.unique_visitors || 0),
      totalSessions,
      totalPageviews: Number(kpiSessions?.total_pageviews || 0),
      avgSessionDurationSec: Math.round(Number(kpiSessions?.avg_session_duration_sec || 0)),
      totalLeads,
      newLeads: Number(kpiNewLeads?.new_leads || 0),
      whatsappClicks: Number(whatsappClicks?.count || 0),
      phoneClicks: Number(phoneClicks?.count || 0),
      emailClicks: Number(emailClicks?.count || 0),
      conversionRate
    },
    timeseries,
    topPages,
    topCountries,
    topCities,
    topSources,
    devices,
    browsers,
    recentLeads
  };
}

router.get('/overview', async (req, res) => {
  try {
    const range = resolveDateRange(req.query);
    if (range.error) return res.status(400).json({ error: range.error });
    const hideBots = req.query.hideBots !== 'false';
    const bundle = await fetchAnalyticsBundle(range, hideBots);
    return res.json({
      ok: true,
      rangeLabel: range.label,
      ...bundle
    });
  } catch (err) {
    console.error('[admin/overview]', err.message);
    return res.status(500).json({ error: 'Failed to load analytics overview.' });
  }
});

router.get('/reports/pdf', async (req, res) => {
  try {
    const range = resolveDateRange(req.query);
    if (range.error) return res.status(400).json({ error: range.error });
    const hideBots = req.query.hideBots !== 'false';
    const botClause = hideBots ? 'AND vs.is_bot = 0' : '';

    const sessRange = buildRangeClause('vs.started_at', range);
    const leadRange = buildRangeClause('created_at', range);
    const evRange = buildRangeClause('e.created_at', range);

    const [bundle, leads, sessions, events] = await Promise.all([
      fetchAnalyticsBundle(range, hideBots),
      dbAll(
        `SELECT * FROM leads ${leadRange.whereSql} ORDER BY created_at DESC LIMIT 500`,
        leadRange.args
      ),
      dbAll(
        `SELECT vs.*,
                (SELECT COUNT(*) FROM leads l WHERE l.session_id = vs.session_id) AS lead_count
         FROM visitor_sessions vs
         WHERE 1=1 ${botClause} ${sessRange.andSql}
         ORDER BY vs.started_at DESC
         LIMIT 150`,
        sessRange.args
      ),
      dbAll(
        `SELECT e.*, vs.country, vs.city
         FROM events e
         LEFT JOIN visitor_sessions vs ON vs.session_id = e.session_id
         WHERE 1=1 ${evRange.andSql}
         ORDER BY e.created_at DESC
         LIMIT 120`,
        evRange.args
      )
    ]);

    const pdfBuffer = await buildAnalyticsPdfBuffer({
      meta: {
        rangeLabel: range.label,
        hideBots,
        generatedAt: new Date().toISOString(),
        generatedBy: req.adminUser.username
      },
      ...bundle,
      leads,
      sessions,
      events
    });

    await logAudit(
      req.adminUser.username,
      'export_report_pdf',
      getClientIp(req),
      `Generated PDF report (${range.label}, bots=${hideBots ? 'hidden' : 'included'})`
    );

    const filename = `aarogyatra-report-${range.fileSlug}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', String(pdfBuffer.length));
    return res.send(pdfBuffer);
  } catch (err) {
    console.error('[admin/reports/pdf]', err);
    return res.status(500).json({ error: 'Failed to generate PDF report.' });
  }
});

router.get('/leads', async (req, res) => {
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
    const [totalRow, rows] = await Promise.all([
      dbGet(`SELECT COUNT(*) AS count FROM leads WHERE ${whereSql}`, params),
      dbAll(`SELECT * FROM leads WHERE ${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`, [...params, limit, offset])
    ]);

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

router.get('/leads/export/csv', async (req, res) => {
  try {
    const rows = await dbAll('SELECT * FROM leads ORDER BY created_at DESC');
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

    await logAudit(req.adminUser.username, 'export_leads_csv', getClientIp(req), `Exported ${rows.length} leads`);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="aarogyatra-leads-${new Date().toISOString().slice(0, 10)}.csv"`);
    return res.send(lines.join('\n'));
  } catch (err) {
    console.error('[admin/leads/export]', err.message);
    return res.status(500).json({ error: 'Failed to export CSV.' });
  }
});

router.get('/leads/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const lead = await dbGet('SELECT * FROM leads WHERE id = ?', [id]);
    if (!lead) return res.status(404).json({ error: 'Lead not found.' });

    let session = null;
    let pageViews = [];
    let events = [];

    if (lead.session_id) {
      [session, pageViews, events] = await Promise.all([
        dbGet('SELECT * FROM visitor_sessions WHERE session_id = ?', [lead.session_id]),
        dbAll('SELECT * FROM page_views WHERE session_id = ? ORDER BY entered_at ASC', [lead.session_id]),
        dbAll('SELECT * FROM events WHERE session_id = ? ORDER BY created_at ASC', [lead.session_id])
      ]);
    }

    return res.json({ ok: true, lead, session, pageViews, events });
  } catch (err) {
    console.error('[admin/leads/:id]', err.message);
    return res.status(500).json({ error: 'Failed to load lead details.' });
  }
});

router.patch('/leads/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const existing = await dbGet('SELECT id, status, notes FROM leads WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Lead not found.' });

    const status = req.body?.status !== undefined ? cleanText(req.body.status, 40) : existing.status;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }
    const notes = req.body?.notes !== undefined ? cleanText(req.body.notes, 4000) : existing.notes;
    const nowIso = new Date().toISOString();

    await dbRun('UPDATE leads SET status = ?, notes = ?, updated_at = ? WHERE id = ?', [status, notes, nowIso, id]);
    await logAudit(req.adminUser.username, 'lead_updated', getClientIp(req), `Lead #${id} -> status: ${status}`);

    const updated = await dbGet('SELECT * FROM leads WHERE id = ?', [id]);
    return res.json({ ok: true, lead: updated });
  } catch (err) {
    console.error('[admin/leads/:id PATCH]', err.message);
    return res.status(500).json({ error: 'Failed to update lead.' });
  }
});

router.delete('/leads/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid lead ID.' });

    const existing = await dbGet('SELECT id, name FROM leads WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Lead not found.' });

    await dbRun('DELETE FROM leads WHERE id = ?', [id]);
    await logAudit(req.adminUser.username, 'lead_deleted', getClientIp(req), `Deleted lead #${id} (${existing.name})`);
    return res.json({ ok: true });
  } catch (err) {
    console.error('[admin/leads/:id DELETE]', err.message);
    return res.status(500).json({ error: 'Failed to delete lead.' });
  }
});

router.get('/sessions', async (req, res) => {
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
    const [totalRow, rows] = await Promise.all([
      dbGet(`SELECT COUNT(*) AS count FROM visitor_sessions vs WHERE ${whereSql}`, params),
      dbAll(
        `SELECT vs.*,
                (SELECT COUNT(*) FROM leads l WHERE l.session_id = vs.session_id) AS lead_count,
                (SELECT COUNT(*) FROM events e WHERE e.session_id = vs.session_id) AS event_count
         FROM visitor_sessions vs
         WHERE ${whereSql}
         ORDER BY vs.last_seen_at DESC
         LIMIT ? OFFSET ?`,
        [...params, limit, offset]
      )
    ]);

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

router.get('/sessions/:sessionId', async (req, res) => {
  try {
    const sessionId = cleanText(req.params.sessionId, 80);
    const session = await dbGet('SELECT * FROM visitor_sessions WHERE session_id = ?', [sessionId]);
    if (!session) return res.status(404).json({ error: 'Session not found.' });

    const [pageViews, events, leads] = await Promise.all([
      dbAll('SELECT * FROM page_views WHERE session_id = ? ORDER BY entered_at ASC', [sessionId]),
      dbAll('SELECT * FROM events WHERE session_id = ? ORDER BY created_at ASC', [sessionId]),
      dbAll('SELECT id, name, form_type, status, treatment_category, created_at FROM leads WHERE session_id = ? ORDER BY created_at DESC', [sessionId])
    ]);

    return res.json({ ok: true, session, pageViews, events, leads });
  } catch (err) {
    console.error('[admin/sessions/:id]', err.message);
    return res.status(500).json({ error: 'Failed to load session journey.' });
  }
});

router.get('/events', async (req, res) => {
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
    const [totalRow, events] = await Promise.all([
      dbGet(`SELECT COUNT(*) AS count FROM events e WHERE ${whereSql}`, params),
      dbAll(
        `SELECT e.*, vs.country, vs.city, vs.device_type, vs.browser
         FROM events e
         LEFT JOIN visitor_sessions vs ON vs.session_id = e.session_id
         WHERE ${whereSql}
         ORDER BY e.created_at DESC
         LIMIT ? OFFSET ?`,
        [...params, limit, offset]
      )
    ]);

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

router.get('/audit', async (req, res) => {
  try {
    const logs = await dbAll('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100');
    return res.json({ ok: true, logs });
  } catch (err) {
    console.error('[admin/audit]', err.message);
    return res.status(500).json({ error: 'Failed to load audit logs.' });
  }
});

export default router;
