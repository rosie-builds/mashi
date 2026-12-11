'use client';
import Link from 'next/link';
import { useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, FREE_SHIP } from '@/lib/store';
import { t } from '@/lib/ui';
import { Icon } from '@/components/icons';

export default function CartClient({ lang }) {
  const d = T[lang];
  const { ready, cart, subtotal, discount, coupon, applyCoupon, setQty, remove, shipFree } = useStore();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  if (!ready) return <div className="wrap cart-page" />;
  const total = Math.max(0, subtotal - discount);
  const left = Math.max(0, FREE_SHIP - subtotal);
  const ship = shipFree ? 0 : 60;

  const apply = () => {
    const ok = applyCoupon(code);
    setMsg(ok ? 'ok' : 'bad');
    if (ok) { setBusy(true); setTimeout(() => setBusy(false), 240); }
  };

  if (cart.length === 0) {
    return (
      <div className="wrap cart-page">
        <div className="empty">
          <p>{d.cart.empty}</p>
          <Link className="btn" href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap cart-page">
      <div className="cart-grid">
        <div>
          <div className="cart-lines">
            {cart.map((l) => (
              <div className="line" key={l.slug + l.size}>
                <Link href={`/${lang}/product/${l.slug}/`}>
                  <img src={`/mashi/img/${l.p.imgs[0]}.jpg`} alt={t(l.p.name, lang)} width="92" height="92" />
                </Link>
                <div className="lm">
                  <h3><Link href={`/${lang}/product/${l.slug}/`}>{t(l.p.name, lang)}</Link></h3>
                  <div className="meta">
                    <span>{d.product.eu} {l.size}</span><span>·</span><span>{money(l.p.price, lang)}</span>
                  </div>
                  <div className="qty" style={{ marginTop: 10 }}>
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
          <p className="demo-note">{d.cart.note}</p>
        </div>

        <aside className="summary">
          <h3>{d.cart.title}</h3>
          <div className="row"><span>{d.cart.subtotal}</span><b>{money(subtotal, lang)}</b></div>
          {discount > 0 && <div className="row"><span>{d.cart.discount} ({coupon})</span><b>−{money(discount, lang)}</b></div>}
          <div className="row"><span>{d.cart.shipping}</span><b>{ship === 0 ? d.cart.free : money(ship, lang)}</b></div>
          <div className={shipFree ? 'ship-meter done' : 'ship-meter'}>
            <p>{shipFree ? d.cart.freeShipOk : d.cart.freeShipLeft.replace('{n}', new Intl.NumberFormat('en-EG').format(left))}</p>
            <div className="track"><i style={{ width: Math.min(100, (subtotal / FREE_SHIP) * 100) + '%' }} /></div>
          </div>
          <div className="coupon">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder={d.cart.coupon} aria-label={d.cart.coupon} />
            <button onClick={apply}>{d.cart.apply}</button>
          </div>
          {msg && (
            <p className={msg === 'ok' ? 'msg good' : 'msg bad'} role="status" aria-live="polite">
              {msg === 'ok' ? d.cart.couponOk.replace('{p}', coupon) : d.cart.couponBad}
            </p>
          )}
          <div className="row total"><span>{d.cart.total}</span><b>{money(total + ship, lang)}</b></div>
          <Link className={`btn btn-block${busy ? '' : ''}`} href={`/${lang}/checkout/`}>{d.cart.checkout}</Link>
          <Link className="btn btn-block btn-line" href={`/${lang}/shop/`} style={{ marginTop: 8 }}>{d.cart.continue}</Link>
        </aside>
      </div>
    </div>
  );
}
