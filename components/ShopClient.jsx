'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, CATEGORIES, BRANDS, GENDERS, SIZE_TABLE } from '@/lib/data';
import { T } from '@/lib/dict';
import { t } from '@/lib/ui';
import { ProductCard } from '@/components/Ui';
import { Icon } from '@/components/icons';

const PRICE_BUCKETS = [
  { key: 'a', max: 2000 },
  { key: 'b', min: 2000, max: 3000 },
  { key: 'c', min: 3000 },
];
const COLOR_KEYS = ['black', 'white', 'cream', 'grey', 'lime', 'tan', 'olive', 'navy', 'blush', 'sky', 'ecru', 'rust'];
const COLOR_LABEL = {
  black: ['أسود', 'Black'], white: ['أبيض', 'White'], cream: ['كريمي', 'Cream'], grey: ['رمادي', 'Grey'],
  lime: ['ليمون', 'Lime'], tan: ['بني', 'Tan'], olive: ['زيتوني', 'Olive'], navy: ['كحلي', 'Navy'],
  blush: ['وردي', 'Blush'], sky: ['سماوي', 'Sky'], ecru: ['إكرو', 'Ecru'], rust: ['صدأ', 'Rust'],
};
const COLOR_HEX = { black: '#111', white: '#fff', cream: '#EFE7D6', grey: '#9AA0A3', lime: '#D8FF3E', tan: '#A9713F', olive: '#6B6F45', navy: '#243B5A', blush: '#E6C3C0', sky: '#5BB7E8', ecru: '#E4DCC8', rust: '#A6491F' };
const EU = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

function Skeleton() {
  return (
    <div className="card sk-card" aria-hidden="true">
      <div className="sk sk-media" />
      <div className="sk sk-line w60" />
      <div className="sk sk-line w40" />
    </div>
  );
}

