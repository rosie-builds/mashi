# MASHI — ماشي

An Egyptian sneaker and streetwear store, built as a demo storefront. Arabic-first with a full English version and real RTL, Next.js App Router as a static export, deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/mashi/ar/ · [English](https://rosie-builds.github.io/mashi/en/)

> Demo store: every product, brand, price and review is invented. Nothing is charged or shipped, and the cart, checkout and footer say so.

## Design direction

The first build was brutalist: 2px borders everywhere, Anton display type, sticker badges, stacked marquees. This rebuild replaces that with the soft, app-led language premium sneaker commerce uses now, after a reference the owner sent (a streetwear app UI: orange accent on cream, pill buttons, rounded cards, one orange word in the headline, tab bar on mobile).

- **Palette** — warm cream (`#fbf7f0`) and near-black ink (`#151210`), with one accent: orange `#f2622a`. Every primary action is that orange pill: hero CTA, add to cart, cart checkout, checkout submit, order CTAs, coupon apply, the sticky buy bar. Ink is kept for text and the announcement bar, so the accent never has to compete.
- **Shape** — no hard borders anywhere. Cards sit on soft tinted studio panels (the product photo multiplied over a tint pulled from the product's own colourway), radius 22–30px, depth from layered low-opacity shadows rather than outlines. Buttons are full pills.
- **Type** — Inter Tight for Latin (variable, self-hosted) and IBM Plex Sans Arabic for Arabic, one deliberate scale, tight tracking on headlines (`-0.045em`), micro-labels at 11px with wide tracking. No display faces, no all-caps shouting.
- **Rhythm** — cream sections, a sand band, a dark editorial band, an orange promo card, so the page breathes instead of sitting on one flat tone.
- **Anatomy from the reference** — search bar at the top of the shop, rounded category chips, a −30% promo card, ratings and colour swatches on the product page, a cart drawer with qty steppers, an order-confirmed page with a four-step status timeline, and a bottom tab bar (Home / Shop / Cart / Profile) on mobile that becomes the clean top nav on desktop.

## What's inside

- **Pages** — home (hero, trust strip, category chips, new drops, categories, best sellers, −30% promo, size band, editorial band, brands, newsletter), shop with a sticky filter rail (bottom sheet on mobile) and live search, product page with gallery + thumbnail row, size chips with a real sold-out state, colour swatches, accordion details and a sticky mobile buy bar, cart, checkout, order confirmation with status timeline, wishlist, account with order references, about, contact with FAQ, 404, offline.
- **Commerce** — cart and wishlist in `localStorage`, per-size stock (sold out / last pairs), free delivery over EGP 1,500, coupons `MASHI10`, `WELCOME150`, `FREESHIP`, three shipping methods, cash-on-delivery or card placeholder, order reference `MSH-XXXXXX` stored in the browser and listed under Account.
- **Bilingual** — every string in both languages, `/ar` and `/en`, `dir="rtl"` on Arabic, logical CSS properties throughout, Arabic and Latin type pairs.
- **Motion** — scroll reveals, hero parallax, magnetic primary buttons, drawer and bottom-sheet transitions, size and quick-add micro-interactions. All of it is gated on `prefers-reduced-motion`, and none of it ships hidden: server HTML is fully visible at `opacity: 1` with no offset, and only `transform` animates.
- **PWA** — manifest, maskable icons, service worker with a cached shell, offline page.
- **Imagery** — 16 generated studio and campaign frames (12 shoes, sole macro, flat-lay, two campaign shots) across 14 SKUs.

## Stack

Next.js 15 (App Router, `output: 'export'`), React 19, hand-written CSS (no UI kit, no animation library), self-hosted Inter Tight + IBM Plex Sans Arabic. Deployed to GitHub Pages from the `gh-pages` branch.

```bash
npm install
npm run dev                  # http://localhost:3000/mashi/ar/
npm run build                # static export into out/
node scripts/postbuild.mjs   # out/404.html, out/index.html redirect, .nojekyll
```

## Screenshots

All captured from the live URL at 1440 and 390, Arabic and English.

**Home, Arabic, 1440** — cream page, one orange word in the headline, product image on a soft glow.

![Home Arabic desktop](screenshots/01-home-ar-desktop.jpg)

**Home, English, 1440** — same system mirrored for LTR.

![Home English desktop](screenshots/02-home-en-desktop.jpg)

**Shop, Arabic, 1440** — sticky filter rail, live result count, borderless cards with a quick-add pill.

![Shop Arabic desktop](screenshots/03-shop-ar-desktop.jpg)

**Product, Arabic, 1440** — gallery with thumbnail row, ratings, colour swatches, rounded size chips with sold-out states.

![Product Arabic desktop](screenshots/04-product-ar-desktop.jpg)

**Cart, Arabic, 1440** — line items with qty steppers, coupon field, free-delivery meter.

![Cart Arabic desktop](screenshots/05-cart-ar-desktop.jpg)

**Account, Arabic, 1440** — order references stored in the browser.

![Account Arabic desktop](screenshots/06-account-ar-desktop.jpg)

**About / Contact, Arabic, 1440**

![About Arabic desktop](screenshots/07-about-ar-desktop.jpg)
![Contact Arabic desktop](screenshots/08-contact-ar-desktop.jpg)

**Home, Arabic, 390** — app anatomy: pill CTAs, category chips, bottom tab bar.

![Home Arabic mobile](screenshots/09-home-ar-mobile.jpg)

**Shop and product, Arabic, 390** — filter bottom sheet, sticky orange buy bar pinned over the tab bar.

![Shop Arabic mobile](screenshots/10-shop-ar-mobile.jpg)
![Product Arabic mobile](screenshots/11-product-ar-mobile.jpg)

**Product add-to-cart, Arabic, 390** — the primary action is the orange pill, scrolled to where the sticky buy bar takes over.

![Product buy bar Arabic mobile](screenshots/13-product-buybar-ar-mobile.jpg)

**Home, English, 390**

![Home English mobile](screenshots/12-home-en-mobile.jpg)
