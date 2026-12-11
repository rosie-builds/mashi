import { T } from '@/lib/dict';
import CartClient from '@/components/CartClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].cart.title }; }

export default function Cart({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="pagehead"><div className="wrap"><div className="crumb">MASHI / {d.nav.cart}</div><h1>{d.cart.title}</h1></div></div>
      <CartClient lang={params.lang} />
    </>
  );
}
