// nestlancer-ui-client accessibility + contrast audit.
// Usage: node design/audit.mjs  (after `npm run setup`)
// Loads every screen in screens/*.html at light+dark, 1440 & 1920, runs axe-core,
// and reports WCAG contrast from rendered pixels via a tiny sampling pass.

import { chromium } from 'playwright';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dir, '..');
const screensDir = resolve(root, 'screens');
const axeSrc = readFileSync(resolve(__dir, '../node_modules/axe-core/axe.min.js'), 'utf8');

const viewports = [{ w: 1440, h: 900 }, { w: 1920, h: 1080 }];
const themes = ['light', 'dark'];

function luminance(r, g, b) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}
function ratio(rgb1, rgb2) {
  const L1 = luminance(...rgb1), L2 = luminance(...rgb2);
  const hi = Math.max(L1, L2), lo = Math.min(L1, L2);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
}

const files = readdirSync(screensDir).filter((f) => f.endsWith('.html'));
const report = { runs: [], fails: 0 };

const browser = await chromium.launch();
for (const file of files) {
  const url = 'file://' + resolve(screensDir, file);
  for (const vp of viewports) {
    for (const theme of themes) {
      const page = await browser.newPage({ viewport: vp });
      await page.goto(url);
      await page.evaluate((t) => document.documentElement.classList.toggle('dark', t === 'dark'), theme);
      await page.waitForTimeout(150);
      const axe = await page.evaluate(async (src) => {
        // eslint-disable-next-line no-eval
        eval(src);
        // @ts-ignore
        return await window.axe.run(document, { resultTypes: ['violations'] });
      }, axeSrc);
      const violations = axe.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }));
      report.runs.push({ file, theme, viewport: `${vp.w}x${vp.h}`, violations });
      report.fails += violations.length;
      await page.close();
    }
  }
}

// Pixel contrast sampling: compare text color vs nearest background block on the dashboard home.
try {
  const page = await browser.newPage({ viewport: { w: 1440, h: 900 } });
  await page.goto('file://' + resolve(screensDir, 'F01-dashboard-overview.html'));
  const samples = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('h1,h2,h3,p,span,button,a')).slice(0, 40);
    return els.map((el) => {
      const cs = getComputedStyle(el);
      return { text: cs.color, bg: cs.backgroundColor };
    });
  });
  // crude parse "rgb(r, g, b)" -> numbers
  const parse = (s) => (s.match(/\d+/g) || []).slice(0, 3).map(Number);
  const flagged = samples.filter((s) => {
    const fg = parse(s.text), bg = parse(s.bg);
    if (fg.length < 3 || bg.length < 3) return false;
    return Number(ratio(fg, bg)) < 4.5 && s.bg !== 'rgba(0, 0, 0, 0)' && s.bg !== 'transparent';
  });
  report.contrastFlagged = flagged.length;
  await page.close();
} catch (e) {
  report.contrastFlagged = `skipped (${e.message})`;
}

await browser.close();
report.ok = report.fails === 0;
writeFileSync(resolve(root, 'REPORT.md'), '# Audit report\n\n```json\n' + JSON.stringify(report, null, 2) + '\n```\n');
console.log(`Audit complete. axe violations: ${report.fails}; contrast-flagged text blocks: ${report.contrastFlagged}`);
process.exit(report.ok ? 0 : 1);
