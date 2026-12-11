export const BASE = '/mashi';

export const BRANDS = [
  { key: 'mashi', name: { ar: 'ماشي', en: 'MASHI' }, note: { ar: 'بيتنا', en: 'House label' } },
  { key: 'nile88', name: { ar: 'نايل ٨٨', en: 'NILE 88' }, note: { ar: 'كورت من التسعينات', en: "90s court" } },
  { key: 'giza', name: { ar: 'جيزة ران كلوب', en: 'GIZA RUN CLUB' }, note: { ar: 'عدّاء', en: 'Performance' } },
  { key: 'tanto', name: { ar: 'تانتو', en: 'TANTO' }, note: { ar: 'شارع', en: 'Street' } },
  { key: 'khedive', name: { ar: 'خديوي', en: 'KHEDIVE' }, note: { ar: 'كلاسيك', en: 'Classic' } },
  { key: 'sahara', name: { ar: 'صحارى كورت', en: 'SAHARA COURT' }, note: { ar: 'ترايل', en: 'Trail' } },
  { key: 'balad', name: { ar: 'بلد', en: 'BALAD' }, note: { ar: 'يومي', en: 'Everyday' } },
];

export const CATEGORIES = [
  { key: 'sneakers', name: { ar: 'سنيكرز', en: 'Sneakers' }, img: 'shoe-01-cream' },
  { key: 'running', name: { ar: 'جري', en: 'Running' }, img: 'shoe-03-grey-knit' },
  { key: 'formal', name: { ar: 'كلاسيك', en: 'Formal' }, img: 'shoe-05-derby' },
  { key: 'kids', name: { ar: 'أطفال', en: 'Kids' }, img: 'shoe-07-kids' },
];

export const GENDERS = [
  { key: 'men', name: { ar: 'رجالي', en: 'Men' } },
  { key: 'women', name: { ar: 'نسائي', en: 'Women' } },
  { key: 'unisex', name: { ar: 'للجنسين', en: 'Unisex' } },
  { key: 'kids', name: { ar: 'أطفال', en: 'Kids' } },
];

// EU / UK / US / CM conversion, the source of truth for every size chip.
const MEN = [[39,5.5,6.5,24.5],[40,6.5,7,25.5],[41,7.5,8,26],[42,8,8.5,26.5],[43,9,9.5,27.5],[44,9.5,10,28],[45,10.5,11,29],[46,11,11.5,29.5]];
const WOMEN = [[36,3.5,5,22.5],[37,4,5.5,23.5],[38,5,6.5,24],[39,5.5,7,24.5],[40,6.5,7.5,25.5],[41,7.5,8.5,26]];
const KIDS = [[28,10,10.5,17.5],[29,11,11.5,18],[30,11.5,12,18.5],[31,12.5,13,19],[32,13,13.5,19.5],[33,1,1.5,20],[34,1.5,2,21],[35,2.5,3,22]];

export const SIZE_TABLE = { men: MEN, women: WOMEN, kids: KIDS, unisex: MEN };

function sizes(fit, stock) {
  const rows = SIZE_TABLE[fit] || MEN;
  return rows.map(([eu, uk, us, cm], i) => ({ eu, uk, us, cm, stock: stock[i] ?? 0 }));
}

const IMG = (n) => `/img/${n}.jpg`;

