import { T } from '@/lib/dict';
import WishlistClient from '@/components/WishlistClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].wish.title }; }

export default function Wishlist({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb"><a href={`/${params.lang}/`}>MASHI</a><span className="sep">/</span><span>{d.nav.wishlist}</span></div>
          <h1>{d.wish.title}</h1>
        </div>
      </div>
      <WishlistClient lang={params.lang} />
    </>
  );
}
