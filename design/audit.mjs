// Usage: node audit.mjs <url> [light|dark]
// Adapted from the sibling nestlancer-ui kit (audit.mjs, ui-design-guide.md step 12), with a colour scheme option.
// Writes critique/<width>.png into the folder you run it from.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const url = process.argv[2];
const colorScheme = process.argv[3] === 'dark' ? 'dark' : 'light';
if (!url) { console.error('Usage: node audit.mjs <url> [light|dark]'); process.exit(2); }
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
mkdirSync('critique', { recursive: true });

const found = new Map();
const add = (level, id, detail) => found.set(id, { level, detail });

const browser = await chromium.launch();
for (const width of [1440, 768, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width < 700 ? 844 : 900 },
    colorScheme,
    reducedMotion: 'reduce', // so full-page screenshots are not half empty
    bypassCSP: true,
  });
  page.on('pageerror', (e) => add('FAIL', 'script-error', e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `critique/${colorScheme}-${width}.png`, fullPage: true });

  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 1) add('FAIL', `overflow-${width}`, `page is ${overflow}px too wide`);

  await page.evaluate(axe);
  const { violations } = await page.evaluate(() =>
    axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] }));
  for (const v of violations) add('FAIL', `a11y-${v.id}`, `${v.nodes.length} at ${width}px: ${v.help}`);

  if (width === 1440) {
    for (const tell of await page.evaluate(findTells)) add(...tell);
  }
  await page.close();
}
await browser.close();

for (const [id, { level, detail }] of found) console.log(`${level}  ${id}  ${detail}`);
const fails = [...found.values()].filter((f) => f.level === 'FAIL').length;
console.log(`\n${fails} to fix, ${found.size - fails} to think about. Screenshots are in critique/`);
process.exit(fails ? 1 : 0);

// Heuristic design tells: raw card classes, colour-only status, banned patterns.
function findTells() {
  const out = [];
  const all = [...document.body.querySelectorAll('*')].filter((e) => e.getClientRects().length);
  const css = (e) => getComputedStyle(e);
  const text = (e) => (e.innerText || '').trim();

  // C6: raw card classes instead of tokens
  for (const e of all) {
    const cls = typeof e.className === 'string' ? e.className : '';
    if (/\bbg-white\b/.test(cls) && cls.includes('border')) {
      out.push(['WARN', 'raw-card', `element with bg-white + border classes: ${e.tagName}.${cls.split(' ').slice(0, 4).join('.')}`]);
      break;
    }
  }

  // C18: display scale — an H1 under 28px reads like an internal tool
  for (const h of all.filter((e) => /^H1$/.test(e.tagName))) {
    const size = parseFloat(css(h).fontSize);
    if (size < 28) out.push(['WARN', 'small-h1', `H1 is ${size}px (display scale is 32–40px)`]);
  }

  // Banned words anywhere
  const banned = ['escrow', 'money-back', 'marketplace', 'freelancers', 'talent'];
  const bodyText = (document.body.innerText || '').toLowerCase();
  for (const w of banned) if (bodyText.includes(w)) out.push(['FAIL', `word-${w}`, 'banned wording found on the page']);

  // Colour-only status: tiny elements whose only content is a coloured dot, with no text sibling label
  const dots = all.filter((e) => {
    const s = css(e);
    const r = e.getBoundingClientRect();
    return r.width <= 12 && r.height <= 12 && s.borderRadius && parseFloat(s.borderRadius) >= r.width / 2 && !text(e);
  });
  if (dots.length > 8) out.push(['WARN', 'status-dots', `${dots.length} colour-only dots — status must be icon + colour + text`]);

  // Icon-only buttons without accessible names
  for (const b of all.filter((e) => /^BUTTON$|^A$/.test(e.tagName))) {
    const label = (b.getAttribute('aria-label') || b.getAttribute('title') || text(b)).trim();
    const hasSvg = b.querySelector('svg');
    if (hasSvg && !label) { out.push(['FAIL', 'icon-button-name', `icon-only ${b.tagName} without aria-label: "${(b.getAttribute('class') || '').slice(0, 60)}"`]); break; }
  }

  // External requests are banned by the kit
  const external = performance.getEntriesByType('resource').filter((r) => !r.name.startsWith(location.origin));
  if (external.length) out.push(['FAIL', 'external-requests', `${external.length} external resources loaded (CDN/fonts/images): ${external[0].name}`]);

  return out;
}
