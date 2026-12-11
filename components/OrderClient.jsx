'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, product } from '@/lib/store';
import { t } from '@/lib/ui';

export default function OrderClient({ lang }) {
  const d = T[lang]; const { ready, orders } = useStore();
  const [ref, setRef] = useState(null);
  useEffect(() => { setRef(new URLSearchParams(window.location.search).get('ref')); }, []);
  const order = orders.find((o) => o.ref === ref);
  if (!ready) return <div className="wrap cart-wrap"><p>…</p></div>;
  if (!ref || !order) return <div className="wrap cart-wrap"><div className="empty"><p>{d.order.empty}</p><Link className="btn lime" style={{ marginTop: 16 }} href={`/${lang}/shop/`}>{d.order.back}</Link></div></div>;
  return (
    <div className="wrap">
      <div className="success">
        <div className="tick">✓</div>
        <h1>{d.order.title}</h1>
        <div className="refbox"><span>{d.order.ref}</span><b dir="ltr">{order.ref}</b></div>
        <p style={{ color: 'var(--grey)' }}>{d.order.body}</p>
        <div style={{ textAlign: 'start', border: '2px solid var(--ink)', marginTop: 22 }}>
          {order.lines.map((l) => { const p = product(l.slug); return (
            <div className="row" key={l.slug + l.size} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '1px solid var(--soft)', fontSize: 14 }}>
              <span>{p ? t(p.name, lang) : l.slug} · EU {l.size} × {l.qty}</span><b>{money(l.price * l.qty, lang)}</b>
            </div>
          ); })}
          <div className="row" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', fontWeight: 700 }}>
            <span>{d.cart.total}</span><b>{money(order.total, lang)}</b>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
          <Link className="btn" href={`/${lang}/shop/`}>{d.order.back}</Link>
          <Link className="btn ghost" href={`/${lang}/account/`}>{d.order.account}</Link>
        </div>
      </div>
    </div>
  );
}
