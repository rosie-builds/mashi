'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { T } from '@/lib/dict';
import { money, useStore } from '@/lib/store';
import { t } from '@/lib/ui';
import { BRANDS, SIZE_TABLE } from '@/lib/data';
import { Icon } from '@/components/icons';

/* ------------------------------------------------------------- reveal */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = el.getBoundingClientRect();
    const alreadyVisible = box.top < window.innerHeight * 0.92;
    if (alreadyVisible) { el.classList.add('in'); return; }
    el.classList.add('rv-init');
    if (delay) el.style.transitionDelay = `${delay}ms`;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}

/* --------------------------------------------------------------- stars */
export function Stars({ value }) {
  return <span className="stars" aria-label={`${value}/5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= Math.round(value) ? 'on' : ''}>★</i>)}</span>;
}

export function BrandName({ k, lang }) {
  const b = BRANDS.find((x) => x.key === k);
  return <span>{b ? t(b.name, lang) : k}</span>;
}

export const tintOf = (p) => (p?.colors?.[0]?.hex || '#e9e2d6');
export const inStock = (p) => p.stock.some((s) => s > 0);

/* ---------------------------------------------------------- product card */
export function ProductCard({ p, lang, i = 0 }) {
  const d = T[lang];
  const { wish, toggleWish, add, setCartOpen, notify } = useStore();
  const saved = wish.includes(p.slug);
  const [picking, setPicking] = useState(false);
  const [done, setDone] = useState(false);
  const table = SIZE_TABLE[p.fit] || SIZE_TABLE.men;
  const soldOut = !inStock(p);
  const badge = p.badge === 'new' ? d.common.new : p.badge === 'bestseller' ? d.common.bestseller : null;

  const pick = (eu) => {
    add(p.slug, eu, 1);
    setPicking(false); setDone(true);
    notify(`${t(p.name, lang)} · ${d.product.eu} ${eu}`);
    setTimeout(() => setDone(false), 2200);
  };

  return (
    <Reveal delay={Math.min(i, 6) * 45} className="card">
      <div className="card-media" style={{ '--tint': tintOf(p) }}>
        <Link href={`/${lang}/product/${p.slug}/`} aria-label={t(p.name, lang)} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <img src={`/mashi/img/${p.imgs[0]}.jpg`} alt={t(p.name, lang)} width="1200" height="1200" loading={i < 4 ? 'eager' : 'lazy'} />
          <img className="alt" src={`/mashi/img/${p.imgs[1]}.jpg`} alt="" aria-hidden="true" width="1200" height="1200" loading="lazy" />
        </Link>
        <div className="card-badges">
          {badge && <span className={p.badge === 'new' ? 'pill accent' : 'pill'}>{badge}</span>}
          {p.compare && <span className="pill">−{Math.round((1 - p.price / p.compare) * 100)}%</span>}
          {soldOut && <span className="pill solid">{d.product.soldOut}</span>}
        </div>
        <button className={saved ? 'card-heart on' : 'card-heart'} onClick={() => toggleWish(p.slug)} aria-label={saved ? d.product.wished : d.product.wish} aria-pressed={saved}>
          {Icon.heart({})}
        </button>
        <div className={picking ? 'card-quick open' : 'card-quick'}>
          {picking ? (
            <div className="card-sizes">
              {table.map(([eu], si) => {
                const st = p.stock[si] ?? 0;
                return <button key={eu} onClick={() => pick(eu)} disabled={st === 0} aria-label={`${d.product.eu} ${eu}`}>{eu}</button>;
              })}
            </div>
          ) : (
            <button className="quick-btn" onClick={() => setPicking(true)} disabled={soldOut}>
              {done ? Icon.check({}) : Icon.plus({})}
              <span>{done ? d.product.added : soldOut ? d.product.soldOut : d.product.quickAdd}</span>
            </button>
          )}
        </div>
      </div>
      <div className="card-body">
        <span className="card-brand"><BrandName k={p.brand} lang={lang} /></span>
        <h3 className="card-name"><Link href={`/${lang}/product/${p.slug}/`}>{t(p.name, lang)}</Link></h3>
        <div className="card-price">
          <b>{money(p.price, lang)}</b>
          {p.compare && <s>{money(p.compare, lang)}</s>}
        </div>
      </div>
    </Reveal>
  );
}

/* --------------------------------------------------------------- toast */
export function Toast({ lang }) {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status">
      {Icon.check({})}<span>{toast}</span>
    </div>
  );
}
