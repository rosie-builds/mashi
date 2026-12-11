import Link from 'next/link';
import { PRODUCTS, CATEGORIES, BRANDS, SIZE_TABLE } from '@/lib/data';
import { T } from '@/lib/dict';
import { money } from '@/lib/money';
import { t } from '@/lib/ui';
import { ProductCard, Reveal, BigMarquee, BrandName } from '@/components/Ui';
import Newsletter from '@/components/Newsletter';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }

export default function Home({ params }) {
  const lang = params.lang; const d = T[lang];
  const drops = PRODUCTS.filter((p) => p.drop).slice(0, 4);
  const best = PRODUCTS.filter((p) => p.badge === 'bestseller' || p.rating >= 4.5).slice(0, 8);
  const sizes = SIZE_TABLE.men.slice(2, 8);

  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">{d.hero.kicker}</span>
            <h1>{d.hero.title} <em>{d.hero.accent}</em></h1>
            <p className="lead">{d.hero.body}</p>
            <div className="hero-cta">
              <Link className="btn lime" href={`/${lang}/shop/`}>{d.hero.cta}</Link>
              <Link className="btn ghost" href={`/${lang}/shop/?cat=running`}>{d.hero.cta2}</Link>
            </div>
            <div className="hero-meta">
              <div><b>14</b><span>{lang === 'ar' ? 'موديل' : 'models'}</span></div>
              <div><b>7</b><span>{lang === 'ar' ? 'ماركات' : 'brands'}</span></div>
              <div><b dir="ltr">36–46</b><span>{lang === 'ar' ? 'مقاس أوروبي' : 'EU sizes'}</span></div>
              <div><b dir="ltr">2–4</b><span>{lang === 'ar' ? 'أيام توصيل' : 'days delivery'}</span></div>
            </div>
          </div>
          <div className="hero-media">
            <img src="/mashi/img/campaign-hero.jpg" alt={lang === 'ar' ? 'حملة ماشي — نزلة ٠٧' : 'MASHI campaign — drop 07'} width="1672" height="941" />
            <span className="hero-stamp">{lang === 'ar' ? 'نزلة ٠٧ · كمية محدودة' : 'DROP 07 · LIMITED'}</span>
          </div>
        </div>
      </section>

      <BigMarquee lang={lang} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div><h2>{d.newDrops.title}</h2><p className="sub">{d.newDrops.sub}</p></div>
            <Link className="more" href={`/${lang}/shop/`}>{d.newDrops.all}</Link>
          </div>
          <div className="dropstrip">
            {drops.map((p) => (
              <Link key={p.slug} href={`/${lang}/product/${p.slug}/`}>
                <figure><img src={`/mashi/img/${p.imgs[0]}.jpg`} alt={t(p.name, lang)} width="1200" height="1200" loading="lazy" /></figure>
                <div className="ds-body">
                  <span><BrandName k={p.brand} lang={lang} /></span>
                  <b>{t(p.name, lang)}</b>
                  <em>{money(p.price, lang)}</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div><h2>{d.cats.title}</h2><p className="sub">{d.cats.sub}</p></div></div>
          <div className="cats">
            {CATEGORIES.map((c) => (
              <Link key={c.key} className="cat" href={`/${lang}/shop/?cat=${c.key}`}>
                <img src={`/mashi/img/${c.img}.jpg`} alt={t(c.name, lang)} width="1200" height="1200" loading="lazy" />
                <div className="cat-body"><b>{t(c.name, lang)}</b><span>↗</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div><h2>{d.best.title}</h2><p className="sub">{d.best.sub}</p></div>
            <Link className="more" href={`/${lang}/shop/?sort=best`}>{d.shop.title}</Link>
          </div>
          <div className="pgrid">{best.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div><h2>{d.brands.title}</h2><p className="sub">{d.brands.sub}</p></div></div>
          <div className="brandwall">
            {BRANDS.map((b) => (
              <div key={b.key}>
                <b>{t(b.name, lang)}</b>
                <span>{t(b.note, lang)}</span>
                <Link href={`/${lang}/shop/?brand=${b.key}`}>{lang === 'ar' ? 'شوف القطع' : 'Shop brand'} →</Link>
              </div>
            ))}
            <div>
              <b>{lang === 'ar' ? 'كل الماركات' : 'ALL BRANDS'}</b>
              <span>{lang === 'ar' ? '٧ ماركات' : '7 labels'}</span>
              <Link href={`/${lang}/shop/`}>{lang === 'ar' ? 'المتجر' : 'Shop all'} →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div>
            <span className="eyebrow" style={{ color: '#8d8c86' }}>{lang === 'ar' ? 'المقاس' : 'FIT'}</span>
            <h2>{d.sizeBand.title}</h2>
            <p>{d.sizeBand.body}</p>
            <Link className="btn lime" href={`/${lang}/product/khatwa-cream-low/#sizes`}>{d.sizeBand.cta}</Link>
          </div>
          <div className="sizegraph">
            {sizes.map(([eu, uk, us, cm]) => (
              <div key={eu}><b>{eu}</b><span>EU · UK {uk} · US {us} · {cm}{d.product.cm}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ padding: 0, borderBottom: '2px solid var(--ink)' }}>
        <div style={{ position: 'relative', maxHeight: 460, overflow: 'hidden' }}>
          <img src="/mashi/img/campaign-street.jpg" alt={lang === 'ar' ? 'من شوارع القاهرة' : 'Cairo streets'} width="1536" height="1024" loading="lazy" style={{ width: '100%', height: 460, objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', background: 'linear-gradient(to top,rgba(12,12,13,.75),rgba(12,12,13,.05))' }}>
            <div className="wrap" style={{ paddingBottom: 28, color: '#fff' }}>
              <h2 style={{ fontSize: 'clamp(26px,4vw,46px)', maxWidth: '18ch' }}>
                {lang === 'ar' ? 'الشوز بيتكلم قبل ما تتكلم' : 'THE SHOES TALK BEFORE YOU DO'}
              </h2>
              <Link className="btn lime" style={{ marginTop: 16 }} href={`/${lang}/about/`}>{lang === 'ar' ? 'قصة ماشي' : 'Our story'}</Link>
            </div>
          </div>
        </div>
      </section>

      <Newsletter lang={lang} />
    </>
  );
}
