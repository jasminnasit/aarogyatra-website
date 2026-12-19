import express from 'express';
import rateLimit from 'express-rate-limit';
import { config } from '../config.js';
import { dbGet, dbRun, logAudit } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import {
  cleanText,
  generateSessionToken,
  getClientIp,
  hashPassword,
  hashToken,
  verifyPassword
} from '../utils/security.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait 15 minutes and try again.' }
});

function setSessionCookie(res, token) {
  res.cookie(config.sessionCookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.secureCookies,
    maxAge: config.sessionTtlDays * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const username = cleanText(req.body?.username, 100);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const ip = getClientIp(req);

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const user = await dbGet('SELECT id, username, password_hash FROM admin_users WHERE username = ?', [username]);
    if (!user || !verifyPassword(password, user.password_hash)) {
      await logAudit(username, 'login_failed', ip, 'Invalid username or password');
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const token = generateSessionToken();
    const tokenHash = hashToken(token);
    const now = new Date();
    const expires = new Date(now.getTime() + config.sessionTtlDays * 24 * 60 * 60 * 1000);

    await dbRun(
      'INSERT INTO admin_sessions (token_hash, user_id, ip_address, user_agent, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)',
      [tokenHash, user.id, ip, cleanText(req.headers['user-agent'], 300), now.toISOString(), expires.toISOString()]
    );

    await dbRun('UPDATE admin_users SET last_login_at = ? WHERE id = ?', [now.toISOString(), user.id]);

    setSessionCookie(res, token);
    await logAudit(user.username, 'login_success', ip, 'Admin session started');

    return res.json({
      ok: true,
      user: {
        username: user.username,
        lastLoginAt: now.toISOString()
      }
    });
  } catch (err) {
    console.error('[auth/login]', err.message);
    return res.status(500).json({ error: 'Login service error.' });
  }
});

router.post('/logout', async (req, res) => {
  try {
    const token = req.cookies?.[config.sessionCookieName];
    if (token) {
      const tokenHash = hashToken(token);
      await dbRun('DELETE FROM admin_sessions WHERE token_hash = ?', [tokenHash]);
    }
  } catch (err) {
    console.error('[auth/logout]', err.message);
  }
  res.clearCookie(config.sessionCookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.secureCookies,
    path: '/'
  });
  return res.json({ ok: true });
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({
    ok: true,
    user: {
      username: req.adminUser.username,
      lastLoginAt: req.adminUser.lastLoginAt
    }
  });
});

router.post('/change-password', requireAuth, async (req, res) => {
  try {
    const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    const ip = getClientIp(req);

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required.' });
    }
    if (newPassword.length < 10) {
      return res.status(400).json({ error: 'New password must be at least 10 characters long.' });
    }

    const user = await dbGet('SELECT id, username, password_hash FROM admin_users WHERE id = ?', [req.adminUser.id]);
    if (!user || !verifyPassword(currentPassword, user.password_hash)) {
      await logAudit(req.adminUser.username, 'password_change_failed', ip, 'Incorrect current password');
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }

    const newHash = hashPassword(newPassword);
    await dbRun('UPDATE admin_users SET password_hash = ? WHERE id = ?', [newHash, user.id]);

    // Invalidate all other sessions except current
    await dbRun('DELETE FROM admin_sessions WHERE user_id = ? AND token_hash != ?', [
      user.id,
      req.adminUser.tokenHash
    ]);

    await logAudit(user.username, 'password_changed', ip, 'Admin password rotated; other sessions invalidated');
    return res.json({ ok: true, message: 'Password updated successfully.' });
  } catch (err) {
    console.error('[auth/change-password]', err.message);
    return res.status(500).json({ error: 'Failed to update password.' });
  }
});

export default router;
