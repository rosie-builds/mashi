'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, FREE_SHIP } from '@/lib/store';
import { t } from '@/lib/ui';
import { BRANDS, CATEGORIES, PRODUCTS } from '@/lib/data';
import { BrandName, Toast } from '@/components/Ui';
import { Icon } from '@/components/icons';

/* ------------------------------------------------------------ language */
export function LangSwitch({ lang, className = 'lang-btn' }) {
  const path = usePathname() || '/';
  const other = lang === 'ar' ? 'en' : 'ar';
  const rest = path.replace(/^\/(ar|en)/, '') || '/';
  return (
    <Link className={className} href={`/${other}${rest}`} hrefLang={other} aria-label={other === 'en' ? 'Switch to English' : 'التبديل للعربية'}>
      {T[lang].common.lang}
    </Link>
  );
}

/* ---------------------------------------------------------------- mega */
function MegaMenu({ lang, onNavigate }) {
  const d = T[lang];
  return (
    <div className="mega" role="menu">
      <div className="mega-col">
        <span className="mega-title">{d.mega.cats}</span>
        {CATEGORIES.map((c) => (
          <Link key={c.key} className="mega-link" role="menuitem" href={`/${lang}/shop/?cat=${c.key}`} onClick={onNavigate}>
            <span>{t(c.name, lang)}</span>
            <span className="n">{PRODUCTS.filter((p) => p.cat === c.key).length}</span>
          </Link>
        ))}
        <Link className="mega-link" role="menuitem" href={`/${lang}/shop/`} onClick={onNavigate}>
          <span>{d.mega.all}</span>
          <span className="n">{PRODUCTS.length}</span>
        </Link>
      </div>
      <div className="mega-col">
        <span className="mega-title">{d.mega.brands}</span>
        {BRANDS.slice(0, 6).map((b) => (
          <Link key={b.key} className="mega-link" role="menuitem" href={`/${lang}/shop/?brand=${b.key}`} onClick={onNavigate}>
            <span>{t(b.name, lang)}</span>
            <span className="n">{PRODUCTS.filter((p) => p.brand === b.key).length}</span>
          </Link>
        ))}
      </div>
      <Link className="mega-feature" href={`/${lang}/shop/?sort=new`} onClick={onNavigate}>
        <img src="/mashi/img/campaign-street.jpg" alt="" width="768" height="512" loading="lazy" />
        <span className="mf-body">
          <b>{d.mega.featureTitle}</b>
          <span>{d.mega.featureSub}</span>
        </span>
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------- header */
export function Header({ lang }) {
  const d = T[lang];
  const { count, wish, cartOpen, setCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [stuck, setStuck] = useState(false);
  const path = usePathname();
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 6);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setMenuOpen(false); setMega(false); }, [path]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); setMega(false); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, cartOpen]);

  const hover = (v) => { clearTimeout(closeTimer.current); setMega(v); };
  const leave = () => { closeTimer.current = setTimeout(() => setMega(false), 140); };

  return (
    <>
      <div className="announce">{d.announce}</div>
      <header className={stuck ? 'hdr stuck' : 'hdr'}>
        <div className="wrap hdr-in">
          <button className="burger" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-label={d.common.menu}>
            <span /><span /><span />
          </button>

          <Link href={`/${lang}/`} className="logo" aria-label="MASHI">
            <span className="mark" aria-hidden="true">M</span>
            MASHI<em>ماشي</em>
          </Link>

          <nav className="nav" aria-label={lang === 'ar' ? 'التصفح' : 'Browse'}>
            <div className="nav-item" data-open={mega} onMouseEnter={() => hover(true)} onMouseLeave={leave}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
              <button className="nav-link" aria-expanded={mega} aria-haspopup="true" onClick={() => setMega(!mega)}>
                {d.nav.shop}
                <svg className="chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 1l4 4 4-4" /></svg>
              </button>
              <MegaMenu lang={lang} onNavigate={() => setMega(false)} />
            </div>
            <div className="nav-item">
              <Link className="nav-link" href={`/${lang}/shop/?sort=new`}>{d.nav.new}</Link>
            </div>
            <div className="nav-item">
              <Link className="nav-link" href={`/${lang}/about/`}>{d.nav.about}</Link>
            </div>
            <div className="nav-item">
              <Link className="nav-link" href={`/${lang}/contact/`}>{d.nav.contact}</Link>
            </div>
          </nav>

          <div className="tools">
            <LangSwitch lang={lang} />
            <Link href={`/${lang}/account/`} className="icon-btn" aria-label={d.nav.account}>
              {Icon.user({})}
            </Link>
            <Link href={`/${lang}/wishlist/`} className="icon-btn" aria-label={d.nav.wishlist}>
              {Icon.heart({})}
              {wish.length > 0 && <b className="badge">{wish.length}</b>}
            </Link>
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label={`${d.nav.cart} (${count})`} aria-haspopup="dialog">
              {Icon.bag({})}
              {count > 0 && <b className="badge">{count}</b>}
            </button>
          </div>
        </div>
      </header>

      <div className={menuOpen ? 'mnav on' : 'mnav'} aria-hidden={!menuOpen}>
        <div className="mnav-top">
          <span className="eyebrow">MASHI</span>
          <button className="close-btn" onClick={() => setMenuOpen(false)} aria-label={d.common.close}>{Icon.close({})}</button>
        </div>
        <Link className="big" href={`/${lang}/shop/`}>{d.nav.shop}</Link>
        <div className="mnav-sub">
          {CATEGORIES.map((c) => <Link key={c.key} href={`/${lang}/shop/?cat=${c.key}`}>{t(c.name, lang)}</Link>)}
          <Link href={`/${lang}/shop/?sort=new`}>{d.nav.new}</Link>
        </div>
        <Link className="big" href={`/${lang}/about/`}>{d.nav.about}</Link>
        <Link className="big" href={`/${lang}/contact/`}>{d.nav.contact}</Link>
        <Link className="big" href={`/${lang}/account/`}>{d.nav.account}</Link>
        <Link className="big" href={`/${lang}/wishlist/`}>{d.nav.wishlist} ({wish.length})</Link>
        <div className="mnav-foot">
          <LangSwitch lang={lang} />
          <Link className="btn btn-line" href={`/${lang}/cart/`} style={{ padding: '11px 20px' }}>{d.nav.cart} ({count})</Link>
        </div>
      </div>
    </>
  );
}

