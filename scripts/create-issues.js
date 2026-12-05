const { execSync } = require('child_process');
const fs = require('fs');

const credOut = execSync('git credential fill', {
  input: 'protocol=https\nhost=github.com\n\n',
}).toString();

const passLine = credOut.split(/\r?\n/).find((l) => l.startsWith('password='));
if (!passLine) {
  console.error('No GitHub token found in git credential helper');
  process.exit(1);
}
const token = passLine.slice('password='.length).trim();
const repo = 'tinphan247/-KTPM-2026-HW04-Automation-Testing';
const baseImg = `https://raw.githubusercontent.com/${repo}/main/screenshots`;

const issues = [
  {
    id: 'BUG-FR02-01',
    title: '[FR-02] Login UI swallows HTTP 403 account lockout message and shows generic error',
    labels: ['bug'],
    body: [
      '### Summary',
      'When an account is locked after failed login attempts, the backend returns HTTP 403 (`Tài khoản đã bị khóa. Vui lòng thử lại sau.`), but `frontend-web/src/pages/Login.jsx` catches all errors with a hardcoded generic message (`Đăng nhập thất bại. Vui lòng kiểm tra lại.`).',
      '',
      '### Failing Test',
      '- `FR02-UI-13` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR02-01](${baseImg}/BUG-FR02-01.png)`,
    ].join('\n'),
  },
  {
    id: 'BUG-FR02-02',
    title: '[FR-02] Password input field uses type="text" instead of type="password"',
    labels: ['bug'],
    body: [
      '### Summary',
      'In `frontend-web/src/pages/Login.jsx` line 40, the password `<input>` has `type="text"`, exposing plaintext passwords on screen.',
      '',
      '### Failing Test',
      '- `FR02-UI-14` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR02-02](${baseImg}/BUG-FR02-02.png)`,
    ].join('\n'),
  },
  {
    id: 'BUG-FR09-01',
    title: '[FR-09] Exact min_order_amount boundary (500,000 VND) fails and hangs request',
    labels: ['bug'],
    body: [
      '### Summary',
      'In `backend/server.js` line 379, `POST /api/apply-coupon` checks `if (total_amount > coupon.min_order_amount)` using strict `>` instead of `>=` and has no `else` branch, causing exact boundary `500,000` (and below-minimum totals) to hang without response.',
      '',
      '### Failing Test',
      '- `FR09-UI-08` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR09-01](${baseImg}/BUG-FR09-01.png)`,
    ].join('\n'),
  },
  {
    id: 'BUG-FR09-02',
    title: '[FR-09] Percent coupon calculation uses (1 - discount_value) instead of (discount_value / 100)',
    labels: ['bug'],
    body: [
      '### Summary',
      'Applying `SAVE10` (10%) on `1,000,000 VND` returns `Tiết kiệm: -9,000,000 ₫` and `Thành tiền: 10,000,000 ₫` because `backend/server.js` computes `total_amount * (1 - coupon.discount_value)`.',
      '',
      '### Failing Test',
      '- `FR09-UI-10` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR09-02](${baseImg}/BUG-FR09-02.png)`,
    ].join('\n'),
  },
  {
    id: 'BUG-FR16-01',
    title: '[FR-16] Naive CSV split(",") corrupts RFC 4180 quoted commas in product import',
    labels: ['bug'],
    body: [
      '### Summary',
      '`frontend-admin/src/App.jsx` splits CSV lines using `line.split(",")`, breaking quoted fields like `"Laptop Gaming, 16GB RAM"` across columns.',
      '',
      '### Failing Test',
      '- `FR16-UI-11` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR16-01](${baseImg}/BUG-FR16-01.png)`,
    ].join('\n'),
  },
  {
    id: 'BUG-FR16-02',
    title: '[FR-16] CSV product import accepts negative prices without validation',
    labels: ['bug'],
    body: [
      '### Summary',
      'Uploading a CSV row with `price = -50000` succeeds (`Import hoàn tất: 1/1 sản phẩm được thêm`) instead of rejecting negative prices.',
      '',
      '### Failing Test',
      '- `FR16-UI-12` across Chromium, Firefox, WebKit',
      '',
      '### Screenshot',
      `![BUG-FR16-02](${baseImg}/BUG-FR16-02.png)`,
    ].join('\n'),
  },
];

(async () => {
  const created = [];
  for (const iss of issues) {
    const res = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'hw04-automation',
      },
      body: JSON.stringify({ title: iss.title, body: iss.body, labels: iss.labels }),
    });
    const data = await res.json();
    created.push({ id: iss.id, number: data.number, url: data.html_url, status: res.status });
    console.log(iss.id, res.status, data.html_url || data.message);
  }
  fs.writeFileSync('scripts/created_issues.json', JSON.stringify(created, null, 2));
})();
