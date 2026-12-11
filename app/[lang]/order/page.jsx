import { T } from '@/lib/dict';
import OrderClient from '@/components/OrderClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].order.title }; }

export default function Order({ params }) {
  return <OrderClient lang={params.lang} />;
}
