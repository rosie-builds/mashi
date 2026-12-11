'use client';
import Link from 'next/link';
import { useState } from 'react';
import { SIZE_TABLE, PRODUCTS } from '@/lib/data';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';
import { t } from '@/lib/ui';
import { Stars, BrandName, ProductCard } from '@/components/Ui';

const REVIEWS = {
  ar: [
    ['سلمى ع.', 'المعادي', 5, 'المقاس مظبوط والجلد ناعم جدًا. لبستهم ٣ أسابيع كل يوم ومفيش أي علامة.'],
    ['أحمد م.', 'مدينة نصر', 4, 'الشكل جامد والتوصيل وصل في يومين. بس النعل تقيل شوية في الأول.'],
    ['نور', 'الإسكندرية', 5, 'طلبت مقاس أكبر نص درجة وطلع صح. الكرتونة والشنطة وصلوا معاهم.'],
  ],
  en: [
    ['Salma A.', 'Maadi', 5, 'True to size and the leather is soft. Worn daily for three weeks, no creasing yet.'],
    ['Ahmed M.', 'Nasr City', 4, 'Looks great and arrived in two days. The sole felt heavy for the first week.'],
    ['Nour', 'Alexandria', 5, 'Went half a size up and it was right. Box and dust bag came with it.'],
  ],
};

