'use client';
import Link from 'next/link';
import { useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, FREE_SHIP } from '@/lib/store';
import { t } from '@/lib/ui';

export default function CartClient({ lang }) {
  const d = T[lang]; const { ready, cart, subtotal, discount, coupon, applyCoupon, setQty, remove, shipFree } = useStore();
  const [code, setCode] = useState(''); const [msg, setMsg] = useState('');
  if (!ready) return <div className="wrap cart-wrap"><p className="cnt">…</p></div>;
  const total = Math.max(0, subtotal - discount);
  const left = Math.max(0, FREE_SHIP - subtotal);

  return (
    <div className="wrap cart-wrap">
      {cart.length === 0 ? (
        <div className="empty">
          <p>{d.cart.empty}</p>
          <Link className="btn lime" style={{ marginTop: 18 }} href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div>
            <div className="cart-lines">
              {cart.map((l) => (
                <div className="cline" key={l.slug + l.size}>
                  <img src={`/mashi/img/${l.p.imgs[0]}.jpg`} alt={t(l.p.name, lang)} width="96" height="96" />
                  <div>
                    <h3><Link href={`/${lang}/product/${l.slug}/`}>{t(l.p.name, lang)}</Link></h3>
                    <div className="meta">{d.product.eu} {l.size} · {money(l.p.price, lang)}</div>
                    <div className="qty">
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
            <p className="demo-note" style={{ padding: '12px 2px' }}>{d.cart.note}</p>
          </div>
          <aside className="summary">
            <h3>{d.cart.title}</h3>
            <div className="body">
              <div className="row"><span>{d.cart.subtotal}</span><b>{money(subtotal, lang)}</b></div>
              {discount > 0 && <div className="row"><span>{d.cart.discount} ({coupon})</span><b>−{money(discount, lang)}</b></div>}
              <div className="row"><span>{d.cart.shipping}</span><b>{shipFree ? d.cart.free : money(60, lang)}</b></div>
              <div className="shipbar">
                {shipFree ? d.cart.freeShipOk : d.cart.freeShipLeft.replace('{n}', new Intl.NumberFormat('en-EG').format(left))}
                <div className="track"><i style={{ width: Math.min(100, (subtotal / FREE_SHIP) * 100) + '%' }} /></div>
              </div>
            </div>
            <div className="coupon">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder={d.cart.coupon} aria-label={d.cart.coupon} />
              <button onClick={() => setMsg(applyCoupon(code) ? 'ok' : 'bad')}>{d.cart.apply}</button>
            </div>
            {msg && <p className={msg === 'ok' ? 'msg good' : 'msg bad'} style={{ padding: '0 14px 8px' }} role="status">
              {msg === 'ok' ? d.cart.couponOk.replace('{p}', coupon) : d.cart.couponBad}
            </p>}
            <div className="row total"><span>{d.cart.total}</span><b>{money(total + (shipFree ? 0 : 60), lang)}</b></div>
            <Link className="btn lime" href={`/${lang}/checkout/`}>{d.cart.checkout}</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
