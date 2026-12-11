import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const BASE = 'https://rosie-builds.github.io/mashi';
const OUT = 'shots-live';
fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--user-data-dir=/tmp/chrome-shots-' + Date.now(), '--no-first-run', '--disable-dev-shm-usage'] });
async function grab(name, path, w, h, mobile = false, full = false) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  if (process.env.REDUCE) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(BASE + path, { waitUntil: 'networkidle0' });
  await p.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => (i.decode ? i.decode().catch(() => {}) : null)));
  });
  await new Promise((r) => setTimeout(r, 1200));
  const broken = await p.evaluate(() => [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.src));
  await p.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 84, fullPage: full });
  console.log(name, 'broken=', broken.length, broken.slice(0, 3).join(','));
  await p.close();
}
await grab('01-home-ar-desktop', '/ar/', 1440, 900, false, false);
await grab('02-home-ar-desktop-full', '/ar/', 1440, 900, false, true);
await grab('03-home-en-desktop', '/en/', 1440, 900, false, false);
await grab('04-shop-ar-desktop', '/ar/shop/', 1440, 900);
await grab('05-product-ar-desktop', '/ar/product/khatwa-cream-low/', 1440, 900);
await grab('06-product-en-desktop', '/en/product/nile88-court-white/', 1440, 900);
await grab('07-about-ar-desktop', '/ar/about/', 1440, 900);
await grab('08-contact-en-desktop', '/en/contact/', 1440, 900);
await grab('09-home-ar-mobile', '/ar/', 390, 844, true);
await grab('10-shop-ar-mobile', '/ar/shop/', 390, 844, true);
await grab('11-product-ar-mobile', '/ar/product/giza-knit-lime/', 390, 844, true);
await grab('12-home-en-mobile', '/en/', 390, 844, true);
await b.close();
