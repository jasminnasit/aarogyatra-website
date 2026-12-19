import express from 'express';
import rateLimit from 'express-rate-limit';
import { config } from '../config.js';
import { db, logAudit } from '../db.js';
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

router.post('/login', loginLimiter, (req, res) => {
  const username = cleanText(req.body?.username, 100);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const ip = getClientIp(req);

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const user = db.prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ?').get(username);
  if (!user || !verifyPassword(password, user.password_hash)) {
    logAudit(username, 'login_failed', ip, 'Invalid username or password');
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const token = generateSessionToken();
  const tokenHash = hashToken(token);
  const now = new Date();
  const expires = new Date(now.getTime() + config.sessionTtlDays * 24 * 60 * 60 * 1000);

  db.prepare(
    'INSERT INTO admin_sessions (token_hash, user_id, ip_address, user_agent, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(tokenHash, user.id, ip, cleanText(req.headers['user-agent'], 300), now.toISOString(), expires.toISOString());

  db.prepare('UPDATE admin_users SET last_login_at = ? WHERE id = ?').run(now.toISOString(), user.id);

  setSessionCookie(res, token);
  logAudit(user.username, 'login_success', ip, 'Admin session started');

  return res.json({
    ok: true,
    user: {
      username: user.username,
      lastLoginAt: now.toISOString()
    }
  });
});

router.post('/logout', (req, res) => {
  const token = req.cookies?.[config.sessionCookieName];
  if (token) {
    const tokenHash = hashToken(token);
    db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(tokenHash);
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

router.post('/change-password', requireAuth, (req, res) => {
  const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  const ip = getClientIp(req);

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current password and new password are required.' });
  }
  if (newPassword.length < 10) {
    return res.status(400).json({ error: 'New password must be at least 10 characters long.' });
  }

  const user = db.prepare('SELECT id, username, password_hash FROM admin_users WHERE id = ?').get(req.adminUser.id);
  if (!user || !verifyPassword(currentPassword, user.password_hash)) {
    logAudit(req.adminUser.username, 'password_change_failed', ip, 'Incorrect current password');
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }

  const newHash = hashPassword(newPassword);
  db.prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?').run(newHash, user.id);

  // Invalidate all other sessions except current
  db.prepare('DELETE FROM admin_sessions WHERE user_id = ? AND token_hash != ?').run(
    user.id,
    req.adminUser.tokenHash
  );

  logAudit(user.username, 'password_changed', ip, 'Admin password rotated; other sessions invalidated');
  return res.json({ ok: true, message: 'Password updated successfully.' });
});

export default router;
