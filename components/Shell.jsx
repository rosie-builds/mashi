'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { T } from '@/lib/dict';
import { useStore } from '@/lib/store';
import { t } from '@/lib/ui';

export function LangSwitch({ lang }) {
  const path = usePathname() || '/';
  const other = lang === 'ar' ? 'en' : 'ar';
  const rest = path.replace(/^\/(ar|en)/, '') || '/';
  return (
    <Link className="lang" href={`/${other}${rest}`} hrefLang={other} aria-label={other === 'en' ? 'Switch to English' : 'التبديل للعربية'}>
      {T[lang].common.lang}
    </Link>
  );
}

export function Header({ lang }) {
  const d = T[lang]; const { count, wish } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => { const on = () => setScrolled(window.scrollY > 8); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  const links = [
    ['shop', d.nav.shop, '/shop'],
    ['new', d.nav.new, '/shop?sort=new'],
    ['about', d.nav.about, '/about'],
    ['contact', d.nav.contact, '/contact'],
  ];
  return (
    <>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => <span key={k}>{d.announce.map((a) => <b key={a}>{a}<i>✦</i></b>)}</span>)}
        </div>
      </div>
      <header className={scrolled ? 'hdr stuck' : 'hdr'}>
        <div className="wrap hdr-in">
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={d.common.menu}>
            <span /><span /><span />
          </button>
          <Link href={`/${lang}/`} className="logo" aria-label="MASHI">
            MASHI<i>.</i><em>ماشي</em>
          </Link>
          <nav className="nav">
            {links.map(([k, label, href]) => <Link key={k} href={`/${lang}${href}`}>{label}</Link>)}
          </nav>
          <div className="tools">
            <LangSwitch lang={lang} />
            <Link href={`/${lang}/wishlist/`} className="ic" aria-label={d.nav.wishlist}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20s-7-4.4-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.8C19 15.6 12 20 12 20z" /></svg>
              {wish.length > 0 && <b className="badge">{wish.length}</b>}
            </Link>
            <Link href={`/${lang}/cart/`} className="ic" aria-label={d.nav.cart}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 7h14l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 7z" /><path d="M9 7V5.6a3 3 0 0 1 6 0V7" /></svg>
              {count > 0 && <b className="badge lime">{count}</b>}
            </Link>
          </div>
        </div>
        <div className={open ? 'mnav on' : 'mnav'}>
          {links.map(([k, label, href]) => <Link key={k} href={`/${lang}${href}`}>{label}</Link>)}
          <Link href={`/${lang}/account/`}>{d.nav.account}</Link>
          <Link href={`/${lang}/wishlist/`}>{d.nav.wishlist} ({wish.length})</Link>
        </div>
      </header>
    </>
  );
}

export function Footer({ lang }) {
  const d = T[lang];
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <div className="logo big">MASHI<i>.</i></div>
            <p className="ftr-tag">{d.brandTag}</p>
            <p className="ftr-demo">{d.footer.demo}</p>
          </div>
          <div className="ftr-cols">
            <div><h4>{d.footer.cols.shop}</h4>
              <Link href={`/${lang}/shop/`}>{d.nav.shop}</Link>
              <Link href={`/${lang}/shop/?cat=sneakers`}>{t({ ar: 'سنيكرز', en: 'Sneakers' }, lang)}</Link>
              <Link href={`/${lang}/shop/?cat=running`}>{t({ ar: 'جري', en: 'Running' }, lang)}</Link>
              <Link href={`/${lang}/shop/?cat=formal`}>{t({ ar: 'كلاسيك', en: 'Formal' }, lang)}</Link>
              <Link href={`/${lang}/shop/?cat=kids`}>{t({ ar: 'أطفال', en: 'Kids' }, lang)}</Link>
            </div>
            <div><h4>{d.footer.cols.help}</h4>
              <Link href={`/${lang}/product/khatwa-cream-low/#sizes`}>{d.footer.links.size}</Link>
              <Link href={`/${lang}/contact/#faq`}>{d.footer.links.ship}</Link>
              <Link href={`/${lang}/contact/#faq`}>{d.footer.links.faq}</Link>
              <Link href={`/${lang}/contact/`}>{d.footer.links.contact}</Link>
              <Link href={`/${lang}/account/`}>{d.footer.links.account}</Link>
            </div>
            <div><h4>{d.footer.cols.about}</h4>
              <Link href={`/${lang}/about/`}>{d.footer.links.about}</Link>
              <a href="https://maps.google.com/?q=Maadi+Cairo" target="_blank" rel="noreferrer">{d.contact.address}</a>
              <a href={`tel:${d.contact.phone.replace(/\s/g, '')}`} dir="ltr">{d.contact.phone}</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
        <div className="ftr-bot">
          <span>© {new Date().getFullYear()} MASHI · {d.footer.rights}</span>
          <span>{d.footer.made} 🇪🇬</span>
        </div>
      </div>
    </footer>
  );
}
