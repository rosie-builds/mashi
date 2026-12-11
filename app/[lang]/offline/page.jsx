import Link from 'next/link';
import { T } from '@/lib/dict';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { return { title: T[params.lang].offline.title }; }

export default function Offline({ params }) {
  const lang = params.lang; const d = T[lang];
  return (
    <div className="center-page">
      <div>
        <h1 style={{ fontSize: 'clamp(40px,7vw,88px)' }}>{d.offline.title}</h1>
        <p>{d.offline.body}</p>
        <Link className="btn lime" href={`/${lang}/`}>{d.notfound.cta}</Link>
      </div>
    </div>
  );
}
