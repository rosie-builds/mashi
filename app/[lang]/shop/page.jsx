import { T } from '@/lib/dict';
import ShopClient from '@/components/ShopClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }

export function generateMetadata({ params }) {
  const d = T[params.lang];
  return { title: d.shop.title, description: d.shop.sub };
}

export default function Shop({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb"><a href={`/${params.lang}/`}>MASHI</a><span className="sep">/</span><span>{d.nav.shop}</span></div>
          <h1>{d.shop.title}</h1>
          <p className="sub">{d.shop.sub}</p>
        </div>
      </div>
      <ShopClient lang={params.lang} />
    </>
  );
}
