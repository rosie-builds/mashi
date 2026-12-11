import { T } from '@/lib/dict';
import AccountClient from '@/components/AccountClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].account.title }; }

export default function Account({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb"><a href={`/${params.lang}/`}>MASHI</a><span className="sep">/</span><span>{d.nav.account}</span></div>
          <h1>{d.account.title}</h1>
        </div>
      </div>
      <AccountClient lang={params.lang} />
    </>
  );
}
