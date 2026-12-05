const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const feature = process.argv[2]; // e.g. fr02, fr09, fr16
const browser = process.argv[3]; // chromium, firefox, webkit

if (!feature || !browser) {
  console.error('Usage: node scripts/run-report.js <fr02|fr09|fr16> <chromium|firefox|webkit>');
  process.exit(1);
}

const specMap = {
  fr02: 'tests/fr02-login.spec.ts',
  fr09: 'tests/fr09-coupons.spec.ts',
  fr16: 'tests/fr16-import.spec.ts',
};

const specFile = specMap[feature];
if (!specFile) {
  console.error(`Unknown feature: ${feature}`);
  process.exit(1);
}

const reportDir = path.join('reports', `${feature}-${browser}`);
const runTimestamp = new Date().toISOString();

const result = spawnSync(
  'npx',
  ['playwright', 'test', specFile, `--project=${browser}`],
  {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      REPORT_DIR: reportDir,
      RUN_TIMESTAMP: runTimestamp,
    },
  }
);

const indexPath = path.join(reportDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes('Run by: 23120372')) {
    const banner = `<div id="hw04-branding" style="background:#0f172a;color:#f8fafc;padding:10px 16px;font-family:system-ui,sans-serif;font-size:14px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #38bdf8;"><span><strong>Run by: 23120372</strong> | Feature: ${feature.toUpperCase()} | Browser: ${browser}</span><span>Timestamp: ${runTimestamp}</span></div>`;
    html = html.replace('<body>', `<body>${banner}`);
    html = html.replace('<title>', `<title>Run by: 23120372 | `);
    fs.writeFileSync(indexPath, html, 'utf8');
  }
}

process.exit(result.status ?? 1);
