const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const features = ['fr02', 'fr09', 'fr16'];
const browsers = ['chromium', 'firefox', 'webkit'];

const summary = [];

for (const feature of features) {
  for (const browser of browsers) {
    console.log(`\n=== Running ${feature.toUpperCase()} on ${browser} ===`);
    const res = spawnSync('node', ['scripts/run-report.js', feature, browser], {
      stdio: 'inherit',
      shell: false,
    });
    const indexPath = path.join('reports', `${feature}-${browser}`, 'index.html');
    const hasReport = fs.existsSync(indexPath);
    const hasBranding = hasReport && fs.readFileSync(indexPath, 'utf8').includes('Run by: 23120372');
    summary.push({
      feature: feature.toUpperCase(),
      browser,
      exitCode: res.status,
      hasReport,
      hasBranding,
    });
  }
}

console.log('\n=== 9-Run Matrix Summary ===');
console.table(summary);