export default function ShopClient({ lang }) {
  const d = T[lang];
  const [cat, setCat] = useState([]);
  const [brand, setBrand] = useState([]);
  const [size, setSize] = useState([]);
  const [color, setColor] = useState([]);
  const [gender, setGender] = useState([]);
  const [price, setPrice] = useState([]);
  const [sort, setSort] = useState('new');
  const [sheet, setSheet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState('');
  const booted = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('cat'); if (c) setCat([c]);
    const b = q.get('brand'); if (b) setBrand([b]);
    const s = q.get('sort');
    if (['new', 'price-asc', 'price-desc', 'best'].includes(s)) setSort(s);
    booted.current = true;
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sheet]);

  const touch = (fn) => (...args) => { setBusy(true); fn(...args); setTimeout(() => setBusy(false), 220); };
  const toggle = (setter) => touch((v) => setter((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v])));

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = PRODUCTS.filter((p) => {
      if (needle) {
        const hay = `${p.name.ar} ${p.name.en} ${p.desc.ar} ${p.desc.en} ${t(BRANDS.find((b) => b.key === p.brand)?.name, lang)} ${t(BRANDS.find((b) => b.key === p.brand)?.name, 'en')}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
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
    const by = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      best: (a, b) => b.reviews - a.reviews,
      new: (a, b) => (b.drop ? 1 : 0) - (a.drop ? 1 : 0),
    };
    return out.sort(by[sort] || by.new);
  }, [cat, brand, gender, color, price, size, sort, q, lang]);

  const activeCount = cat.length + brand.length + size.length + color.length + gender.length + price.length + (q.trim() ? 1 : 0);
  const clear = () => { setCat([]); setBrand([]); setGender([]); setColor([]); setPrice([]); setSize([]); setQ(''); };
  const clearOne = (setter, v) => () => touch(() => setter((a) => a.filter((x) => x !== v)))();

  const label = (k) => (lang === 'ar' ? COLOR_LABEL[k][0] : COLOR_LABEL[k][1]);
  const catName = (k) => t(CATEGORIES.find((c) => c.key === k)?.name, lang);
  const brandName = (k) => t(BRANDS.find((b) => b.key === k)?.name, lang);
  const priceName = (k) => k === 'a' ? (lang === 'ar' ? 'أقل من ٢٠٠٠' : 'Under 2,000') : k === 'b' ? (lang === 'ar' ? '٢٠٠٠ – ٣٠٠٠' : '2,000 – 3,000') : (lang === 'ar' ? 'أكثر من ٣٠٠٠' : 'Over 3,000');
  const genderName = (k) => t(GENDERS.find((g) => g.key === k)?.name, lang);

  const FilterBody = ({ inSheet = false }) => (
    <>
      <div className="fgroup">
        <h5>{d.shop.cat}</h5>
        {CATEGORIES.map((c) => (
          <label className="fopt" key={c.key}>
            <input type="checkbox" checked={cat.includes(c.key)} onChange={toggle(setCat).bind(null, c.key)} />
            <span>{t(c.name, lang)}</span>
            <span className="n">{PRODUCTS.filter((p) => p.cat === c.key).length}</span>
          </label>
        ))}
      </div>
      <div className="fgroup">
        <h5>{d.shop.size}</h5>
        <div className="fchips">
          {EU.map((s) => (
            <button key={s} className={size.includes(s) ? 'on' : ''} onClick={toggle(setSize).bind(null, s)} aria-pressed={size.includes(s)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="fgroup">
        <h5>{d.shop.color}</h5>
        {COLOR_KEYS.map((k) => (
          <label className="fopt" key={k}>
            <input type="checkbox" checked={color.includes(k)} onChange={toggle(setColor).bind(null, k)} />
            <span className="fdot" style={{ background: COLOR_HEX[k] }} />
            <span>{label(k)}</span>
          </label>
        ))}
      </div>
      <div className="fgroup">
        <h5>{d.shop.brand}</h5>
        {BRANDS.map((b) => (
          <label className="fopt" key={b.key}>
            <input type="checkbox" checked={brand.includes(b.key)} onChange={toggle(setBrand).bind(null, b.key)} />
            <span>{t(b.name, lang)}</span>
            <span className="n">{PRODUCTS.filter((p) => p.brand === b.key).length}</span>
          </label>
        ))}
      </div>
      <div className="fgroup">
        <h5>{d.shop.gender}</h5>
        {GENDERS.map((g) => (
          <label className="fopt" key={g.key}>
            <input type="checkbox" checked={gender.includes(g.key)} onChange={toggle(setGender).bind(null, g.key)} />
            <span>{t(g.name, lang)}</span>
          </label>
        ))}
      </div>
      <div className="fgroup">
        <h5>{d.shop.price}</h5>
        {PRICE_BUCKETS.map((b) => (
          <label className="fopt" key={b.key}>
            <input type="checkbox" checked={price.includes(b.key)} onChange={toggle(setPrice).bind(null, b.key)} />
            <span>{priceName(b.key)}</span>
          </label>
        ))}
      </div>
      {activeCount > 0 && <button className="fclear" onClick={() => touch(clear)()}>{d.shop.clear}</button>}
      {inSheet && <div style={{ height: 8 }} />}
    </>
  );

  return (
    <div className="wrap">
      <div className="searchbar">
        {Icon.search({})}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={d.search.placeholder} aria-label={d.search.placeholder} type="search" />
        {q && <button onClick={() => setQ('')}>{d.search.clear}</button>}
      </div>
      <div className="shop">
        <aside className="filters" aria-label={d.shop.filters}>
          <FilterBody />
        </aside>

        <div className="shop-main">
          <div className="shop-top">
            <button className="sheet-btn" onClick={() => setSheet(true)}>
              {d.shop.filters}
              {activeCount > 0 && <span className="dot">{activeCount}</span>}
            </button>
            <span className="count" aria-live="polite">
              <b className="num">{list.length}</b> {d.shop.of} <span className="num">{PRODUCTS.length}</span> {d.shop.results}
            </span>
            <div className="shop-tools">
              <label className="sr" htmlFor="sort">{d.shop.sort}</label>
              <select id="sort" className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="new">{d.shop.sortOpts[0]}</option>
                <option value="price-asc">{d.shop.sortOpts[1]}</option>
                <option value="price-desc">{d.shop.sortOpts[2]}</option>
                <option value="best">{d.shop.sortOpts[3]}</option>
              </select>
            </div>
          </div>

          {activeCount > 0 && (
            <div className="active-chips">
              {cat.map((v) => <button key={'c' + v} onClick={clearOne(setCat, v)}>{catName(v)} <span aria-hidden="true">×</span></button>)}
              {brand.map((v) => <button key={'b' + v} onClick={clearOne(setBrand, v)}>{brandName(v)} <span aria-hidden="true">×</span></button>)}
              {size.map((v) => <button key={'s' + v} onClick={clearOne(setSize, v)}>EU {v} <span aria-hidden="true">×</span></button>)}
              {color.map((v) => <button key={'k' + v} onClick={clearOne(setColor, v)}>{label(v)} <span aria-hidden="true">×</span></button>)}
              {gender.map((v) => <button key={'g' + v} onClick={clearOne(setGender, v)}>{genderName(v)} <span aria-hidden="true">×</span></button>)}
              {price.map((v) => <button key={'p' + v} onClick={clearOne(setPrice, v)}>{priceName(v)} <span aria-hidden="true">×</span></button>)}
              <button onClick={() => touch(clear)()} style={{ background: 'transparent', boxShadow: 'inset 0 0 0 1px var(--line-2)' }}>{d.shop.clear}</button>
            </div>
          )}

          {busy ? (
            <div className="grid" aria-busy="true">
              {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
            </div>
          ) : list.length === 0 ? (
            <div className="empty">
              <p>{d.shop.empty}</p>
              <button className="btn btn-line" onClick={() => touch(clear)()}>{d.shop.emptyCta}</button>
            </div>
          ) : (
            <div className="grid">{list.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
          )}
        </div>
      </div>

      <div className={sheet ? 'scrim on' : 'scrim'} onClick={() => setSheet(false)} aria-hidden="true" />
      <div className={sheet ? 'sheet on' : 'sheet'} role="dialog" aria-modal="true" aria-label={d.shop.filters} aria-hidden={!sheet}>
        <div className="sheet-grab" aria-hidden="true" />
        <div className="sheet-head">
          <h3>{d.shop.filters}</h3>
          <button className="close-btn" onClick={() => setSheet(false)} aria-label={d.common.close}>{Icon.close({})}</button>
        </div>
        <div className="sheet-body"><FilterBody inSheet /></div>
        <div className="sheet-foot">
          <button className="btn btn-line" onClick={() => touch(clear)()} style={{ flex: 1 }}>{d.shop.clear}</button>
          <button className="btn" onClick={() => setSheet(false)} style={{ flex: 1.4 }}>{d.shop.apply} ({list.length})</button>
        </div>
      </div>
    </div>
  );
}
