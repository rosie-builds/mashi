import '../../public/fonts/fonts.css';
import '../globals.css';
import { CartProvider } from '@/lib/store';
import { Header, Footer, CartDrawer, TabBar } from '@/components/Shell';
import { T, DIR, LANGS } from '@/lib/dict';

export const metadata = {
  title: { default: 'MASHI — سنيكرز من القاهرة', template: '%s · MASHI' },
  description: 'متجر سنيكرز وستريت وير من القاهرة. مقاسات كاملة وتوصيل لكل مصر.',
  manifest: '/mashi/manifest.webmanifest',
  icons: { icon: '/mashi/icons/icon-192.png', apple: '/mashi/icons/icon-192.png' },
};

export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }

export const viewport = { themeColor: '#faf8f4', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function LangLayout({ children, params }) {
  const lang = params.lang === 'en' ? 'en' : 'ar';
  return (
    <html lang={lang} dir={DIR[lang]}>
      <body>
        <a className="skip" href="#main">{lang === 'ar' ? 'تخطي للمحتوى' : 'Skip to content'}</a>
        <CartProvider>
          <Header lang={lang} />
          <main id="main">{children}</main>
          <Footer lang={lang} />
          <CartDrawer lang={lang} />
          <TabBar lang={lang} />
        </CartProvider>
        <script dangerouslySetInnerHTML={{ __html: `if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('/mashi/sw.js',{scope:'/mashi/'}).catch(function(){})})}` }} />
      </body>
    </html>
  );
}
