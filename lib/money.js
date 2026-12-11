export const FREE_SHIP = 1500;
export const money = (n, lang) =>
  new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(Math.round(n)) +
  (lang === 'ar' ? ' ج.م' : ' EGP');