export const PRODUCTS = [
  {
    slug: 'khatwa-cream-low', brand: 'mashi', cat: 'sneakers', fit: 'unisex', price: 2450, compare: 2900,
    name: { ar: 'خطوة — جلد كريمي', en: 'Khatwa Low — Cream Leather' },
    desc: { ar: 'السنيكر اليومي اللي بيتلبس مع أي حاجة. جلد طبيعي كريمي، نعل مطاطي سميك، وتاب أخضر ليمون في الضهر.', en: 'The everyday sneaker that goes with everything. Full-grain cream leather, a thick rubber cupsole and a lime heel tab.' },
    colors: [{ key: 'cream', name: { ar: 'كريمي', en: 'Cream' }, hex: '#EFE7D6' }, { key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#141414' }],
    stock: [0, 4, 6, 8, 5, 3, 2, 0], imgs: ['shoe-01-cream', 'detail-sole', 'flatlay'], badge: 'bestseller', rating: 4.8, reviews: 214, drop: true,
  },
  {
    slug: 'tanto-void-runner', brand: 'tanto', cat: 'sneakers', fit: 'men', price: 3200,
    name: { ar: 'تانتو فويد', en: 'Tanto Void Runner' },
    desc: { ar: 'شكل تقيل وواسع، بطانة مبططة ونعل متعدد الطبقات. الحركة في الشارع بتبان أسهل.', en: 'Chunky and wide, with a padded collar and a layered sole. Street miles feel lighter.' },
    colors: [{ key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#111111' }, { key: 'grey', name: { ar: 'رمادي', en: 'Grey' }, hex: '#8A8D91' }],
    stock: [3, 5, 7, 9, 4, 0, 2, 1], imgs: ['shoe-02-black-runner', 'detail-sole', 'campaign-hero'], badge: 'new', rating: 4.6, reviews: 96, drop: true,
  },
  {
    slug: 'giza-knit-lime', brand: 'giza', cat: 'running', fit: 'unisex', price: 2980, compare: 3400,
    name: { ar: 'جيزة نيت — ليمون', en: 'Giza Knit — Lime' },
    desc: { ar: 'جري يومي: بطانة نيت زي الشراب، نعل أخضر خفيف فيه وحدة هواء في الكعب. للتمرين وللمشوار.', en: 'Daily running: a sock-fit knit upper, a light lime midsole with a heel air unit. Built for the run and the walk after it.' },
    colors: [{ key: 'grey', name: { ar: 'رمادي', en: 'Grey' }, hex: '#9AA0A3' }, { key: 'lime', name: { ar: 'ليمون', en: 'Lime' }, hex: '#D8FF3E' }],
    stock: [4, 6, 8, 10, 6, 4, 2, 0], imgs: ['shoe-03-grey-knit', 'detail-sole', 'campaign-street'], badge: 'bestseller', rating: 4.7, reviews: 158, drop: false,
  },
  {
    slug: 'tanto-hightop-canvas', brand: 'tanto', cat: 'sneakers', fit: 'unisex', price: 1890,
    name: { ar: 'تانتو هاي توب كانفاس', en: 'Tanto High-Top Canvas' },
    desc: { ar: 'كانفاس طبيعي، مقدمة مطاط أسود، ورباط طويل. الهاي توب اللي بيتلبس سنين.', en: 'Natural canvas, a black rubber toe cap and long laces. The high-top that lasts years.' },
    colors: [{ key: 'ecru', name: { ar: 'إكرو', en: 'Ecru' }, hex: '#E4DCC8' }, { key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#151515' }],
    stock: [2, 4, 5, 7, 5, 3, 0, 0], imgs: ['shoe-04-canvas-hightop', 'flatlay', 'detail-sole'], badge: null, rating: 4.5, reviews: 88, drop: false,
  },
  {
    slug: 'khedive-derby-tan', brand: 'khedive', cat: 'formal', fit: 'men', price: 3650,
    name: { ar: 'خديوي ديربي — بني', en: 'Khedive Derby — Tan' },
    desc: { ar: 'جلد مصقول بلون بني دافي، نعل جلدي مخيط. من الشغل للفرح من غير ما تغير.', en: 'Polished tan leather on a stitched leather sole. Work to wedding without changing shoes.' },
    colors: [{ key: 'tan', name: { ar: 'بني فاتح', en: 'Tan' }, hex: '#A9713F' }, { key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#171717' }],
    stock: [0, 2, 4, 6, 5, 3, 2, 1], imgs: ['shoe-05-derby', 'detail-sole', 'flatlay'], badge: null, rating: 4.9, reviews: 61, drop: false,
  },
  {
    slug: 'khedive-loafer-black', brand: 'khedive', cat: 'formal', fit: 'men', price: 3290,
    name: { ar: 'خديوي لوفر — أسود', en: 'Khedive Loafer — Black' },
    desc: { ar: 'لوفر جلد أسود لامع بكعب متعدد الطبقات. رسمي من غير رباط.', en: 'Glossy black leather loafer on a stacked heel. Formal, no laces.' },
    colors: [{ key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#101010' }],
    stock: [2, 3, 5, 6, 4, 2, 1, 0], imgs: ['shoe-06-loafer', 'detail-sole', 'flatlay'], badge: null, rating: 4.6, reviews: 44, drop: false,
  },
  {
    slug: 'balad-kids-sky', brand: 'balad', cat: 'kids', fit: 'kids', price: 1150, compare: 1350,
    name: { ar: 'بلد كيدز — سماوي', en: 'Balad Kids — Sky' },
    desc: { ar: 'شوز أطفال بشريط فيلكرو ونعل أبيض سميك. سهل يلبسه لوحده.', en: 'Kids sneaker with a velcro strap and a chunky white sole. Easy enough to put on alone.' },
    colors: [{ key: 'sky', name: { ar: 'سماوي', en: 'Sky' }, hex: '#5BB7E8' }, { key: 'lime', name: { ar: 'ليمون', en: 'Lime' }, hex: '#C6F04A' }],
    stock: [4, 6, 8, 9, 7, 5, 3, 2], imgs: ['shoe-07-kids', 'flatlay', 'campaign-street'], badge: 'bestseller', rating: 4.7, reviews: 133, drop: false,
  },
  {
    slug: 'sahara-trail-olive', brand: 'sahara', cat: 'running', fit: 'unisex', price: 3450,
    name: { ar: 'صحارى ترايل — زيتوني', en: 'Sahara Trail — Olive' },
    desc: { ar: 'نعل مسنن للتراب والحجر، شبك متين، ورباط حبالي. للرحلات وللجري بره الأسفلت.', en: 'Lugged outsole for dirt and rock, a tough mesh upper and rope laces. Made for trails off the asphalt.' },
    colors: [{ key: 'olive', name: { ar: 'زيتوني', en: 'Olive' }, hex: '#6B6F45' }, { key: 'rust', name: { ar: 'صدأ', en: 'Rust' }, hex: '#A6491F' }],
    stock: [0, 3, 4, 6, 5, 3, 2, 1], imgs: ['shoe-08-trail', 'detail-sole', 'campaign-street'], badge: 'new', rating: 4.5, reviews: 52, drop: true,
  },
  {
    slug: 'nile88-court-white', brand: 'nile88', cat: 'sneakers', fit: 'men', price: 2790, compare: 3150,
    name: { ar: 'نايل ٨٨ كورت — أبيض', en: 'Nile 88 Court — White' },
    desc: { ar: 'هاي توب كورت بجلد مثقب ونعل شفاف فيه لمسة ليمون. إحساس التسعينات بالنعل الصح.', en: 'Court high-top in perforated leather with a translucent sole and a lime flash. Nineties feel, modern build.' },
    colors: [{ key: 'white', name: { ar: 'أبيض', en: 'White' }, hex: '#F2F0EA' }, { key: 'lime', name: { ar: 'ليمون', en: 'Lime' }, hex: '#D8FF3E' }],
    stock: [3, 5, 6, 8, 6, 4, 2, 1], imgs: ['shoe-09-court', 'detail-sole', 'campaign-hero'], badge: 'bestseller', rating: 4.8, reviews: 187, drop: true,
  },
  {
    slug: 'mashi-platform-blush', brand: 'mashi', cat: 'sneakers', fit: 'women', price: 2650,
    name: { ar: 'ماشي بلاتفورم — بلاش', en: 'Mashi Platform — Blush' },
    desc: { ar: 'سويد وردي على نعل بلاتفورم أبيض سميك. بيرفع اللوك ٤ سنتي من غير وجع.', en: 'Blush suede on a chunky white platform. Four centimetres of lift without the ache.' },
    colors: [{ key: 'blush', name: { ar: 'وردي', en: 'Blush' }, hex: '#E6C3C0' }, { key: 'cream', name: { ar: 'كريمي', en: 'Cream' }, hex: '#EFE7D6' }],
    stock: [5, 7, 8, 6, 4, 2], imgs: ['shoe-10-platform', 'flatlay', 'detail-sole'], badge: 'new', rating: 4.6, reviews: 74, drop: true,
  },
  {
    slug: 'tanto-skate-black', brand: 'tanto', cat: 'sneakers', fit: 'unisex', price: 2150,
    name: { ar: 'تانتو سكيت — أسود', en: 'Tanto Skate — Black' },
    desc: { ar: 'سويد أسود على نعل جَم مطاطي وخياطة بيضاء. يتحمل الاحتكاك ويبان أحسن كل ما يقدم.', en: 'Black suede on a gum sole with white stitching. Takes the scrape and looks better as it wears.' },
    colors: [{ key: 'black', name: { ar: 'أسود', en: 'Black' }, hex: '#121212' }],
    stock: [4, 5, 7, 8, 5, 3, 1, 0], imgs: ['shoe-11-skate', 'detail-sole', 'campaign-street'], badge: null, rating: 4.4, reviews: 66, drop: false,
  },
  {
    slug: 'nile88-retro-navy', brand: 'nile88', cat: 'running', fit: 'men', price: 2590,
    name: { ar: 'نايل ٨٨ ريترو — كحلي', en: 'Nile 88 Retro — Navy' },
    desc: { ar: 'شكل عدّاء السبعينات: سويد كحلي وشبك فضي على نعل كريمي. راحة يوم كامل.', en: 'Seventies runner shape: navy suede and silver mesh on a cream midsole. Comfortable all day.' },
    colors: [{ key: 'navy', name: { ar: 'كحلي', en: 'Navy' }, hex: '#243B5A' }, { key: 'cream', name: { ar: 'كريمي', en: 'Cream' }, hex: '#EFE7D6' }],
    stock: [3, 4, 6, 7, 5, 2, 0, 0], imgs: ['shoe-12-retro', 'detail-sole', 'flatlay'], badge: null, rating: 4.5, reviews: 58, drop: false,
  },
  {
    slug: 'giza-tempo-white', brand: 'giza', cat: 'running', fit: 'women', price: 2890,
    name: { ar: 'جيزة تيمبو — أبيض', en: 'Giza Tempo — White' },
    desc: { ar: 'خفيف جدًا للجري السريع: شبك مهوي ونعل رفيع مرن. للتمبو والمسافات القصيرة.', en: 'Very light for fast running: a breathable mesh upper and a thin flexible sole. Tempo days and short distances.' },
    colors: [{ key: 'white', name: { ar: 'أبيض', en: 'White' }, hex: '#F4F2EC' }, { key: 'lime', name: { ar: 'ليمون', en: 'Lime' }, hex: '#D8FF3E' }],
    stock: [4, 5, 7, 8, 5, 3], imgs: ['shoe-03-grey-knit', 'campaign-hero', 'detail-sole'], badge: 'new', rating: 4.7, reviews: 41, drop: true,
  },
  {
    slug: 'balad-daily-slip', brand: 'balad', cat: 'sneakers', fit: 'women', price: 1590,
    name: { ar: 'بلد ديلي سليب', en: 'Balad Daily Slip' },
    desc: { ar: 'سنيكر بدون رباط، بطانة قطنية ونعل خفيف. للبيت والشغل والطلعة السريعة.', en: 'Lace-free sneaker with a cotton lining and a light sole. Home, work, quick errands.' },
    colors: [{ key: 'cream', name: { ar: 'كريمي', en: 'Cream' }, hex: '#EFE7D6' }, { key: 'grey', name: { ar: 'رمادي', en: 'Grey' }, hex: '#9AA0A3' }],
    stock: [3, 5, 6, 7, 4, 2], imgs: ['shoe-01-cream', 'flatlay', 'detail-sole'], badge: null, rating: 4.3, reviews: 39, drop: false,
  },
];
