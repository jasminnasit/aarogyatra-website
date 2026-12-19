import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { dbGet, dbRun, dbUrl, initDatabase } from '../server/db.js';
import { hashPassword } from '../server/utils/security.js';

async function main() {
  await initDatabase();

  let username = process.env.ADMIN_USERNAME || '';
  let password = process.env.ADMIN_PASSWORD || '';

  if (!username || !password) {
    const rl = readline.createInterface({ input, output });
    try {
      username = username || (await rl.question('Admin username [admin]: ')).trim() || 'admin';
      password = password || (await rl.question('Admin password (min 10 chars): ')).trim();
    } finally {
      rl.close();
    }
  }

  if (password.length < 10) {
    console.error('Error: Password must be at least 10 characters long.');
    process.exit(1);
  }

  const passwordHash = hashPassword(password);
  const nowIso = new Date().toISOString();

  const existing = await dbGet('SELECT id FROM admin_users WHERE username = ?', [username]);
  if (existing) {
    await dbRun('UPDATE admin_users SET password_hash = ? WHERE id = ?', [passwordHash, existing.id]);
    console.log(`\nUpdated password for admin user "${username}" on ${dbUrl}.`);
  } else {
    await dbRun('DELETE FROM admin_users');
    await dbRun('INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)', [
      username,
      passwordHash,
      nowIso
    ]);
    console.log(`\nCreated admin user "${username}" on ${dbUrl}.`);
  }

  console.log('\nFor Render / container deploys — add these to your service Environment Variables:');
  console.log(`ADMIN_USERNAME=${username}`);
  console.log(`ADMIN_PASSWORD_HASH=${passwordHash}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
