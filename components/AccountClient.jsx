'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';

export default function AccountClient({ lang }) {
  const d = T[lang]; const { ready, orders } = useStore();
  const [cleared, setCleared] = useState(false);
  const pathname = usePathname() || '/';
  const rest = pathname.replace(/^\/(ar|en)/, '') || '/';
  const wipe = () => { ['mashi.cart.v1', 'mashi.wish.v1', 'mashi.orders.v1', 'mashi.coupon.v1'].forEach((k) => localStorage.removeItem(k)); setCleared(true); setTimeout(() => location.reload(), 600); };
  return (
    <div className="wrap cart-wrap">
      <p style={{ color: 'var(--grey)', marginBottom: 20 }}>{d.account.guest}</p>
      <h3 style={{ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 12 }}>{d.account.orders}</h3>
      {!ready ? <p>…</p> : orders.length === 0 ? (
        <div className="empty"><p>{d.account.noOrders}</p><Link className="btn lime" style={{ marginTop: 16 }} href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div>
      ) : (
        <div className="orders">
          {orders.map((o) => (
            <div className="order-card" key={o.ref}>
              <div>
                <div className="r" dir="ltr">{o.ref}</div>
                <small>{new Date(o.at).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} · {o.lines.reduce((n, l) => n + l.qty, 0)} {d.account.items} · {o.payment === 'cod' ? d.checkout.cod : d.checkout.card}</small>
              </div>
              <b>{money(o.total, lang)}</b>
              <Link className="btn ghost" style={{ padding: '9px 16px', fontSize: 12 }} href={`/${lang}/order/?ref=${o.ref}`}>{d.account.view}</Link>
            </div>
          ))}
        </div>
      )}
      <div style={{ marginTop: 34, border: '2px solid var(--ink)', padding: 18, maxWidth: 520 }}>
        <h3 style={{ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 12 }}>{d.account.prefs}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--soft)' }}>
          <span>{d.account.lang}</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <Link className="lang" href={`/ar${rest}`}>ع</Link>
            <Link className="lang" href={`/en${rest}`}>EN</Link>
          </span>
        </div>
        <button className="btn ghost" style={{ marginTop: 14, padding: '10px 16px', fontSize: 12 }} onClick={wipe}>{cleared ? d.account.cleared : d.account.clear}</button>
      </div>
    </div>
  );
}
