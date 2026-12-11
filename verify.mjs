import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const BASE = process.argv[2] || 'http://127.0.0.1:8123/mashi';
const OUT = process.argv[3] || '/tmp/shots-local';
const ONLY = process.argv[4] || 'all';
fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--disable-dev-shm-usage', '--user-data-dir=/tmp/chr-' + Date.now()] });
const report = [];
async function page(w, h, mobile) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  return p;
}
async function check(name, path, w, h, mobile = false, opts = {}) {
  const p = await page(w, h, mobile);
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  p.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 200)));
  p.on('requestfailed', (r) => { if (!/favicon/.test(r.url())) errs.push('reqfail: ' + r.url().slice(-60)); });
  await p.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 60000 });
  await p.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => (i.decode ? i.decode().catch(() => {}) : null)));
  });
  await new Promise((r) => setTimeout(r, 900));
  const info = await p.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
    bodyScrollW: document.body.scrollWidth,
    broken: [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src),
    hidden: [...document.querySelectorAll('h1,h2,.card-name,.card-price')].filter((e) => getComputedStyle(e).opacity === '0').length,
    h1: document.querySelector('h1')?.textContent?.trim().slice(0, 60),
    cardCount: document.querySelectorAll('.card').length,
    overflowEls: [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > window.innerWidth + 2 || r.left < -2) && getComputedStyle(e).position !== 'fixed'; }).slice(0, 6).map((e) => e.className?.toString().slice(0, 40) + ':' + Math.round(e.getBoundingClientRect().right)),
  }));
  if (opts.shot !== false) await p.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 86, fullPage: !!opts.full });
  report.push({ name, path, w, errs, ...info, overflowX: info.scrollW > info.innerW + 1 });
  await p.close();
}
const tasks = [
  ['01-home-ar-1440', '/ar/', 1440, 900],
  ['02-home-en-1440', '/en/', 1440, 900],
  ['03-shop-ar-1440', '/ar/shop/', 1440, 900],
  ['04-product-ar-1440', '/ar/product/khatwa-cream-low/', 1440, 900],
  ['05-home-ar-390', '/ar/', 390, 844, true],
  ['06-shop-ar-390', '/ar/shop/', 390, 844, true],
  ['07-product-ar-390', '/ar/product/khatwa-cream-low/', 390, 844, true],
  ['08-cart-ar-1440', '/ar/cart/', 1440, 900],
  ['09-about-ar-1440', '/ar/about/', 1440, 900],
  ['10-contact-ar-1440', '/ar/contact/', 1440, 900],
  ['11-home-en-390', '/en/', 390, 844, true],
  ['12-account-ar-1440', '/ar/account/', 1440, 900],
];
for (const t of tasks) {
  if (ONLY !== 'all' && !t[0].startsWith(ONLY)) continue;
  try { await check(...t); } catch (e) { report.push({ name: t[0], fatal: String(e).slice(0, 200) }); }
}
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 1));
console.log(report.map((r) => `${r.name} ${r.fatal ? 'FATAL ' + r.fatal : `errs=${r.errs.length} ovf=${r.overflowX}(${r.scrollW}/${r.innerW}) broken=${r.broken?.length} hidden=${r.hidden} cards=${r.cardCount} ${r.errs.slice(0,2).join(' | ')} ${r.broken?.slice(0,2).join(',')}`}`).join('\n'));
await b.close();
