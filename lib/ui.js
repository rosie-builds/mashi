export const cx = (...a) => a.filter(Boolean).join(' ');
export const t = (obj, lang) => (obj && (obj[lang] ?? obj.en)) ?? '';
export const slugPath = (lang, path = '') => `/${lang}${path ? '/' + path : '/'}`;
