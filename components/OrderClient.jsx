'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, product } from '@/lib/store';
import { t } from '@/lib/ui';
import { Icon } from '@/components/icons';

export default function OrderClient({ lang }) {
  const d = T[lang];
  const { ready, orders } = useStore();
  const [ref, setRef] = useState(null);
  useEffect(() => { setRef(new URLSearchParams(window.location.search).get('ref')); }, []);
  const order = orders.find((o) => o.ref === ref);
  if (!ready) return <div className="wrap cart-page" />;
  if (!ref || !order) {
    return (
      <div className="wrap cart-page">
        <div className="empty"><p>{d.order.empty}</p><Link className="btn" href={`/${lang}/shop/`}>{d.order.back}</Link></div>
      </div>
    );
  }
  return (
    <div className="wrap">
      <div className="order-done">
        <span className="tick">{Icon.check({})}</span>
        <h1>{d.order.title}</h1>
        <p className="lede">{d.order.body}</p>
        <div className="refbox"><span>{d.order.ref}</span><b className="num" dir="ltr">{order.ref}</b></div>
        <div className="timeline">
          {d.order.status.map((st, i) => (
            <div key={st} className={i === 0 ? 'tl-item done' : i === 1 ? 'tl-item now' : 'tl-item pending'}>
              <span className="tl-dot" aria-hidden="true" />
              <span className="tl-text">
                <b>{st}</b>
                <span>{i === 0 ? new Date(order.at).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : i === 1 ? d.order.now : d.order.statusNote}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="order-lines">
          {order.lines.map((l) => {
            const p = product(l.slug);
            return (
              <div className="ol" key={l.slug + l.size}>
                <span>{p ? t(p.name, lang) : l.slug} · {d.product.eu} {l.size} · {l.qty}×</span>
                <b style={{ fontWeight: 500 }}>{money(l.price * l.qty, lang)}</b>
              </div>
            );
          })}
          <div className="ol"><span>{d.cart.total}</span><b>{money(order.total, lang)}</b></div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link className="btn" href={`/${lang}/shop/`}>{d.order.back}</Link>
          <Link className="btn btn-line" href={`/${lang}/account/`}>{d.order.account}</Link>
        </div>
      </div>
    </div>
  );
}
