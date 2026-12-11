import Link from 'next/link';
import { PRODUCTS, CATEGORIES, BRANDS, SIZE_TABLE } from '@/lib/data';
import { T } from '@/lib/dict';
import { t } from '@/lib/ui';
import { ProductCard, Reveal } from '@/components/Ui';
import { Icon } from '@/components/icons';
import { Hero } from '@/components/Home';
import Newsletter from '@/components/Newsletter';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }

const STRIP_ICONS = ['truck', 'refresh', 'cash', 'ruler'];

export default function Home({ params }) {
  const lang = params.lang;
  const d = T[lang];
  const drops = PRODUCTS.filter((p) => p.drop).slice(0, 4);
  const best = PRODUCTS.filter((p) => p.badge === 'bestseller' || p.rating >= 4.5).slice(0, 8);
  const sizes = SIZE_TABLE.men.slice(2, 5);

  return (
    <>
      <Hero lang={lang} />

      <div className="strip">
        <div className="wrap strip-in">
          {d.strip.map((label, i) => (
            <div className="strip-item" key={label}>{Icon[STRIP_ICONS[i]]({})}<span>{label}</span></div>
          ))}
        </div>
      </div>

      <section className="sec sec-tight" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="cat-chips">
            {CATEGORIES.map((c) => (
              <Link key={c.key} className="cat-chip" href={`/${lang}/shop/?cat=${c.key}`}>
                <span className="cc-img"><img src={`/mashi/img/${c.img}.jpg`} alt="" width="140" height="140" loading="lazy" /></span>
                <span>{t(c.name, lang)}</span>
              </Link>
            ))}
            <Link className="cat-chip" href={`/${lang}/shop/`}>
              <span className="cc-img" style={{ background: 'var(--ink)', display: 'grid', placeItems: 'center', color: '#fff' }}>{Icon.arrow({ style: { width: 20, height: 20, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</span>
              <span>{d.mega.all}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="lhs">
              <span className="eyebrow">{d.hero.kicker}</span>
              <h2 className="h2" style={{ marginTop: 10 }}>{d.newDrops.title}</h2>
              <p className="sub">{d.newDrops.sub}</p>
            </div>
            <Link className="link-more" href={`/${lang}/shop/?sort=new`}>{d.newDrops.all}{Icon.arrow({ style: { width: 14, height: 14, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</Link>
          </div>
          <div className="grid">{drops.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <div className="sec-head">
            <div className="lhs">
              <h2 className="h2">{d.cats.title}</h2>
              <p className="sub">{d.cats.sub}</p>
            </div>
          </div>
          <div className="tiles">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.key} delay={i * 60}>
                <Link className="tile" href={`/${lang}/shop/?cat=${c.key}`}>
                  <img src={`/mashi/img/${c.img}.jpg`} alt={t(c.name, lang)} width="1200" height="1200" loading="lazy" />
                  <span className="tile-body">
                    <b>{t(c.name, lang)}</b>
                    <span className="arrow" aria-hidden="true">{Icon.arrow({ style: { width: 15, height: 15, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="lhs">
              <h2 className="h2">{d.best.title}</h2>
              <p className="sub">{d.best.sub}</p>
            </div>
            <Link className="link-more" href={`/${lang}/shop/?sort=best`}>{d.best.all}{Icon.arrow({ style: { width: 14, height: 14, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</Link>
          </div>
          <div className="grid">{best.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
        </div>
      </section>

      <section className="sec sec-tight">
        <div className="wrap">
          <Reveal>
            <div className="promo">
              <div className="promo-in">
                <span className="eyebrow" style={{ color: 'rgba(255,255,255,.8)' }}>{d.promo.kicker}</span>
                <h2 className="big-off" style={{ marginTop: 8 }}>−30%</h2>
                <h2 style={{ fontSize: 'clamp(22px,3vw,34px)', marginTop: 6 }}>{d.promo.title}</h2>
                <p>{d.promo.body}</p>
                <Link className="btn" href={`/${lang}/shop/?sort=new`}>{d.promo.cta}{Icon.arrow({ style: { width: 15, height: 15, stroke: 'currentColor', fill: 'none', strokeWidth: 1.8 } })}</Link>
              </div>
              <img src="/mashi/img/shoe-09-court.jpg" alt="" width="600" height="600" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-dark on-dark">
        <div className="wrap band">
          <div className="band-copy">
            <span className="kicker">{d.sizeBand.kicker}</span>
            <h2 className="h2">{d.sizeBand.title}</h2>
            <p>{d.sizeBand.body}</p>
            <div>
              <Link className="btn btn-accent" href={`/${lang}/product/khatwa-cream-low/#sizes`}>{d.sizeBand.cta}</Link>
            </div>
          </div>
          <div>
            <div className="sizes-band">
              {sizes.map(([eu, uk, us, cm]) => (
                <div key={eu}><b className="num">{eu}</b><span>UK {uk} · US {us} · {cm} {d.product.cm}</span></div>
              ))}
            </div>
            <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,.4)', marginTop: 14 }}>
              {lang === 'ar' ? 'المقاسات من ٣٦ لـ ٤٦ أوروبي في معظم الموديلات.' : 'Most models run EU 36 to 46.'}
            </p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingInline: 0 }}>
        <div className="wrap">
          <Reveal>
            <Link href={`/${lang}/about/`} style={{ position: 'relative', display: 'block', borderRadius: 'var(--r-xl)', overflow: 'hidden', minHeight: 'clamp(300px,42vw,520px)' }}>
              <img src="/mashi/img/campaign-street.jpg" alt={lang === 'ar' ? 'من شوارع القاهرة' : 'Cairo streets'} width="1536" height="1024" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,10,9,.82) 8%,rgba(10,10,9,.12) 62%)' }} />
              <div style={{ position: 'absolute', insetInline: 0, bottom: 0, padding: 'clamp(22px,3.4vw,46px)', color: '#fff', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
                <div>
                  <span className="eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>{lang === 'ar' ? 'من القاهرة' : 'FROM CAIRO'}</span>
                  <h2 className="h2" style={{ color: '#fff', marginTop: 10, maxWidth: '18ch' }}>
                    {lang === 'ar' ? 'الشوز بيتكلم قبل ما تتكلم' : 'The shoes talk before you do'}
                  </h2>
                </div>
                <span className="btn btn-light">{lang === 'ar' ? 'قصة ماشي' : 'Our story'}</span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-tight">
        <div className="wrap">
          <div className="sec-head">
            <div className="lhs">
              <h2 className="h2">{d.brands.title}</h2>
              <p className="sub">{d.brands.sub}</p>
            </div>
          </div>
          <div className="brand-grid">
            {BRANDS.map((b, i) => (
              <Reveal key={b.key} delay={i * 40}>
                <Link className="brand-cell" href={`/${lang}/shop/?brand=${b.key}`}>
                  <b>{t(b.name, lang)}</b>
                  <span>{t(b.note, lang)}</span>
                  <span className="go">{d.brands.shop} {Icon.arrow({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={BRANDS.length * 40}>
              <Link className="brand-cell" href={`/${lang}/shop/`} style={{ background: 'var(--ink)', color: '#fff', boxShadow: 'none' }}>
                <b>{lang === 'ar' ? 'كل الماركات' : 'ALL BRANDS'}</b>
                <span style={{ color: 'rgba(255,255,255,.5)' }}>{BRANDS.length} {lang === 'ar' ? 'ماركة' : 'labels'}</span>
                <span className="go" style={{ color: 'var(--accent)' }}>{d.mega.all} {Icon.arrow({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 1.6 } })}</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sec-tight" style={{ paddingBottom: 'clamp(60px,8vw,110px)' }}>
        <div className="wrap">
          <Newsletter lang={lang} />
        </div>
      </section>
    </>
  );
}
