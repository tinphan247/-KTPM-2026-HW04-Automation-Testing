import { spawnSync } from 'child_process';
import path from 'path';

const BACKEND_DIR = path.resolve('C:/HCMUS/hk7/Testing/HW2/eshop-sut/backend');

function runNodeScript(script: string): void {
  const res = spawnSync('node', ['-e', script], {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
  });
  if (res.status !== 0) {
    throw new Error(res.stderr?.toString() || 'Failed to run DB helper script');
  }
}

/**
 * Resets the EShop SQLite database to its clean seeded state
 * so lockout counters, coupon usage, and imported products do not leak across runs.
 */
export function resetDatabase(): void {
  const res = spawnSync('node', ['database.js'], {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
  });
  if (res.status !== 0) {
    throw new Error(res.stderr?.toString() || 'Failed to reset database');
  }
}

/**
 * Unlocks and resets login_attempts for a specific user email without wiping other data.
 */
export function resetUserLockout(email: string): void {
  const script = `
    const sqlite3 = require('sqlite3').verbose();
    const db = new sqlite3.Database('database.sqlite');
    db.run('UPDATE users SET login_attempts = 0, locked_until = NULL WHERE email = ?', [${JSON.stringify(email)}], (err) => {
      if (err) { console.error(err); process.exit(1); }
      db.close();
    });
  `;
  runNodeScript(script);
}

/**
 * Cleans up products added after the initial 5 seeded products.
 */
export function resetImportedProducts(): void {
  const script = `
    const sqlite3 = require('sqlite3').verbose();
    const db = new sqlite3.Database('database.sqlite');
    db.run('DELETE FROM products WHERE id > 5', (err) => {
      if (err) { console.error(err); process.exit(1); }
      db.close();
    });
  `;
  runNodeScript(script);
}

/**
 * Clears coupon_usage records so coupon usage-limit tests remain repeatable.
 */
export function resetCouponUsage(): void {
  const script = `
    const sqlite3 = require('sqlite3').verbose();
    const db = new sqlite3.Database('database.sqlite');
    db.run('DELETE FROM coupon_usage', (err) => {
      if (err) { console.error(err); process.exit(1); }
      db.close();
    });
  `;
  runNodeScript(script);
}
