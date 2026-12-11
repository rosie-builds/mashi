'use client';
import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, BRANDS, GENDERS, SIZE_TABLE } from '@/lib/data';
import { T } from '@/lib/dict';
import { money } from '@/lib/store';
import { t } from '@/lib/ui';
import { ProductCard } from '@/components/Ui';

const PRICE_BUCKETS = [
  { key: 'a', max: 2000 },
  { key: 'b', min: 2000, max: 3000 },
  { key: 'c', min: 3000 },
];
const COLOR_KEYS = ['black', 'white', 'cream', 'grey', 'lime', 'tan', 'olive', 'navy', 'blush', 'sky', 'ecru', 'rust'];
const COLOR_LABEL = { black: ['أسود', 'Black'], white: ['أبيض', 'White'], cream: ['كريمي', 'Cream'], grey: ['رمادي', 'Grey'], lime: ['ليمون', 'Lime'], tan: ['بني', 'Tan'], olive: ['زيتوني', 'Olive'], navy: ['كحلي', 'Navy'], blush: ['وردي', 'Blush'], sky: ['سماوي', 'Sky'], ecru: ['إكرو', 'Ecru'], rust: ['صدأ', 'Rust'] };

export default function ShopClient({ lang }) {
  const d = T[lang];
  const [cat, setCat] = useState([]);
  const [brand, setBrand] = useState([]);
  const [size, setSize] = useState([]);
  const [color, setColor] = useState([]);
  const [gender, setGender] = useState([]);
  const [price, setPrice] = useState([]);
  const [sort, setSort] = useState('new');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('cat'); if (c) setCat([c]);
    const b = q.get('brand'); if (b) setBrand([b]);
    const s = q.get('sort'); if (s === 'new' || s === 'price-asc' || s === 'price-desc' || s === 'best') setSort(s);
    if (q.get('sort') === 'new') setSort('new');
  }, []);

  const toggle = (setter) => (v) => setter((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]));
  const allSizes = useMemo(() => Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes || []))), []);

  const list = useMemo(() => {
    let out = PRODUCTS.filter((p) => {
      if (cat.length && !cat.includes(p.cat)) return false;
      if (brand.length && !brand.includes(p.brand)) return false;
      if (gender.length && !gender.includes(p.fit)) return false;
      if (color.length && !p.colors.some((c) => color.includes(c.key))) return false;
      if (price.length) {
        const ok = price.some((k) => { const b = PRICE_BUCKETS.find((x) => x.key === k); return p.price >= (b.min || 0) && p.price < (b.max || 1e9); });
        if (!ok) return false;
      }
      if (size.length && !p.stock.some((s, i) => { const row = (SIZE_TABLE[p.fit] || SIZE_TABLE.men)[i]; return row && size.includes(row[0]) && s > 0; })) return false;
      return true;
    });
    const by = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, best: (a, b) => b.reviews - a.reviews, new: (a, b) => (b.drop ? 1 : 0) - (a.drop ? 1 : 0) };
    return out.sort(by[sort] || by.new);
  }, [cat, brand, gender, color, price, size, sort]);

  const any = cat.length + brand.length + gender.length + color.length + price.length + size.length > 0;
  const clear = () => { setCat([]); setBrand([]); setGender([]); setColor([]); setPrice([]); setSize([]); };
  const euSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

  return (
    <div className="wrap">
      <div className="shop-layout">
        <aside className={open ? 'filters open' : 'filters'} aria-label={d.shop.filters}>
          <h4>{d.shop.filters}</h4>
          <div className="fbox">
            <h5>{d.shop.cat}</h5>
            {CATEGORIES.map((c) => (
              <label className="fopt" key={c.key}><input type="checkbox" checked={cat.includes(c.key)} onChange={() => toggle(setCat)(c.key)} /><span>{t(c.name, lang)}</span><span className="n">{PRODUCTS.filter((p) => p.cat === c.key).length}</span></label>
            ))}
          </div>
          <div className="fbox">
            <h5>{d.shop.brand}</h5>
            {BRANDS.map((b) => (
              <label className="fopt" key={b.key}><input type="checkbox" checked={brand.includes(b.key)} onChange={() => toggle(setBrand)(b.key)} /><span>{t(b.name, lang)}</span><span className="n">{PRODUCTS.filter((p) => p.brand === b.key).length}</span></label>
            ))}
          </div>
          <div className="fbox">
            <h5>{d.shop.size}</h5>
            <div className="sizes">{euSizes.map((s) => <button key={s} className={size.includes(s) ? 'on' : ''} onClick={() => toggle(setSize)(s)} aria-pressed={size.includes(s)}>{s}</button>)}</div>
          </div>
          <div className="fbox">
            <h5>{d.shop.color}</h5>
            {COLOR_KEYS.map((k) => (
              <label className="fopt" key={k}><input type="checkbox" checked={color.includes(k)} onChange={() => toggle(setColor)(k)} /><span style={{ width: 13, height: 13, background: { black: '#111', white: '#fff', cream: '#EFE7D6', grey: '#9AA0A3', lime: '#D8FF3E', tan: '#A9713F', olive: '#6B6F45', navy: '#243B5A', blush: '#E6C3C0', sky: '#5BB7E8', ecru: '#E4DCC8', rust: '#A6491F' }[k], border: '1px solid #0c0c0d' }} />{lang === 'ar' ? COLOR_LABEL[k][0] : COLOR_LABEL[k][1]}</label>
            ))}
          </div>
          <div className="fbox">
            <h5>{d.shop.gender}</h5>
            {GENDERS.map((g) => (
              <label className="fopt" key={g.key}><input type="checkbox" checked={gender.includes(g.key)} onChange={() => toggle(setGender)(g.key)} /><span>{t(g.name, lang)}</span></label>
            ))}
          </div>
          <div className="fbox">
            <h5>{d.shop.price}</h5>
            {PRICE_BUCKETS.map((b) => (
              <label className="fopt" key={b.key}><input type="checkbox" checked={price.includes(b.key)} onChange={() => toggle(setPrice)(b.key)} />
                <span>{b.key === 'a' ? (lang === 'ar' ? 'أقل من ٢٠٠٠' : 'Under 2,000') : b.key === 'b' ? (lang === 'ar' ? '٢٠٠٠ – ٣٠٠٠' : '2,000 – 3,000') : (lang === 'ar' ? 'أكثر من ٣٠٠٠' : 'Over 3,000')}</span>
              </label>
            ))}
          </div>
          {any && <button className="fclear" onClick={clear}>{d.shop.clear}</button>}
        </aside>
        <div>
          <div className="shopbar">
            <button className="fbtn" onClick={() => setOpen(!open)}>{d.shop.filters} ({cat.length + brand.length + size.length + color.length + gender.length + price.length})</button>
            <span className="cnt">{d.shop.showing} {list.length} / {PRODUCTS.length} {d.shop.results}</span>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <span style={{ color: 'var(--grey)' }}>{d.shop.sort}</span>
              <select className="sel" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={d.shop.sort}>
                <option value="new">{d.shop.sortOpts[0]}</option>
                <option value="price-asc">{d.shop.sortOpts[1]}</option>
                <option value="price-desc">{d.shop.sortOpts[2]}</option>
                <option value="best">{d.shop.sortOpts[3]}</option>
              </select>
            </label>
          </div>
          {list.length === 0 ? (
            <div className="empty"><p>{d.shop.empty}</p><button className="btn ghost" style={{ marginTop: 16 }} onClick={clear}>{d.shop.clear}</button></div>
          ) : (
            <div className="pgrid">{list.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
