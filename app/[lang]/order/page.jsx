import { T } from '@/lib/dict';
import OrderClient from '@/components/OrderClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].order.title }; }

export default function Order({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="pagehead"><div className="wrap"><div className="crumb">MASHI / {d.order.ref}</div></div></div>
      <OrderClient lang={params.lang} />
    </>
  );
}
