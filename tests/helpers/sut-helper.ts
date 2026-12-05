import { execSync } from 'child_process';
import path from 'path';

const BACKEND_DIR = path.resolve('C:/HCMUS/hk7/Testing/HW2/eshop-sut/backend');

/**
 * Resets the EShop SQLite database to its clean seeded state
 * so lockout counters, coupon usage, and imported products do not leak across runs.
 */
export function resetDatabase(): void {
  execSync('node database.js', {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
  });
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
  execSync(`node -e ${JSON.stringify(script)}`, {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
  });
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
  execSync(`node -e ${JSON.stringify(script)}`, {
    cwd: BACKEND_DIR,
    stdio: 'pipe',
  });
}
