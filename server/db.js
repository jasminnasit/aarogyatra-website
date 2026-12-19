import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@libsql/client';
import { config } from './config.js';
import { hashPassword } from './utils/security.js';

const usingTurso = Boolean(config.tursoDatabaseUrl);

if (!usingTurso) {
  const dbDir = path.dirname(config.dbPath);
  fs.mkdirSync(dbDir, { recursive: true });
}

export const dbUrl = usingTurso ? config.tursoDatabaseUrl : `file:${config.dbPath}`;

export const dbClient = createClient({
  url: dbUrl,
  authToken: usingTurso ? config.tursoAuthToken || undefined : undefined
});

// Convert libSQL row objects (which may contain BigInt values) to clean JS objects
function normalizeRow(row) {
  if (!row) return null;
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    out[k] = typeof v === 'bigint' ? Number(v) : v;
  }
  return out;
}

export async function dbGet(sql, args = []) {
  const res = await dbClient.execute({ sql, args });
  return res.rows.length > 0 ? normalizeRow(res.rows[0]) : null;
}

export async function dbAll(sql, args = []) {
  const res = await dbClient.execute({ sql, args });
  return res.rows.map(normalizeRow);
}

export async function dbRun(sql, args = []) {
  const res = await dbClient.execute({ sql, args });
  return {
    lastInsertRowid: res.lastInsertRowid !== undefined ? Number(res.lastInsertRowid) : null,
    rowsAffected: Number(res.rowsAffected || 0)
  };
}

export async function initDatabase() {
  if (!usingTurso) {
    await dbClient.execute('PRAGMA journal_mode = WAL;').catch(() => {});
    await dbClient.execute('PRAGMA busy_timeout = 5000;').catch(() => {});
  }
  await dbClient.execute('PRAGMA foreign_keys = ON;').catch(() => {});

  const schemaStatements = [
    `CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      last_login_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS visitor_sessions (
      session_id TEXT PRIMARY KEY,
      visitor_id TEXT NOT NULL,
      ip_address TEXT,
      country TEXT,
      country_code TEXT,
      region TEXT,
      city TEXT,
      timezone TEXT,
      user_agent TEXT,
      device_type TEXT,
      browser TEXT,
      os TEXT,
      screen_size TEXT,
      language TEXT,
      referrer TEXT,
      referrer_domain TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      utm_term TEXT,
      utm_content TEXT,
      landing_page TEXT,
      last_page TEXT,
      page_count INTEGER NOT NULL DEFAULT 0,
      total_duration_sec INTEGER NOT NULL DEFAULT 0,
      started_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      is_bot INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL,
      path TEXT NOT NULL,
      title TEXT,
      entered_at TEXT NOT NULL,
      exited_at TEXT,
      duration_sec INTEGER NOT NULL DEFAULT 0,
      scroll_depth INTEGER NOT NULL DEFAULT 0,
      referrer TEXT,
      FOREIGN KEY (session_id) REFERENCES visitor_sessions(session_id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT,
      event_type TEXT NOT NULL,
      event_label TEXT,
      page_path TEXT,
      destination TEXT,
      metadata_json TEXT,
      ip_address TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT,
      form_type TEXT NOT NULL,
      source_form TEXT,
      name TEXT NOT NULL,
      email TEXT,
      phone_whatsapp TEXT,
      country TEXT,
      treatment_category TEXT,
      preferred_contact_method TEXT,
      language TEXT,
      message TEXT,
      files_json TEXT,
      status TEXT NOT NULL DEFAULT 'New',
      notes TEXT,
      ip_address TEXT,
      geo_country TEXT,
      geo_city TEXT,
      geo_region TEXT,
      page_path TEXT,
      landing_page TEXT,
      referrer TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      device_type TEXT,
      browser TEXT,
      os TEXT,
      time_on_site_sec INTEGER NOT NULL DEFAULT 0,
      pages_viewed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      admin_username TEXT,
      action TEXT NOT NULL,
      ip_address TEXT,
      details TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON visitor_sessions(started_at)`,
    `CREATE INDEX IF NOT EXISTS idx_sessions_visitor_id ON visitor_sessions(visitor_id)`,
    `CREATE INDEX IF NOT EXISTS idx_sessions_ip ON visitor_sessions(ip_address)`,
    `CREATE INDEX IF NOT EXISTS idx_page_views_session ON page_views(session_id)`,
    `CREATE INDEX IF NOT EXISTS idx_page_views_path ON page_views(path)`,
    `CREATE INDEX IF NOT EXISTS idx_events_created_at ON events(created_at)`,
    `CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type)`,
    `CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at)`,
    `CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status)`,
    `CREATE INDEX IF NOT EXISTS idx_leads_session ON leads(session_id)`
  ];

  await dbClient.batch(schemaStatements, 'write');

  // Clean up expired admin sessions on startup
  await dbRun('DELETE FROM admin_sessions WHERE expires_at <= ?', [new Date().toISOString()]);

  // Seed or sync admin user ONLY if explicitly configured via env variables
  const existingAdmin = await dbGet('SELECT id, username FROM admin_users LIMIT 1');
  if (!existingAdmin) {
    const hashFromEnv =
      config.adminPasswordHash && config.adminPasswordHash.startsWith('scrypt:')
        ? config.adminPasswordHash
        : config.adminPassword
          ? hashPassword(config.adminPassword)
          : '';

    if (hashFromEnv) {
      await dbRun(
        'INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)',
        [config.adminUsername, hashFromEnv, new Date().toISOString()]
      );
      console.log(`[auth] Initialized admin account "${config.adminUsername}" from environment.`);
    } else {
      console.warn(
        '[auth] No admin user exists yet. Set ADMIN_USERNAME & ADMIN_PASSWORD_HASH (or run: npm run setup-admin) to enable /admin login.'
      );
    }
  }
}

export async function logAudit(adminUsername, action, ipAddress = '', details = '') {
  try {
    await dbRun(
      'INSERT INTO audit_logs (admin_username, action, ip_address, details, created_at) VALUES (?, ?, ?, ?, ?)',
      [adminUsername || 'unknown', action, ipAddress || '', details || '', new Date().toISOString()]
    );
  } catch (err) {
    console.error('[audit] Failed to write audit log:', err.message);
  }
}
