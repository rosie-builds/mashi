'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore, FREE_SHIP } from '@/lib/store';
import { t } from '@/lib/ui';

const GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'الشرقية', 'المنوفية', 'أسيوط', 'الأقصر', 'أسوان'];
const GOVS_EN = ['Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Sharqia', 'Monufia', 'Asyut', 'Luxor', 'Aswan'];

export default function CheckoutClient({ lang }) {
  const d = T[lang]; const router = useRouter();
  const { ready, cart, subtotal, discount, coupon, placeOrder, shipFree } = useStore();
  const [f, setF] = useState({ name: '', phone: '', email: '', gov: '', city: '', street: '', building: '', notes: '' });
  const [ship, setShip] = useState('standard');
  const [pay, setPay] = useState('cod');
  const [errs, setErrs] = useState([]);
  const [busy, setBusy] = useState(false);
  const methods = d.checkout.methods;
  const shipCost = ship === 'pickup' ? 0 : ship === 'express' ? 120 : (shipFree ? 0 : 60);
  const total = Math.max(0, subtotal - discount) + shipCost;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (!ready) return <div className="wrap cart-wrap"><p>…</p></div>;
  if (cart.length === 0) return <div className="wrap cart-wrap"><div className="empty"><p>{d.cart.empty}</p><Link className="btn lime" style={{ marginTop: 16 }} href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div></div>;

  const submit = (e) => {
    e.preventDefault(); setBusy(true);
    const bad = [];
    if (f.name.trim().length < 3) bad.push('name');
    if (!/^01[0-9]{9}$/.test(f.phone.replace(/\s/g, ''))) bad.push('phone');
    if (!f.city.trim()) bad.push('city');
    if (!f.street.trim()) bad.push('street');
    if (!f.gov) bad.push('gov');
    setErrs(bad);
    if (bad.length) { setBusy(false); return; }
    const order = placeOrder({ ...f, shipping: shipCost, shipMethod: ship, payment: pay, lang });
    router.push(`/${lang}/order/?ref=${order.ref}`);
  };

  return (
    <form className="wrap co-grid" onSubmit={submit} noValidate>
      <div>
        <section className="form-sec">
          <h3>{d.checkout.contact}</h3>
          <div className="fields">
            <div className={errs.includes('name') ? 'field err' : 'field'}><label htmlFor="name">{d.checkout.name} *</label><input id="name" value={f.name} onChange={set('name')} autoComplete="name" /></div>
            <div className={errs.includes('phone') ? 'field err' : 'field'}><label htmlFor="phone">{d.checkout.phone} *</label><input id="phone" value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="01xxxxxxxxx" dir="ltr" autoComplete="tel" /></div>
            <div className="field full"><label htmlFor="email">{d.checkout.email}</label><input id="email" type="email" value={f.email} onChange={set('email')} dir="ltr" autoComplete="email" /></div>
          </div>
        </section>
        <section className="form-sec">
          <h3>{d.checkout.address}</h3>
          <div className="fields">
            <div className={errs.includes('gov') ? 'field err' : 'field'}><label htmlFor="gov">{d.checkout.gov} *</label>
              <select id="gov" value={f.gov} onChange={set('gov')}><option value="">—</option>{(lang === 'ar' ? GOVS : GOVS_EN).map((g) => <option key={g} value={g}>{g}</option>)}</select>
            </div>
            <div className={errs.includes('city') ? 'field err' : 'field'}><label htmlFor="city">{d.checkout.city} *</label><input id="city" value={f.city} onChange={set('city')} /></div>
            <div className={errs.includes('street') ? 'field err' : 'field'}><label htmlFor="street">{d.checkout.street} *</label><input id="street" value={f.street} onChange={set('street')} /></div>
            <div className="field"><label htmlFor="bld">{d.checkout.building}</label><input id="bld" value={f.building} onChange={set('building')} /></div>
            <div className="field full"><label htmlFor="notes">{d.checkout.notes}</label><textarea id="notes" rows="2" value={f.notes} onChange={set('notes')} /></div>
          </div>
        </section>
        <section className="form-sec">
          <h3>{d.checkout.ship}</h3>
          {methods.map((m) => (
            <label key={m.key} className={ship === m.key ? 'opt on' : 'opt'}>
              <input type="radio" name="ship" checked={ship === m.key} onChange={() => setShip(m.key)} />
              <span>{m.name}</span>
              <span className="p">{m.price === 0 ? d.cart.free : (m.key === 'standard' && shipFree) ? <><s style={{ color: 'var(--grey)', fontSize: 12 }}>{money(60, lang)}</s> {d.cart.free}</> : money(m.price, lang)}</span>
            </label>
          ))}
        </section>
        <section className="form-sec">
          <h3>{d.checkout.pay}</h3>
          <label className={pay === 'cod' ? 'opt on' : 'opt'}><input type="radio" name="pay" checked={pay === 'cod'} onChange={() => setPay('cod')} /><span>{d.checkout.cod}</span></label>
          <label className={pay === 'card' ? 'opt on' : 'opt'}><input type="radio" name="pay" checked={pay === 'card'} onChange={() => setPay('card')} /><span>{d.checkout.card}</span></label>
          <p className="paybox">{d.checkout.cardNote}</p>
        </section>
        {errs.length > 0 && <p className="msg bad" role="alert">{d.checkout.required}</p>}
      </div>
      <aside className="summary">
        <h3>{d.checkout.summary}</h3>
        <div className="body">
          {cart.map((l) => (
            <div className="row" key={l.slug + l.size}><span>{t(l.p.name, lang)} · {l.size} × {l.qty}</span><b>{money(l.p.price * l.qty, lang)}</b></div>
          ))}
          <div className="row" style={{ borderTop: '1px solid var(--soft)' }}><span>{d.cart.subtotal}</span><b>{money(subtotal, lang)}</b></div>
          {discount > 0 && <div className="row"><span>{d.cart.discount}</span><b>−{money(discount, lang)}</b></div>}
          <div className="row"><span>{d.cart.shipping}</span><b>{shipCost === 0 ? d.cart.free : money(shipCost, lang)}</b></div>
        </div>
        <div className="row total"><span>{d.cart.total}</span><b>{money(total, lang)}</b></div>
        <button className="btn lime" type="submit" disabled={busy}>{d.checkout.place}</button>
        <p className="demo-note">{d.cart.note}</p>
      </aside>
    </form>
  );
}
