import { PRODUCTS } from '@/lib/data';
import { T } from '@/lib/dict';
import { t } from '@/lib/ui';
import ProductDetail from '@/components/ProductDetail';

export function generateStaticParams() {
  const langs = ['ar', 'en'];
  return langs.flatMap((lang) => PRODUCTS.map((p) => ({ lang, slug: p.slug })));
}

export function generateMetadata({ params }) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) return {};
  const d = T[params.lang];
  return { title: t(p.name, params.lang), description: t(p.desc, params.lang), openGraph: { images: [`/mashi/img/${p.imgs[0]}.jpg`] } };
}

export default function ProductPage({ params }) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) return null;
  return <ProductDetail p={p} lang={params.lang} />;
}
