import { T } from '@/lib/dict';
import AccountClient from '@/components/AccountClient';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].account.title }; }

export default function Account({ params }) {
  const d = T[params.lang];
  return (
    <>
      <div className="pagehead"><div className="wrap"><div className="crumb">MASHI / {d.nav.account}</div><h1>{d.account.title}</h1></div></div>
      <AccountClient lang={params.lang} />
    </>
  );
}
