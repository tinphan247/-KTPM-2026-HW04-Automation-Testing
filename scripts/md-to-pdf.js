const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const { chromium } = require('playwright');

async function convertMdToPdf(mdPath, pdfPath) {
  const absMd = path.resolve(mdPath);
  const absPdf = path.resolve(pdfPath);
  const mdContent = fs.readFileSync(absMd, 'utf8');
  const htmlBody = marked.parse(mdContent);

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.55;
      color: #1e293b;
      max-width: 900px;
      margin: 0 auto;
      padding: 20px 28px;
    }
    h1, h2, h3, h4 {
      color: #0f172a;
      margin-top: 1.2em;
      margin-bottom: 0.4em;
      page-break-after: avoid;
    }
    h1 { font-size: 20pt; border-bottom: 2px solid #cbd5e1; padding-bottom: 6px; }
    h2 { font-size: 15pt; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    h3 { font-size: 12.5pt; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 9.5pt;
      page-break-inside: auto;
    }
    tr { page-break-inside: avoid; page-break-after: auto; }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: left;
      vertical-align: top;
      word-break: break-word;
    }
    th { background-color: #f1f5f9; font-weight: 600; }
    code {
      font-family: Consolas, 'Courier New', monospace;
      font-size: 9.5pt;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 3px;
    }
    pre {
      background: #0f172a;
      color: #f8fafc;
      padding: 10px 12px;
      border-radius: 6px;
      overflow-x: auto;
      font-size: 9pt;
      page-break-inside: avoid;
    }
    pre code { background: transparent; color: inherit; padding: 0; }
    blockquote {
      border-left: 4px solid #38bdf8;
      margin: 10px 0;
      padding: 6px 12px;
      background: #f8fafc;
      color: #334155;
    }
    img { max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 4px; }
  </style>
</head>
<body>${htmlBody}</body>
</html>`;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(fullHtml, { waitUntil: 'load' });
  await page.pdf({
    path: absPdf,
    format: 'A4',
    printBackground: true,
    margin: { top: '14mm', right: '14mm', bottom: '14mm', left: '14mm' },
  });
  await browser.close();
  console.log(`Generated ${absPdf}`);
}

async function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error('Usage: node scripts/md-to-pdf.js <file1.md> [file2.md ...]');
    process.exit(1);
  }
  for (const f of files) {
    const pdf = f.replace(/\.md$/i, '.pdf');
    await convertMdToPdf(f, pdf);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
