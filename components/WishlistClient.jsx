'use client';
import Link from 'next/link';
import { T } from '@/lib/dict';
import { useStore, product } from '@/lib/store';
import { ProductCard } from '@/components/Ui';

export default function WishlistClient({ lang }) {
  const d = T[lang]; const { ready, wish, add } = useStore();
  const items = wish.map(product).filter(Boolean);
  if (!ready) return <div className="wrap cart-wrap"><p>…</p></div>;
  if (items.length === 0) return <div className="wrap cart-wrap"><div className="empty"><p>{d.wish.empty}</p><Link className="btn lime" style={{ marginTop: 16 }} href={`/${lang}/shop/`}>{d.cart.emptyCta}</Link></div></div>;
  return (
    <div className="wrap cart-wrap">
      <div className="shopbar"><span className="cnt">{items.length} {d.shop.results}</span></div>
      <div className="pgrid">{items.map((p, i) => <ProductCard key={p.slug} p={p} lang={lang} i={i} />)}</div>
    </div>
  );
}
