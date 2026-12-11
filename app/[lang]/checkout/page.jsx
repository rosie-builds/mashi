import { T } from '@/lib/dict';
import CheckoutClient from '@/components/CheckoutClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].checkout.title }; }

export default function Checkout({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb"><a href={`/${params.lang}/`}>MASHI</a><span className="sep">/</span><a href={`/${params.lang}/cart/`}>{d.nav.cart}</a><span className="sep">/</span><span>{d.checkout.title}</span></div>
          <h1>{d.checkout.title}</h1>
        </div>
      </div>
      <CheckoutClient lang={params.lang} />
    </>
  );
}
