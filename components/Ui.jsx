'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';
import { t } from '@/lib/ui';
import { BRANDS } from '@/lib/data';

export function Reveal({ children, delay = 0, y = 22, className = '' }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  // Content must never be invisible in the server HTML: it starts fully opaque and
  // only the offset animates, so a no-JS render (or a slow phone) still shows everything.
  return (
    <motion.div className={className} initial={{ opacity: 1, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Stars({ value }) {
  return <span className="stars" aria-label={value + '/5'}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= Math.round(value) ? 'on' : ''}>★</i>)}</span>;
}

export function BrandName({ k, lang }) { const b = BRANDS.find((x) => x.key === k); return <span>{b ? t(b.name, lang) : k}</span>; }

export function ProductCard({ p, lang, i = 0 }) {
  const d = T[lang]; const { wish, toggleWish } = useStore();
  const saved = wish.includes(p.slug);
  const badge = p.badge === 'new' ? d.common.new : p.badge === 'bestseller' ? d.best.title : null;
  return (
    <Reveal delay={Math.min(i, 5) * 0.05} className="pcard-wrap">
      <article className="pcard">
        <Link href={`/${lang}/product/${p.slug}/`} className="pcard-media">
          <img src={`/mashi/img/${p.imgs[0]}.jpg`} alt={t(p.name, lang)} width="1200" height="1200" loading={i < 4 ? 'eager' : 'lazy'} />
          <img className="alt" src={`/mashi/img/${p.imgs[1]}.jpg`} alt="" aria-hidden="true" width="1200" height="1200" loading="lazy" />
          {badge && <span className={p.badge === 'new' ? 'chip new' : 'chip'}>{badge}</span>}
          {p.compare && <span className="chip off">−{Math.round((1 - p.price / p.compare) * 100)}%</span>}
        </Link>
        <button className={saved ? 'heart on' : 'heart'} onClick={() => toggleWish(p.slug)} aria-label={saved ? d.product.wished : d.product.wish} aria-pressed={saved}>♥</button>
        <div className="pcard-body">
          <BrandName k={p.brand} lang={lang} />
          <h3><Link href={`/${lang}/product/${p.slug}/`}>{t(p.name, lang)}</Link></h3>
          <div className="pcard-price">
            <b>{money(p.price, lang)}</b>
            {p.compare && <s>{money(p.compare, lang)}</s>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function BigMarquee({ lang }) {
  const words = lang === 'ar'
    ? ['امشي على صوتك', 'نزلة جديدة كل خميس', 'مقاسات كاملة', 'من القاهرة للشارع']
    : ['WALK LIKE YOU MEAN IT', 'NEW DROP EVERY THURSDAY', 'FULL SIZE RUNS', 'CAIRO TO THE STREET'];
  const reduce = useReducedMotion();
  return (
    <div className="bigmarquee" aria-hidden="true">
      <div className={reduce ? 'bm-track static' : 'bm-track'}>
        {[0, 1].map((k) => <span key={k}>{words.map((w) => <b key={w}>{w}<i>●</i></b>)}</span>)}
      </div>
    </div>
  );
}
