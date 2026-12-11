# MASHI — ماشي

An Egyptian sneaker and streetwear-footwear shop, built as a demo storefront. Arabic-first with a full English version and real RTL, built with Next.js App Router as a static export and deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/mashi/ar/ · [English](https://rosie-builds.github.io/mashi/en/)

> Demo store: every product, brand, price and review is invented. Nothing is charged or shipped, and the notice says so in the cart, checkout and footer.

## What's inside

- **Pages** — home (campaign hero, new-drops strip, category tiles, best sellers, brand wall, size band, editorial band, newsletter), shop with working filters and sorting, product page with a gallery, size selector and EU/UK/US/CM table, cart, checkout, order confirmation, wishlist, account/orders, about, contact with FAQ, 404, offline.
- **Commerce** — cart and wishlist persisted in `localStorage`, per-size stock states (sold out, last pairs), free-delivery threshold at EGP 1,500, coupons (`MASHI10`, `WELCOME150`, `FREESHIP`), three shipping methods with prices, cash-on-delivery or card placeholder, and an order reference (`MSH-XXXXXX`) stored in the browser so it shows up under Account.
- **Bilingual** — every string written in both languages, `/ar` and `/en` routes with `dir="rtl"` on the Arabic side, logical CSS properties throughout, Arabic and Latin display type.
- **PWA** — web manifest, maskable icons, service worker with a cached shell and an offline page.
- **Motion** — framer-motion reveals, hover states and marquees, all disabled under `prefers-reduced-motion`.
- **Imagery** — 16 generated studio and campaign images (12 shoe shots, sole macro, flat-lay, two campaign frames) reused across 14 SKUs.

## Stack

Next.js 15 (App Router, `output: 'export'`), React 19, framer-motion 11, hand-written CSS (no UI kit), self-hosted Anton / Space Grotesk / Almarai. Deployed to GitHub Pages from the `gh-pages` branch.

```bash
npm install
npm run dev        # http://localhost:3000/mashi/ar/
npm run build      # static export into out/
node scripts/postbuild.mjs   # writes out/404.html, out/index.html redirect and .nojekyll
```

## Screenshots

All captured from the live site at https://rosie-builds.github.io/mashi — desktop at 1440×900, mobile at 390×844.

### Home, Arabic (desktop)
![Home, Arabic](screenshots/01-home-ar-desktop.jpg)
*Campaign hero with the drop stamp, the ticker, and the hero stats. RTL layout with the Almarai display face.*

### Home, English (desktop)
![Home, English](screenshots/02-home-en-desktop.jpg)
*The same page in English: Anton display type, Latin layout mirrored correctly.*

### Shop (desktop)
![Shop](screenshots/03-shop-ar-desktop.jpg)
*14 SKUs, filter rail for category, brand, size, colour, gender and price, plus sorting.*

### Shop with filters applied
![Filters](screenshots/04-shop-filters-ar.jpg)
*Running + EU 42 selected: 14 results drop to 3, sorted by price.*

### Product page (desktop)
![Product](screenshots/05-product-ar-desktop.jpg)
*Gallery, EU/UK/US size grid with sold-out sizes, add-to-cart, tabs for details, specs and reviews.*

### Cart with a coupon
![Cart](screenshots/06-cart-coupon-ar.jpg)
*`MASHI10` applied: subtotal, discount, delivery and the free-delivery progress bar.*

### Checkout (desktop)
![Checkout](screenshots/07-checkout-ar.jpg)
*Address form, shipping methods with prices, payment placeholder, and the order summary.*

### Order confirmation
![Order](screenshots/08-order-ar.jpg)
*The demo order reference, saved locally and listed under Account.*

### Account and orders
![Account](screenshots/09-account-ar.jpg)
*Orders read back from the browser, plus language and data preferences.*

### About
![About](screenshots/10-about-ar.jpg)
*The shop's story, values and address.*

### Home, Arabic (mobile 390)
![Home mobile](screenshots/11-home-ar-mobile.jpg)

### Shop, Arabic (mobile 390)
![Shop mobile](screenshots/12-shop-ar-mobile.jpg)

## Notes

- Prices are in Egyptian pounds and formatted with the visitor's locale.
- The size table is the single source of truth for stock: each product lists stock per EU size, and the conversion to UK/US/CM is derived from one table.
- Checked at 1440 and 390 in both languages: no horizontal overflow, no console errors, no broken images, and the full path (filter → product → size → cart → coupon → checkout → order reference) runs on the live URL.
