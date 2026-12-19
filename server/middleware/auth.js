import { config } from '../config.js';
import { dbGet } from '../db.js';
import { hashToken } from '../utils/security.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[config.sessionCookieName];
    if (!token || typeof token !== 'string') {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const tokenHash = hashToken(token);
    const nowIso = new Date().toISOString();

    const session = await dbGet(
      `SELECT s.token_hash, s.user_id, s.expires_at, u.username, u.last_login_at
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ?`,
      [tokenHash, nowIso]
    );

    if (!session) {
      res.clearCookie(config.sessionCookieName, {
        httpOnly: true,
        sameSite: 'lax',
        secure: config.secureCookies,
        path: '/'
      });
      return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
    }

    req.adminUser = {
      id: session.user_id,
      username: session.username,
      lastLoginAt: session.last_login_at,
      tokenHash: session.token_hash
    };

    return next();
  } catch (err) {
    console.error('[auth middleware]', err.message);
    return res.status(500).json({ error: 'Authentication service error.' });
  }
}
