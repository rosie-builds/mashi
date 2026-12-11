import { T } from '@/lib/dict';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { const d = T[params.lang]; return { title: d.about.title, description: d.about.lead }; }

export default function About({ params }) {
  const lang = params.lang;
  const d = T[lang];
  return (
    <>
      <section className="sec sec-tight">
        <div className="wrap band">
          <div className="band-copy">
            <span className="eyebrow">MASHI · {lang === 'ar' ? 'من ٢٠٢١' : 'SINCE 2021'}</span>
            <h1 style={{ fontSize: 'clamp(34px,5vw,58px)', letterSpacing: '-.04em', marginTop: 10 }}>{d.about.title}</h1>
            <p style={{ fontSize: 16.5, color: 'var(--ink-2)' }}>{d.about.lead}</p>
          </div>
          <div className="band-img">
            <img src="/mashi/img/flatlay.jpg" alt={lang === 'ar' ? 'سنيكرز وكرتونة ماشي' : 'MASHI sneakers and box'} width="1500" height="1000" />
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap band" style={{ alignItems: 'start' }}>
          <div className="prose">
            {d.about.body.map((p) => <p key={p}>{p}</p>)}
            <p style={{ color: 'var(--muted-2)', fontSize: 13.5, marginTop: 18 }}>
              {lang === 'ar' ? 'ماشي علامة ديمو اتعملت كقطعة في معرض أعمال — الأسماء والأسعار وهمية.' : 'MASHI is a demo label built as a portfolio piece — names and prices are invented.'}
            </p>
          </div>
          <div className="values">
            {d.about.values.map(([h, p]) => <div key={h}><b>{h}</b><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec sec-dark on-dark">
        <div className="wrap band">
          <div className="band-copy">
            <span className="kicker">{d.contact.store}</span>
            <h2 className="h2">{lang === 'ar' ? 'الفرع' : 'The shop'}</h2>
            <p>{d.contact.address}<br />{d.contact.hoursVal}</p>
          </div>
          <div className="sizes-band">
            <div><b className="num">11</b><span>{lang === 'ar' ? 'ص — ١٠ م' : 'AM — 10PM'}</span></div>
            <div><b className="num">6</b><span>{lang === 'ar' ? 'أيام في الأسبوع' : 'days a week'}</span></div>
            <div><b className="num">14</b><span>{lang === 'ar' ? 'يوم استبدال' : 'day exchange'}</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
