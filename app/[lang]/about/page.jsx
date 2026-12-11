import { T } from '@/lib/dict';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { const d = T[params.lang]; return { title: d.about.title, description: d.about.lead }; }

export default function About({ params }) {
  const lang = params.lang; const d = T[lang];
  return (
    <>
      <section className="about-hero">
        <div className="txt">
          <span className="eyebrow">MASHI · {lang === 'ar' ? 'من ٢٠٢١' : 'SINCE 2021'}</span>
          <h1>{d.about.title}</h1>
          <p style={{ fontSize: 17, color: '#2b2b29', maxWidth: '46ch' }}>{d.about.lead}</p>
        </div>
        <img src="/mashi/img/flatlay.jpg" alt={lang === 'ar' ? 'سنيكرز وكرتونة ماشي' : 'MASHI sneakers and box'} width="1500" height="1000" />
      </section>
      <section className="sec">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,.9fr)', gap: 36, alignItems: 'start' }}>
          <div className="prose">
            {d.about.body.map((p) => <p key={p}>{p}</p>)}
            <p style={{ color: 'var(--grey)', fontSize: 14 }}>{lang === 'ar' ? 'ماشي علامة ديمو اتعملت كقطعة في معرض أعمال — الأسماء والأسعار وهمية.' : 'MASHI is a demo label built as a portfolio piece — names and prices are invented.'}</p>
          </div>
          <div className="values">
            {d.about.values.map(([h, p]) => <div key={h}><b>{h}</b><p>{p}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec band">
        <div className="wrap">
          <div><h2>{lang === 'ar' ? 'الفرع' : 'THE SHOP'}</h2><p>{d.contact.address}<br />{d.contact.hoursVal}</p></div>
          <div className="sizegraph"><div><b>11</b><span>{lang === 'ar' ? 'ص — ١٠ م' : 'AM — 10PM'}</span></div><div><b>6</b><span>{lang === 'ar' ? 'أيام في الأسبوع' : 'days a week'}</span></div><div><b>14</b><span>{lang === 'ar' ? 'يوم استبدال' : 'day exchange'}</span></div></div>
        </div>
      </section>
    </>
  );
}