/* --------------------------------------------------------- cart drawer */
export function CartDrawer({ lang }) {
  const d = T[lang];
  const { ready, cart, subtotal, count, shipFree, setQty, remove, cartOpen, setCartOpen } = useStore();
  const closeRef = useRef(null);
  const pathname = usePathname();
  const left = Math.max(0, FREE_SHIP - subtotal);

  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setCartOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);
  useEffect(() => { setCartOpen(false); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className={cartOpen ? 'scrim on' : 'scrim'} onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside className={cartOpen ? 'drawer on' : 'drawer'} role="dialog" aria-modal="true" aria-label={d.cart.drawer} aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <h2>{d.cart.drawer}{count > 0 && <span style={{ color: 'var(--muted-2)', fontWeight: 400 }}> · {count}</span>}</h2>
          <button ref={closeRef} className="close-btn" onClick={() => setCartOpen(false)} aria-label={d.common.close}>{Icon.close({})}</button>
        </div>
        <div className="drawer-body">
          {!ready ? null : cart.length === 0 ? (
            <div style={{ padding: '40px 0', textAlign: 'center' }}>
              <p style={{ color: 'var(--muted)', marginBottom: 18 }}>{d.cart.empty}</p>
              <Link className="btn btn-line" href={`/${lang}/shop/`} onClick={() => setCartOpen(false)}>{d.cart.emptyCta}</Link>
            </div>
          ) : (
            <div>
              {cart.map((l) => (
                <div className="line" key={l.slug + l.size}>
                  <Link href={`/${lang}/product/${l.slug}/`} onClick={() => setCartOpen(false)}>
                    <img src={`/mashi/img/${l.p.imgs[0]}.jpg`} alt={t(l.p.name, lang)} width="92" height="92" />
                  </Link>
                  <div className="lm">
                    <h3><Link href={`/${lang}/product/${l.slug}/`} onClick={() => setCartOpen(false)}>{t(l.p.name, lang)}</Link></h3>
                    <div className="meta">{d.product.eu} {l.size} · {money(l.p.price, lang)}</div>
                    <div className="qty" style={{ marginTop: 8 }}>
                      <button onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="-">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="+">+</button>
                    </div>
                  </div>
                  <div className="right">
                    <b>{money(l.p.price * l.qty, lang)}</b>
                    <button className="rm" onClick={() => remove(l.slug, l.size)}>{d.cart.remove}</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className={shipFree ? 'ship-meter done' : 'ship-meter'}>
              <p>{shipFree ? d.cart.freeShipOk : d.cart.freeShipLeft.replace('{n}', new Intl.NumberFormat('en-EG').format(left))}</p>
              <div className="track"><i style={{ width: Math.min(100, (subtotal / FREE_SHIP) * 100) + '%' }} /></div>
            </div>
            <div className="row total"><span>{d.cart.subtotal}</span><b>{money(subtotal, lang)}</b></div>
            <Link className="btn btn-block" href={`/${lang}/checkout/`} onClick={() => setCartOpen(false)}>{d.cart.checkout}</Link>
            <Link className="btn btn-block btn-line" href={`/${lang}/cart/`} onClick={() => setCartOpen(false)} style={{ marginTop: 8 }}>{d.cart.viewCart}</Link>
          </div>
        )}
      </aside>
      <Toast lang={lang} />
    </>
  );
}

/* -------------------------------------------------------------- footer */
export function Footer({ lang }) {
  const d = T[lang];
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <div className="logo big"><span className="mark" aria-hidden="true">M</span>MASHI<em>ماشي</em></div>
            <p className="ftr-tag">{d.brandTag}</p>
            <p className="ftr-demo">{d.footer.demo}</p>
          </div>
          <div className="ftr-cols">
            <div>
              <h4>{d.footer.cols.shop}</h4>
              <Link href={`/${lang}/shop/`}>{d.nav.shop}</Link>
              {CATEGORIES.map((c) => <Link key={c.key} href={`/${lang}/shop/?cat=${c.key}`}>{t(c.name, lang)}</Link>)}
            </div>
            <div>
              <h4>{d.footer.cols.help}</h4>
              <Link href={`/${lang}/product/khatwa-cream-low/#sizes`}>{d.footer.links.size}</Link>
              <Link href={`/${lang}/contact/#faq`}>{d.footer.links.ship}</Link>
              <Link href={`/${lang}/contact/#faq`}>{d.footer.links.faq}</Link>
              <Link href={`/${lang}/contact/`}>{d.footer.links.contact}</Link>
              <Link href={`/${lang}/account/`}>{d.footer.links.account}</Link>
            </div>
            <div>
              <h4>{d.footer.cols.about}</h4>
              <Link href={`/${lang}/about/`}>{d.footer.links.about}</Link>
              {BRANDS.slice(0, 3).map((b) => <Link key={b.key} href={`/${lang}/shop/?brand=${b.key}`}><BrandName k={b.key} lang={lang} /></Link>)}
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
        <div className="ftr-bot">
          <span>© {new Date().getFullYear()} MASHI · {d.footer.rights}</span>
          <span>{d.footer.made} 🇪🇬</span>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------------- mobile tabs */
export function TabBar({ lang }) {
  const d = T[lang];
  const path = usePathname() || '/';
  const { count, setCartOpen } = useStore();
  const base = path.replace(/^\/(ar|en)/, '').replace(/\/$/, '') || '/';
  const is = (k) => (k === '/' ? base === '' || base === '/' : base.startsWith(k));
  const tabs = [
    { key: '/', label: d.tabs.home, icon: 'home', href: `/${lang}/` },
    { key: '/shop', label: d.tabs.shop, icon: 'bag', href: `/${lang}/shop/` },
    { key: '/cart', label: d.tabs.cart, icon: 'cart', href: `/${lang}/cart/`, cart: true },
    { key: '/account', label: d.tabs.profile, icon: 'user', href: `/${lang}/account/` },
  ];
  return (
    <nav className="tabbar" aria-label={lang === 'ar' ? 'التنقل السريع' : 'Quick navigation'}>
      <div className="tabbar-in">
        {tabs.map((t2) => (
          t2.cart ? (
            <button key={t2.key} className="tab" onClick={() => setCartOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M3.5 4.5h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h7.6a1.6 1.6 0 0 0 1.6-1.2l1.4-6.3H6.2" /><circle cx="9.4" cy="19.4" r="1.3" /><circle cx="17.4" cy="19.4" r="1.3" /></svg>
              <span>{t2.label}</span>
              {count > 0 && <b className="badge">{count}</b>}
            </button>
          ) : (
            <Link key={t2.key} className={is(t2.key) ? 'tab on' : 'tab'} href={t2.href}>
              {t2.icon === 'home'
                ? <svg viewBox="0 0 24 24"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /></svg>
                : t2.icon === 'bag'
                  ? <svg viewBox="0 0 24 24"><path d="M5.5 8h13l-1.2 11.1a2 2 0 0 1-2 1.9H8.7a2 2 0 0 1-2-1.9L5.5 8z" /><path d="M9.2 8V6.3a2.8 2.8 0 0 1 5.6 0V8" /></svg>
                  : Icon.user({})}
              <span>{t2.label}</span>
            </Link>
          )
        ))}
      </div>
    </nav>
  );
}
