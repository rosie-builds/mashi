import { T } from '@/lib/dict';
import ContactForm from '@/components/ContactForm';

export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }]; }
export function generateMetadata({ params }) { const d = T[params.lang]; return { title: d.contact.title, description: d.contact.sub }; }

export default function Contact({ params }) {
  const lang = params.lang; const d = T[lang];
  return (
    <>
      <div className="pagehead"><div className="wrap"><div className="crumb">MASHI / {d.nav.contact}</div><h1>{d.contact.title}</h1><p className="sub">{d.contact.sub}</p></div></div>
      <div className="wrap contact-grid">
        <div>
          <ContactForm lang={lang} />
          <div style={{ marginTop: 16 }}>
            <div className="info-card"><h4>{d.contact.store}</h4><b>{d.contact.address}</b></div>
            <div className="info-card"><h4>{d.contact.hours}</h4><b>{d.contact.hoursVal}</b></div>
            <div className="info-card"><h4>{lang === 'ar' ? 'تليفون' : 'Phone'}</h4><b dir="ltr">{d.contact.phone}</b></div>
          </div>
        </div>
        <div id="faq">
          <h2 style={{ fontSize: 'clamp(26px,3.4vw,38px)', marginBottom: 16 }}>{d.contact.faq}</h2>
          <div className="faq">
            {d.contact.faqItems.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
