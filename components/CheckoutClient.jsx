'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';
import { t } from '@/lib/ui';
import { Icon } from '@/components/icons';

const GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'الشرقية', 'المنوفية', 'أسيوط', 'الأقصر', 'أسوان'];
const GOVS_EN = ['Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Sharqia', 'Monufia', 'Asyut', 'Luxor', 'Aswan'];

export default function CheckoutClient({ lang }) {
  const d = T[lang];
  const router = useRouter();
  const { ready, cart, subtotal, discount, shipFree, placeOrder } = useStore();
  const [f, setF] = useState({ name: '', phone: '', email: '', gov: '', city: '', street: '', building: '', notes: '' });
  const [ship, setShip] = useState('standard');
  const [pay, setPay] = useState('cod');
  const [errs, setErrs] = useState([]);
  const [busy, setBusy] = useState(false);

  if (!ready) return <div className="wrap cart-page" />;
  if (cart.length === 0) {
    return (
      <div className="wrap cart-page">
        <div className="empty"><p>{d.cart.empty}</p><Link className="btn" href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div>
      </div>
    );
  }

  const shipCost = ship === 'pickup' ? 0 : ship === 'express' ? 120 : (shipFree ? 0 : 60);
  const total = Math.max(0, subtotal - discount) + shipCost;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const bad = [];
    if (f.name.trim().length < 3) bad.push('name');
    if (!/^01[0-9]{9}$/.test(f.phone.replace(/\s/g, ''))) bad.push('phone');
    if (!f.gov) bad.push('gov');
    if (!f.city.trim()) bad.push('city');
    if (!f.street.trim()) bad.push('street');
    setErrs(bad);
    if (bad.length) { document.querySelector('.field.err input, .field.err select')?.focus(); return; }
    setBusy(true);
    const order = placeOrder({ ...f, shipping: shipCost, shipMethod: ship, payment: pay, lang });
    router.push(`/${lang}/order/?ref=${order.ref}`);
  };

  const govList = lang === 'ar' ? GOVS : GOVS_EN;

  return (
    <form className="wrap co" onSubmit={submit} noValidate>
      <div className="co-form">
        <section className="co-step">
          <h2><span className="num">1</span>{d.checkout.step1}</h2>
          <div className="fields">
            <div className={errs.includes('name') ? 'field err' : 'field'}>
              <label htmlFor="name">{d.checkout.name}</label>
              <input id="name" value={f.name} onChange={set('name')} autoComplete="name" />
            </div>
            <div className={errs.includes('phone') ? 'field err' : 'field'}>
              <label htmlFor="phone">{d.checkout.phone}</label>
              <input id="phone" value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="01xxxxxxxxx" dir="ltr" autoComplete="tel" />
            </div>
            <div className="field full">
              <label htmlFor="email">{d.checkout.email}</label>
              <input id="email" type="email" value={f.email} onChange={set('email')} dir="ltr" autoComplete="email" />
            </div>
          </div>
        </section>

        <section className="co-step">
          <h2><span className="num">2</span>{d.checkout.step2}</h2>
          <div className="fields">
            <div className={errs.includes('gov') ? 'field err' : 'field'}>
              <label htmlFor="gov">{d.checkout.gov}</label>
              <select id="gov" value={f.gov} onChange={set('gov')}>
                <option value="">—</option>
                {govList.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className={errs.includes('city') ? 'field err' : 'field'}>
              <label htmlFor="city">{d.checkout.city}</label>
              <input id="city" value={f.city} onChange={set('city')} autoComplete="address-level2" />
            </div>
            <div className={errs.includes('street') ? 'field err' : 'field'}>
              <label htmlFor="street">{d.checkout.street}</label>
              <input id="street" value={f.street} onChange={set('street')} autoComplete="address-line1" />
            </div>
            <div className="field">
              <label htmlFor="bld">{d.checkout.building}</label>
              <input id="bld" value={f.building} onChange={set('building')} autoComplete="address-line2" />
            </div>
            <div className="field full">
              <label htmlFor="notes">{d.checkout.notes}</label>
              <textarea id="notes" rows="2" value={f.notes} onChange={set('notes')} />
            </div>
          </div>
        </section>

        <section className="co-step">
          <h2><span className="num">3</span>{d.checkout.step3}</h2>
          {d.checkout.methods.map((m) => (
            <label key={m.key} className={ship === m.key ? 'opt-card on' : 'opt-card'}>
              <input type="radio" name="ship" checked={ship === m.key} onChange={() => setShip(m.key)} />
              <span className="ot"><b>{m.name}</b><span>{m.note}</span></span>
              <span className="op">
                {m.price === 0 ? d.cart.free : (m.key === 'standard' && shipFree)
                  ? <><s>{money(60, lang)}</s>{d.cart.free}</>
                  : money(m.price, lang)}
              </span>
            </label>
          ))}
        </section>

        <section className="co-step">
          <h2><span className="num">4</span>{d.checkout.step4}</h2>
          <label className={pay === 'cod' ? 'opt-card on' : 'opt-card'}>
            <input type="radio" name="pay" checked={pay === 'cod'} onChange={() => setPay('cod')} />
            <span className="ot"><b>{d.checkout.cod}</b><span>{d.product.pay}</span></span>
            {Icon.cash({ style: { width: 18, height: 18, stroke: 'var(--muted)', fill: 'none', strokeWidth: 1.4, marginInlineStart: 'auto' } })}
          </label>
          <label className={pay === 'card' ? 'opt-card on' : 'opt-card'}>
            <input type="radio" name="pay" checked={pay === 'card'} onChange={() => setPay('card')} />
            <span className="ot"><b>{d.checkout.card}</b><span>{lang === 'ar' ? 'قريبًا' : 'Coming soon'}</span></span>
          </label>
          <p className="pay-note">{d.checkout.cardNote}</p>
        </section>

        {errs.length > 0 && <p className="msg bad" role="alert">{Icon.close({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 2 } })}{d.checkout.required}</p>}
      </div>

      <aside className="co-summary">
        <h3>{d.checkout.summary}</h3>
        {cart.map((l) => (
          <div className="co-line" key={l.slug + l.size}>
            <img src={`/mashi/img/${l.p.imgs[0]}.jpg`} alt="" width="52" height="52" />
            <div className="t">{t(l.p.name, lang)}<span>{d.product.eu} {l.size} · {l.qty}×</span></div>
            <b>{money(l.p.price * l.qty, lang)}</b>
          </div>
        ))}
        <div className="row" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 4px', fontSize: 13.5, color: 'var(--muted)' }}><span>{d.cart.subtotal}</span><b style={{ color: 'var(--ink)', fontWeight: 500 }}>{money(subtotal, lang)}</b></div>
        {discount > 0 && <div className="row" style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13.5, color: 'var(--muted)' }}><span>{d.cart.discount}</span><b style={{ color: 'var(--ink)', fontWeight: 500 }}>−{money(discount, lang)}</b></div>}
        <div className="row" style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13.5, color: 'var(--muted)' }}><span>{d.cart.shipping}</span><b style={{ color: 'var(--ink)', fontWeight: 500 }}>{shipCost === 0 ? d.cart.free : money(shipCost, lang)}</b></div>
        <div className="row total" style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--line)', marginTop: 10, paddingTop: 14, fontSize: 15 }}><span>{d.cart.total}</span><b style={{ fontSize: 18, fontWeight: 500 }}>{money(total, lang)}</b></div>
        <button className="btn btn-block" type="submit" disabled={busy}>{d.checkout.place}</button>
        <p className="demo-note">{d.cart.note}</p>
      </aside>
    </form>
  );
}
