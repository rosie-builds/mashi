import { T } from '@/lib/dict';
import ContactForm from '@/components/ContactForm';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { const d = T[params.lang]; return { title: d.contact.title, description: d.contact.sub }; }

export default function Contact({ params }) {
  const lang = params.lang;
  const d = T[lang];
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumb"><a href={`/${lang}/`}>MASHI</a><span className="sep">/</span><span>{d.nav.contact}</span></div>
          <h1>{d.contact.title}</h1>
          <p className="sub">{d.contact.sub}</p>
        </div>
      </div>
      <div className="wrap cart-page">
        <div className="co" style={{ paddingBottom: 0 }}>
          <div>
            <ContactForm lang={lang} />
            <div style={{ marginTop: 20 }}>
              <div className="info-card"><h4>{d.contact.store}</h4><b>{d.contact.address}</b></div>
              <div className="info-card"><h4>{d.contact.hours}</h4><b>{d.contact.hoursVal}</b></div>
              <div className="info-card"><h4>{lang === 'ar' ? 'تليفون' : 'Phone'}</h4><b dir="ltr">{d.contact.phone}</b></div>
            </div>
          </div>
          <div id="faq">
            <h2 className="h2" style={{ fontSize: 'clamp(20px,2.4vw,28px)', marginBottom: 14 }}>{d.contact.faq}</h2>
            <div className="acc" style={{ marginTop: 0 }}>
              {d.contact.faqItems.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><div className="acc-body">{a}</div></details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
