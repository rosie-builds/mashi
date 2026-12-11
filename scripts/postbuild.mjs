import { writeFileSync, existsSync, readdirSync } from 'node:fs';

const css = `body{margin:0;background:#f8f7f2;color:#0c0c0d;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px}
h1{font-size:clamp(56px,14vw,150px);margin:0;line-height:.9;letter-spacing:-.03em}
p{color:#6c6c69;max-width:34ch;margin:18px auto 26px;line-height:1.6}
a{display:inline-block;background:#0c0c0d;color:#f8f7f2;padding:14px 24px;text-decoration:none;font-weight:700;margin:4px;border:2px solid #0c0c0d}
a.lime{background:#d8ff3e;color:#0c0c0d}
.tag{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#6c6c69;margin-bottom:8px}`;

const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 — MASHI</title><style>${css}</style></head>
<body><main><div class="tag">MASHI</div><h1>404</h1>
<p>الصفحة مش موجودة — يمكن اللينك قديم أو المقاس خلص.<br>Page not found.</p>
<p><a class="lime" href="/mashi/ar/">الرئيسية · Home</a> <a href="/mashi/en/shop/">Shop</a></p></main></body></html>`;

if (!existsSync('out')) { console.error('no out/ — build first'); process.exit(1); }
writeFileSync('out/404.html', html);
const redirect = `<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>MASHI</title><meta http-equiv="refresh" content="0;url=/mashi/ar/"><link rel="canonical" href="/mashi/ar/"><script>location.replace('/mashi/ar/')</script></head><body style="font-family:system-ui;padding:40px"><a href="/mashi/ar/">ماشي</a> · <a href="/mashi/en/">MASHI</a></body></html>`;
writeFileSync('out/index.html', redirect);
writeFileSync('out/.nojekyll', '');
const files = readdirSync('out');
console.log('postbuild: 404.html + .nojekyll written;', files.length, 'entries');
