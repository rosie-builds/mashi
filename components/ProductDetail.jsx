'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SIZE_TABLE, PRODUCTS, CATEGORIES, BRANDS } from '@/lib/data';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';
import { t } from '@/lib/ui';
import { Stars, BrandName, ProductCard, tintOf } from '@/components/Ui';
import { Icon } from '@/components/icons';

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
  const d = T[lang];
  const { add, wish, toggleWish, setCartOpen } = useStore();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState('');
  const [barOn, setBarOn] = useState(false);
  const actionsRef = useRef(null);
  const table = SIZE_TABLE[p.fit] || SIZE_TABLE.men;
  const saved = wish.includes(p.slug);
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.cat === p.cat || x.brand === p.brand)).slice(0, 4);
  const catName = t(CATEGORIES.find((c) => c.key === p.cat)?.name, lang);
  const brandName = t(BRANDS.find((b) => b.key === p.brand)?.name, lang);

  useEffect(() => {
    document.body.classList.add('has-buybar');
    return () => document.body.classList.remove('has-buybar');
  }, []);

  useEffect(() => {
    const el = actionsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setBarOn(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (eu) => { setSize(eu); setErr(''); setAdded(false); };
  const addToCart = (open) => {
    if (!size) { setErr(d.product.selectSize); return; }
    add(p.slug, size, 1);
    setAdded(true);
    if (open) setCartOpen(true);
  };

  const perks = [
    ['truck', d.product.ship],
    ['cash', d.product.pay],
    ['refresh', d.product.returns],
  ];

  return (
    <>
      <div className="wrap">
        <div className="page-head" style={{ paddingBottom: 18 }}>
          <div className="crumb">
            <Link href={`/${lang}/`}>MASHI</Link><span className="sep">/</span>
            <Link href={`/${lang}/shop/`}>{d.nav.shop}</Link><span className="sep">/</span>
            <Link href={`/${lang}/shop/?cat=${p.cat}`}>{catName}</Link><span className="sep">/</span>
            <span>{t(p.name, lang)}</span>
          </div>
        </div>

        <div className="pdp">
          <div className="pdp-gallery">
            <div className="pdp-main" style={{ '--tint': tintOf(p) }}>
              <img src={`/mashi/img/${p.imgs[img]}.jpg`} alt={t(p.name, lang)} width="1200" height="1200" />
            </div>
            <div className="thumbs">
              {p.imgs.map((im, i) => (
                <button key={im} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`${lang === 'ar' ? 'صورة' : 'Image'} ${i + 1}`} aria-pressed={i === img}>
                  <img src={`/mashi/img/${im}.jpg`} alt="" width="300" height="300" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <span className="pdp-brand"><BrandName k={p.brand} lang={lang} /> · {catName}</span>
            <h1>{t(p.name, lang)}</h1>
            <div className="rating-row">
              <Stars value={p.rating} />
              <span><span className="num">{p.rating}</span> · <span className="num">{p.reviews}</span> {d.product.reviewWord}</span>
            </div>
            <div className="price-row">
              <b>{money(p.price, lang)}</b>
              {p.compare && <><s>{money(p.compare, lang)}</s><span className="save">−{Math.round((1 - p.price / p.compare) * 100)}%</span></>}
            </div>
            <p className="pdp-desc">{t(p.desc, lang)}</p>
            <div className="swatches">
              {p.colors.map((c, i) => (
                <button key={c.key} className={i === 0 ? 'swatch on' : 'swatch'} style={{ background: c.hex }} aria-label={t(c.name, lang)} title={t(c.name, lang)} />
              ))}
              <span className="sw-label">{p.colors.map((c) => t(c.name, lang)).join(' / ')}</span>
            </div>

            <div className="size-head">
              <b>{d.product.chooseSize}</b>
              <a className="guide" href="#sizes">{d.product.sizeGuide}</a>
            </div>
            <div className="size-grid" id="sizes">
              {table.map(([eu, uk, us], i) => {
                const stock = p.stock[i] ?? 0;
                return (
                  <button key={eu} className={size === eu ? 'size-chip on' : 'size-chip'} disabled={stock === 0}
                    onClick={() => pick(eu)} aria-pressed={size === eu} aria-label={`${d.product.eu} ${eu}`}>
                    {eu}
                    <small className={stock > 0 && stock <= 2 ? 'low' : ''}>
                      {stock === 0 ? d.product.soldOut : stock <= 2 ? d.product.stockLow.replace('{n}', stock) : `UK ${uk}`}
                    </small>
                  </button>
                );
              })}
            </div>

            {err && <p className="msg bad" role="alert">{Icon.close({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 2 } })}{err}</p>}
            {added && <p className="msg good" role="status">{Icon.check({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 2 } })}{d.product.added} · <Link href={`/${lang}/cart/`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{d.nav.cart}</Link></p>}

            <div className="pdp-actions" ref={actionsRef}>
              <button className="btn btn-block" onClick={() => addToCart(true)}>{d.product.add}</button>
              <button className={saved ? 'wish-btn on' : 'wish-btn'} onClick={() => toggleWish(p.slug)} aria-pressed={saved} aria-label={saved ? d.product.wished : d.product.wish}>
                {Icon.heart({})}
              </button>
            </div>

            <div className="pdp-perks">
              {perks.map(([ic, label]) => <div key={label}>{Icon[ic]({})}<span>{label}</span></div>)}
            </div>

            <div className="acc">
              <details open>
                <summary>{d.product.details}</summary>
                <div className="acc-body">
                  <p>{t(p.desc, lang)}</p>
                  <p style={{ marginTop: 10 }}>{lang === 'ar' ? 'بييجي بكرتونة أصلية وشنطة قماش. لو المقاس مش مظبوط، الاستبدال مجاني خلال ١٤ يوم.' : 'Comes with the original box and a cloth bag. If the size is off, exchange it free within 14 days.'}</p>
                </div>
              </details>
              <details>
                <summary>{d.product.specs}</summary>
                <div className="acc-body">
                  <ul>
                    <li><span>{lang === 'ar' ? 'الخامة' : 'Upper'}</span><span>{p.cat === 'formal' ? (lang === 'ar' ? 'جلد طبيعي مصقول' : 'Polished full-grain leather') : (lang === 'ar' ? 'جلد / شبك تقني' : 'Leather / technical mesh')}</span></li>
                    <li><span>{lang === 'ar' ? 'النعل' : 'Sole'}</span><span>{lang === 'ar' ? 'مطاط مضغوط، ٢.٥ سم' : 'Compressed rubber, 25mm'}</span></li>
                    <li><span>{lang === 'ar' ? 'الوزن' : 'Weight'}</span><span className="num">{p.cat === 'running' ? '265' : '340'} g</span></li>
                    <li><span>{lang === 'ar' ? 'المقاس' : 'Fit'}</span><span>{lang === 'ar' ? 'طبيعي، خد مقاسك المعتاد' : 'True to size'}</span></li>
                    <li><span>{lang === 'ar' ? 'الألوان' : 'Colours'}</span><span>{p.colors.map((c) => t(c.name, lang)).join(' · ')}</span></li>
                  </ul>
                </div>
              </details>
              <details>
                <summary>{d.product.shipping}</summary>
                <div className="acc-body">
                  <p>{d.product.ship}</p>
                  <p style={{ marginTop: 8 }}>{d.product.freeShip} · {d.product.pay}</p>
                </div>
              </details>
              <details>
                <summary>{d.product.reviews} ({REVIEWS[lang].length})</summary>
                <div className="acc-body">
                  {REVIEWS[lang].map(([n, c, s, body]) => (
                    <div className="review" key={n}>
                      <div className="who"><b style={{ color: 'var(--ink)', fontWeight: 500 }}>{n}</b> · {c} <Stars value={s} /></div>
                      <p>{body}</p>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>

        <section className="sec sec-tight" id="sizes-table">
          <div className="sec-head">
            <div className="lhs">
              <h2 className="h2" style={{ fontSize: 'clamp(22px,2.6vw,32px)' }}>{d.product.sizeGuide}</h2>
              <p className="sub">{lang === 'ar' ? 'قيس رجلك بالسنتيمتر من الكعب لأطول صباع، وبعدين اختار المقاس.' : 'Measure your foot in centimetres from heel to longest toe, then pick the size.'}</p>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="sizetable">
              <thead><tr><th>EU</th><th>UK</th><th>US</th><th>{d.product.cm}</th></tr></thead>
              <tbody>
                {table.map(([eu, uk, us, cm]) => (
                  <tr key={eu} className={size === eu ? 'hl' : ''}><td className="num">{eu}</td><td className="num">{uk}</td><td className="num">{us}</td><td className="num">{cm}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="sec">
          <div className="sec-head">
            <div className="lhs"><h2 className="h2">{d.product.related}</h2></div>
            <Link className="link-more" href={`/${lang}/shop/?cat=${p.cat}`}>{d.shop.title}{Icon.arrow({ style: { width: 14, height: 14, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</Link>
          </div>
          <div className="grid">{related.map((r, i) => <ProductCard key={r.slug} p={r} lang={lang} i={i} />)}</div>
        </section>
      </div>

      <div className={barOn ? 'buy-bar on' : 'buy-bar'}>
        <div className="bb-price">
          <b>{money(p.price, lang)}</b>
          <span>{size ? `${d.product.eu} ${size}` : d.product.chooseSize}</span>
        </div>
        <button className="btn" onClick={() => addToCart(true)}>{d.product.add}</button>
      </div>
    </>
  );
}
