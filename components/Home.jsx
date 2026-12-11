'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { T } from '@/lib/dict';
import { Icon } from '@/components/icons';

/* Hero: dark editorial panel, one product image, soft glow, gentle parallax.
   All motion is transform-only and switches off under prefers-reduced-motion. */
export function Hero({ lang }) {
  const d = T[lang];
  const imgRef = useRef(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.setProperty('--py', `${y * 0.06}px`);
        raf = 0;
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <span className="kicker">{d.hero.kicker}</span>
          <h1>{d.hero.title} <em>{d.hero.accent}</em></h1>
          <p className="hero-lead">{d.hero.body}</p>
          <div className="hero-cta">
            <Magnetic className="btn btn-accent" href={`/${lang}/shop/`}>{d.hero.cta}</Magnetic>
            <Link className="btn btn-light" href={`/${lang}/product/khatwa-cream-low/#sizes`}>{d.hero.cta2}</Link>
          </div>
          <div className="hero-stats">
            {d.hero.stats.map(([b, s]) => (
              <div key={s}><b className="num">{b}</b><span>{s}</span></div>
            ))}
          </div>
        </div>
        <div className="hero-media">
          <span className="hero-glow" aria-hidden="true" />
          <img ref={imgRef} src="/mashi/img/campaign-hero.jpg" alt={lang === 'ar' ? 'حملة ماشي — نزلة ٠٧' : 'MASHI campaign — drop 07'} width="1672" height="941" />
          <span className="hm-tag">{Icon.plus({ style: { width: 13, height: 13, stroke: 'currentColor', fill: 'none', strokeWidth: 2 } })}{d.hero.tag}</span>
        </div>
      </div>
    </section>
  );
}

/* Button that leans a few pixels toward the cursor. */
export function Magnetic({ children, href, className = 'btn', strength = 6 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate(${(x * strength).toFixed(2)}px, ${(y * strength * 0.6).toFixed(2)}px)`;
    };
    const reset = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', reset);
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', reset); };
  }, [strength]);
  return <Link ref={ref} className={className} href={href}>{children}</Link>;
}
