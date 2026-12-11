import { writeFileSync, existsSync, readdirSync } from 'node:fs';

const css = `*{box-sizing:border-box}
body{margin:0;background:#faf8f4;color:#131211;font-family:'Inter Tight',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:28px;letter-spacing:-.01em}
.mark{width:34px;height:34px;border-radius:11px;background:#131211;color:#cbf24a;display:grid;place-items:center;font-weight:600;margin:0 auto 22px}
h1{font-size:clamp(64px,15vw,170px);margin:0;line-height:.86;letter-spacing:-.05em;font-weight:600}
p{color:#6f6a62;max-width:34ch;margin:18px auto 26px;line-height:1.65}
a{display:inline-block;background:#131211;color:#faf8f4;padding:13px 26px;text-decoration:none;font-weight:500;margin:4px;border-radius:999px;font-size:14px}
a.lime{background:#cbf24a;color:#131211}
.tag{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#928c83;margin-bottom:14px}`;

const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 — MASHI</title><style>${css}</style></head>
<body><main><div class="mark">M</div><div class="tag">MASHI</div><h1>404</h1>
<p>الصفحة مش موجودة — يمكن اللينك قديم أو المقاس خلص.<br>Page not found.</p>
<p><a class="lime" href="/mashi/ar/">الرئيسية · Home</a> <a href="/mashi/en/shop/">Shop</a></p></main></body></html>`;

if (!existsSync('out')) { console.error('no out/ — build first'); process.exit(1); }
writeFileSync('out/404.html', html);
const redirect = `<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>MASHI</title><meta http-equiv="refresh" content="0;url=/mashi/ar/"><link rel="canonical" href="/mashi/ar/"><script>location.replace('/mashi/ar/')</script></head><body style="font-family:system-ui;padding:40px;background:#faf8f4"><a href="/mashi/ar/">ماشي</a> · <a href="/mashi/en/">MASHI</a></body></html>`;
writeFileSync('out/index.html', redirect);
writeFileSync('out/.nojekyll', '');
const files = readdirSync('out');
console.log('postbuild: 404.html + .nojekyll written;', files.length, 'entries');
