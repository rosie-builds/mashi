'use client';
import Link from 'next/link';
import { T } from '@/lib/dict';
import { useStore, product } from '@/lib/store';
import { ProductCard } from '@/components/Ui';

export default function WishlistClient({ lang }) {
  const d = T[lang];
  const { ready, wish } = useStore();
  const items = wish.map(product).filter(Boolean);
  if (!ready) return <div className="wrap cart-page" />;
  if (items.length === 0) {
    return <div className="wrap cart-page"><div className="empty"><p>{d.wish.empty}</p><Link className="btn" href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div></div>;
  }
  return (
    <div className="wrap cart-page">
      <p style={{ color: 'var(--muted)', fontSize: 13.5, marginBottom: 18 }}><span className="num">{items.length}</span> {d.shop.results}</p>
      <div className="grid">{items.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
    </div>
  );
}
