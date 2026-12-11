'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';

export default function AccountClient({ lang }) {
  const d = T[lang];
  const { ready, orders } = useStore();
  const [cleared, setCleared] = useState(false);
  const pathname = usePathname() || '/';
  const rest = pathname.replace(/^\/(ar|en)/, '') || '/';
  const wipe = () => {
    ['mashi.cart.v1', 'mashi.wish.v1', 'mashi.orders.v1', 'mashi.coupon.v1'].forEach((k) => localStorage.removeItem(k));
    setCleared(true); setTimeout(() => location.reload(), 600);
  };
  return (
    <div className="wrap cart-page">
      <div className="acct">
        <div className="acct-head">
          <span className="avatar" aria-hidden="true">{lang === 'ar' ? 'م' : 'M'}</span>
          <div>
            <h2 className="h2" style={{ fontSize: 'clamp(22px,2.6vw,30px)' }}>{d.account.orders}</h2>
            <p style={{ color: 'var(--muted)', fontSize: 13.5, marginTop: 4 }}>{d.account.guest}</p>
          </div>
        </div>

        {!ready ? null : orders.length === 0 ? (
          <div className="empty"><p>{d.account.noOrders}</p><Link className="btn" href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div>
        ) : (
          <div className="orders">
            {orders.map((o) => (
              <Link className="order-card" key={o.ref} href={`/${lang}/order/?ref=${o.ref}`}>
                <div>
                  <div className="ref num" dir="ltr">{o.ref}</div>
                  <div className="meta">
                    {new Date(o.at).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {' · '}{o.lines.reduce((n, l) => n + l.qty, 0)} {d.account.items}
                    {' · '}{o.payment === 'cod' ? d.checkout.cod : d.checkout.card}
                  </div>
                </div>
                <span className="amt">{money(o.total, lang)}</span>
                <span className="link-more">{d.account.view}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="prefs">
          <h3 style={{ fontSize: 13, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted-2)', fontWeight: 500, marginBottom: 6 }}>{d.account.prefs}</h3>
          <div className="prow">
            <span>{d.account.lang}</span>
            <span style={{ display: 'flex', gap: 8 }}>
              <Link className="lang-btn" href={`/ar${rest}`} hrefLang="ar">ع</Link>
              <Link className="lang-btn" href={`/en${rest}`} hrefLang="en">EN</Link>
            </span>
          </div>
          <button className="btn btn-line" style={{ marginTop: 14, padding: '10px 18px', fontSize: 13 }} onClick={wipe}>
            {cleared ? d.account.cleared : d.account.clear}
          </button>
        </div>
      </div>
    </div>
  );
}