export default function ProductDetail({ p, lang }) {
  const d = T[lang]; const { add, wish, toggleWish } = useStore();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('desc');
  const table = SIZE_TABLE[p.fit] || SIZE_TABLE.men;
  const saved = wish.includes(p.slug);
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.cat === p.cat || x.brand === p.brand)).slice(0, 4);

  const pick = (eu) => { setSize(eu); setErr(''); setAdded(false); };
  const addToCart = () => {
    if (!size) { setErr(d.product.selectSize); return; }
    add(p.slug, size, 1); setAdded(true);
  };

  return (
    <>
      <div className="wrap">
        <div className="pagehead" style={{ padding: '14px 0 0', borderBottom: 0 }}>
          <div className="crumb" style={{ marginBottom: 0 }}>
            <Link href={`/${lang}/shop/`}>{d.nav.shop}</Link> / <Link href={`/${lang}/shop/?cat=${p.cat}`}>{t(({ sneakers: { ar: 'سنيكرز', en: 'Sneakers' }, running: { ar: 'جري', en: 'Running' }, formal: { ar: 'كلاسيك', en: 'Formal' }, kids: { ar: 'أطفال', en: 'Kids' } })[p.cat], lang)}</Link> / {t(p.name, lang)}
          </div>
        </div>
        <div className="pdp">
          <div className="gallery">
            <div className="thumbs">
              {p.imgs.map((im, i) => (
                <button key={im} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`${lang === 'ar' ? 'صورة' : 'Image'} ${i + 1}`}>
                  <img src={`/mashi/img/${im}.jpg`} alt="" width="1200" height="1200" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="gmain">
              <img src={`/mashi/img/${p.imgs[img]}.jpg`} alt={t(p.name, lang)} width="1200" height="1200" />
            </div>
          </div>
          <div className="pdp-info">
            <span className="pdp-brand"><BrandName k={p.brand} lang={lang} /></span>
            <h1>{t(p.name, lang)}</h1>
            <div className="rating-row"><Stars value={p.rating} /><span>{p.rating} · {p.reviews} {d.product.reviewWord}</span></div>
            <div className="pdp-price">
              <b>{money(p.price, lang)}</b>
              {p.compare && <><s>{money(p.compare, lang)}</s><span className="save">−{Math.round((1 - p.price / p.compare) * 100)}%</span></>}
            </div>
            <p className="pdp-desc">{t(p.desc, lang)}</p>

            <div className="size-head"><b>{d.product.selectSize}</b><a href="#sizes">{d.product.sizeGuide}</a></div>
            <div className="sizegrid">
              {table.map(([eu, uk, us, cm], i) => {
                const stock = p.stock[i] ?? 0;
                return (
                  <button key={eu} className={size === eu ? 'sizebtn on' : 'sizebtn'} disabled={stock === 0} onClick={() => pick(eu)} aria-pressed={size === eu}>
                    {eu}<small>{stock === 0 ? d.product.soldOut : stock <= 2 ? d.product.stockLow.replace('{n}', stock) : `UK ${uk} · US ${us}`}</small>
                  </button>
                );
              })}
            </div>
            {err && <p className="msg bad" role="alert">{err}</p>}
            {added && <p className="msg good" role="status">{d.product.added} · <Link href={`/${lang}/cart/`} style={{ textDecoration: 'underline' }}>{d.nav.cart}</Link></p>}
            <div className="pdp-actions">
              <button className="btn lime" onClick={addToCart}>{added ? d.product.added : d.product.add}</button>
              <button className={saved ? 'wishbtn on' : 'wishbtn'} onClick={() => toggleWish(p.slug)} aria-pressed={saved}>♥ {saved ? d.product.wished : d.product.wish}</button>
            </div>
            <p className="pdp-ship">{d.product.shipping}</p>

            <div className="tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'desc'} className={tab === 'desc' ? 'on' : ''} onClick={() => setTab('desc')}>{d.product.desc}</button>
              <button role="tab" aria-selected={tab === 'specs'} className={tab === 'specs' ? 'on' : ''} onClick={() => setTab('specs')}>{d.product.features}</button>
              <button role="tab" aria-selected={tab === 'rev'} className={tab === 'rev' ? 'on' : ''} onClick={() => setTab('rev')}>{d.product.reviews} ({REVIEWS[lang].length})</button>
            </div>
            <div className="tabbody">
              {tab === 'desc' && <div className="prose" style={{ fontSize: 15 }}><p>{t(p.desc, lang)}</p><p style={{ color: 'var(--grey)' }}>{lang === 'ar' ? 'بييجي بكرتونة أصلية وشنطة قماش. لو المقاس مش مظبوط، الاستبدال مجاني خلال ١٤ يوم.' : 'Comes with the original box and a cloth bag. If the size is off, exchange it free within 14 days.'}</p></div>}
              {tab === 'specs' && <ul>
                <li>{lang === 'ar' ? 'الخامة' : 'Upper'} — {p.cat === 'formal' ? (lang === 'ar' ? 'جلد طبيعي مصقول' : 'Polished full-grain leather') : (lang === 'ar' ? 'جلد / شبك تقني' : 'Leather / technical mesh')}</li>
                <li>{lang === 'ar' ? 'النعل' : 'Sole'} — {lang === 'ar' ? 'مطاط مضغوط، ٢.٥ سم' : 'Compressed rubber, 25mm'}</li>
                <li>{lang === 'ar' ? 'الوزن' : 'Weight'} — {p.cat === 'running' ? '265' : '340'} g ({lang === 'ar' ? 'مقاس ٤٢' : 'EU 42'})</li>
                <li>{lang === 'ar' ? 'المقاس' : 'Fit'} — {lang === 'ar' ? 'مقاسه طبيعي، خد مقاسك المعتاد' : 'True to size, take your usual'}</li>
                <li>{lang === 'ar' ? 'الألوان' : 'Colours'} — {p.colors.map((c) => t(c.name, lang)).join(' · ')}</li>
              </ul>}
              {tab === 'rev' && <div>{REVIEWS[lang].map(([n, c, s, body]) => (
                <div className="review" key={n}><b>{n}</b> <span className="who">· {c}</span><Stars value={s} /><p>{body}</p></div>
              ))}</div>}
            </div>
          </div>
        </div>

        <section id="sizes" className="sec tight" style={{ borderTop: '2px solid var(--ink)', marginTop: 10 }}>
          <div className="sec-head"><div><h2 style={{ fontSize: 'clamp(24px,3vw,36px)' }}>{d.product.sizeGuide}</h2><p className="sub">{lang === 'ar' ? 'قيس رجلك بالسنتيمتر من الكعب لأطول صباع، وبعدين اختار المقاس.' : 'Measure your foot in centimetres from heel to longest toe, then pick the size.'}</p></div></div>
          <table className="sizetable">
            <thead><tr><th>EU</th><th>UK</th><th>US</th><th>{d.product.cm}</th></tr></thead>
            <tbody>{table.map(([eu, uk, us, cm]) => <tr key={eu} className={size === eu ? 'hl' : ''}><td>{eu}</td><td>{uk}</td><td>{us}</td><td>{cm}</td></tr>)}</tbody>
          </table>
        </section>

        <section className="sec">
          <div className="sec-head"><div><h2 style={{ fontSize: 'clamp(26px,3.4vw,40px)' }}>{d.product.related}</h2></div></div>
          <div className="pgrid">{related.map((r, i) => <ProductCard key={r.slug} p={r} lang={lang} i={i} />)}</div>
        </section>
      </div>
    </>
  );
}
