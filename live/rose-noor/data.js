/* Rose Noor Ladies Salon - concept demo data.
   The website and the admin panel share this data. Changes made in the admin
   are saved in this browser (localStorage) so the website updates instantly. */
(function () {
  const IMG = (id, w = 1200, h) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=78`;

  const P = {
    hero: '1695527081827-fdbc4e77be9b',
    interior: '1676536162793-faa565d976d4',
    reception: '1634449862841-8c6e970117e5',
    reception2: '1556741533-6e6a62bd8b49',
    stylist: '1695527081848-1e46c06e6458',
    cut: '1562322140-8baeececf3df',
    curls: '1629397685944-7073f5589754',
    blonde: '1554519934-e32b1629d9ee',
    wash: '1634449571010-02389ed0f9b0',
    mani: '1632345031435-8727f6897d53',
    mani2: '1690749138086-7422f71dc159',
    nails: '1769687209448-025548dfca8b',
    makeup: '1773688189414-7637b9b138e1',
    bride: '1774814305111-8298b8cde459',
    palette: '1512496015851-a90fb38ba796',
    henna: '1732118400647-a81e3b37be87',
    henna2: '1716672042560-c59ebb0805e6',
    henna3: '1755234993813-054bc8c8a698',
    facial: '1616394584738-fc6e612e71b9',
    facial2: '1731514771613-991a02407132',
    facial3: '1761718210089-ba3bb5ccb54f',
    bal2: '1497433550656-7fb185be365e',
    bal3: '1522337360788-8b13dee7a37e',
    brow: '1733145820348-042a1ae7682a',
    brow2: '1785860855601-58107d722164',
    brow3: '1519415387722-a1c3bbef716c',
    pedi: '1519415510236-718bdfcd89c8',
  };

  const CATS = [
    { id: 'hair', en: 'Hair', ar: 'الشعر', img: P.cut, ben: 'Cuts, colour, balayage & keratin', bar: 'قص وصبغة وبالياج وكيراتين' },
    { id: 'nails', en: 'Nails', ar: 'الأظافر', img: P.mani, ben: 'Gel, extensions & spa pedicures', bar: 'جل وتركيب وباديكير سبا' },
    { id: 'makeup', en: 'Makeup', ar: 'المكياج', img: P.makeup, ben: 'Soft glam, party & bridal', bar: 'ناعم وسهرة وعرائس' },
    { id: 'brows', en: 'Brows & Lashes', ar: 'الحواجب والرموش', img: P.brow, ben: 'Threading, lamination & tinting', bar: 'خيط ولامينيشن وصبغة' },
    { id: 'henna', en: 'Henna', ar: 'الحناء', img: P.henna, ben: 'Khaleeji, Indian & bridal designs', bar: 'نقوش خليجية وهندية وللعرائس' },
    { id: 'spa', en: 'Face & Spa', ar: 'الوجه والسبا', img: P.facial, ben: 'Facials, Moroccan bath & waxing', bar: 'تنظيف بشرة وحمام مغربي وواكس' },
  ];

  const S = (id, cat, en, ar, den, dar, min, price, pop) => ({ id, cat, en, ar, den, dar, min, price, pop: !!pop, active: true });
  const SERVICES = [
    S('cut', 'hair', 'Haircut & blow-dry', 'قص وسشوار', 'Wash, cut and a bouncy finish', 'غسيل وقص وتصفيف', 60, 95, 1),
    S('blow', 'hair', 'Blow-dry', 'سشوار', 'Straight, waves or curls', 'ناعم أو مموج أو كيرلي', 40, 60),
    S('color', 'hair', 'Full hair colour', 'صبغة كاملة', 'Ammonia-free colour, any length', 'صبغة بدون أمونيا لجميع الأطوال', 120, 280),
    S('bal', 'hair', 'Balayage', 'بالياج', 'Hand-painted highlights with toner', 'هايلايت بالرسم اليدوي مع تونر', 180, 550, 1),
    S('ker', 'hair', 'Keratin treatment', 'علاج الكيراتين', 'Smooth, frizz-free hair for months', 'شعر ناعم بدون هيشان لأشهر', 150, 450),
    S('gm', 'nails', 'Gel manicure', 'مانيكير جل', 'Shape, cuticle care and gel colour', 'تشكيل وعناية وجل ملون', 45, 120, 1),
    S('sp', 'nails', 'Spa pedicure', 'باديكير سبا', 'Soak, scrub, massage and polish', 'نقع وتقشير ومساج وطلاء', 50, 110),
    S('ext', 'nails', 'Gel extensions', 'تركيب أظافر جل', 'Full set with your choice of art', 'طقم كامل مع رسم من اختيارك', 90, 220),
    S('art', 'nails', 'Nail art (per hand)', 'رسم أظافر (لكل يد)', 'From fine lines to 3D details', 'من خطوط ناعمة إلى تفاصيل ثلاثية الأبعاد', 20, 40),
    S('party', 'makeup', 'Party makeup', 'مكياج سهرة', 'Soft glam or full glam, lashes included', 'ناعم أو كامل مع الرموش', 60, 250, 1),
    S('bridal', 'makeup', 'Bridal makeup', 'مكياج عروس', 'Long-wear makeup, lashes and touch-up kit', 'مكياج ثابت مع رموش وعدة لمسات', 120, 900),
    S('lash', 'makeup', 'Lash application', 'تركيب رموش', 'Strip lashes for the day', 'رموش شريطية لليوم', 15, 50),
    S('thr', 'brows', 'Eyebrow threading', 'حواجب بالخيط', 'A clean, defined shape in 10 minutes', 'تشكيل نظيف في ١٠ دقائق', 10, 25, 1),
    S('face', 'brows', 'Full face threading', 'خيط الوجه كامل', 'Brows, upper lip, chin and sides', 'الحواجب والشارب والذقن والجوانب', 25, 60),
    S('lam', 'brows', 'Brow lamination & tint', 'لامينيشن وصبغة الحواجب', 'Fuller, brushed-up brows for 6 weeks', 'حواجب كثيفة ومرفوعة لـ٦ أسابيع', 45, 180),
    S('hh', 'henna', 'Henna, both hands', 'حناء لليدين', 'Front and back, elegant design', 'الأمام والخلف بتصميم أنيق', 30, 70, 1),
    S('hb', 'henna', 'Bridal henna', 'حناء العروس', 'Hands and feet, detailed Khaleeji', 'اليدين والقدمين بنقش خليجي مفصّل', 150, 450),
    S('hyd', 'spa', 'Hydrating facial', 'تنظيف بشرة مرطب', 'Deep cleanse, extraction and glow mask', 'تنظيف عميق وماسك نضارة', 60, 180, 1),
    S('mor', 'spa', 'Moroccan bath', 'حمام مغربي', 'Black soap, kessa scrub and steam', 'صابون أسود وتقشير بالكيس وبخار', 75, 200),
    S('wax', 'spa', 'Full arms waxing', 'واكس اليدين كامل', 'Gentle honey wax', 'واكس عسل لطيف', 30, 70),
  ];

  const OFFERS = [
    { id: 'o1', tag: 'Bridal', tagAr: 'عرائس', en: "The Bride's Day", ar: 'يوم العروس', den: 'Bridal makeup, hairstyle, henna for hands & feet, and a trial session the week before.', dar: 'مكياج عروس وتسريحة وحناء لليدين والقدمين، مع جلسة تجربة قبل أسبوع.', price: 1450, was: 1800, img: P.bride, active: true },
    { id: 'o2', tag: 'Weekdays', tagAr: 'أيام الأسبوع', en: 'Mani + Pedi Hour', ar: 'ساعة المانيكير والباديكير', den: 'Gel manicure and spa pedicure, Sunday to Wednesday before 3 PM.', dar: 'مانيكير جل وباديكير سبا، من الأحد إلى الأربعاء قبل ٣ عصراً.', price: 150, was: 210, img: P.mani2, active: true },
    { id: 'o3', tag: 'Eid ready', tagAr: 'جاهزة للعيد', en: 'Henna & Blow-dry', ar: 'حناء وسشوار', den: 'Party henna on both hands plus a bouncy blow-dry.', dar: 'حناء سهرة لليدين مع سشوار مموج.', price: 130, was: 170, img: P.henna2, active: true },
  ];

  const GALLERY = [
    { img: P.bal2, en: 'Honey balayage', ar: 'بالياج عسلي' },
    { img: P.makeup, en: 'Soft bridal glam', ar: 'مكياج عروس ناعم' },
    { img: P.henna3, en: 'Khaleeji henna', ar: 'حناء خليجية' },
    { img: P.nails, en: 'Nude gel set', ar: 'أظافر جل نود' },
    { img: P.curls, en: 'Bouncy curls', ar: 'تموجات' },
    { img: P.facial2, en: 'Glow facial', ar: 'تنظيف بشرة' },
    { img: P.brow2, en: 'Brow shaping', ar: 'تشكيل الحواجب' },
    { img: P.interior, en: 'Our lounge', ar: 'صالتنا' },
  ];

  const REVIEWS = [
    { name: 'Mariam A.', area: 'Al Rashidiya', en: 'The balayage is exactly what I showed them. Booking on WhatsApp took two minutes!', ar: 'البالياج طلع بالضبط مثل الصورة. والحجز على واتساب أخذ دقيقتين!', when: '2 weeks ago', whenAr: 'قبل أسبوعين' },
    { name: 'Hessa K.', area: 'Al Jurf', en: 'My bridal makeup lasted the whole night. The trial session made me so relaxed.', ar: 'مكياج العرس ثبت طول الليل، وجلسة التجربة ريّحتني كثير.', when: '1 month ago', whenAr: 'قبل شهر' },
    { name: 'Priya S.', area: 'Al Nuaimiya', en: 'Clean, calm and always on time. My Thursday nail ritual now.', ar: 'نظيف وهادئ ودايماً في الموعد. صار موعد أظافري كل خميس.', when: '3 weeks ago', whenAr: 'قبل ٣ أسابيع' },
  ];

  const HOURS = [ // 0 = Sunday
    { open: '10:00', close: '22:00', closed: false },
    { open: '10:00', close: '22:00', closed: false },
    { open: '10:00', close: '22:00', closed: false },
    { open: '10:00', close: '22:00', closed: false },
    { open: '10:00', close: '22:00', closed: false },
    { open: '14:00', close: '23:00', closed: false },
    { open: '10:00', close: '22:00', closed: false },
  ];

  const SETTINGS = {
    name: 'Rose Noor', nameAr: 'روز نور',
    whatsapp: '971500000000', phone: '+971 50 000 0000', instagram: '@rosenoor.salon',
    address: 'Shop 4, Al Nuaimiya Towers', addressAr: 'محل ٤، أبراج النعيمية',
    area: 'Al Nuaimiya 1, Ajman', areaAr: 'النعيمية ١، عجمان',
    rating: 4.9, reviewsCount: 312,
  };

  function iso(d) { return d.toISOString().slice(0, 10); }
  function sampleBookings() {
    const t = new Date(); const day = n => { const d = new Date(t); d.setDate(t.getDate() + n); return iso(d); };
    const B = (id, name, phone, services, date, time, status, source) => ({ id, name, phone, services, date, time, status, source, created: Date.now() - Math.floor(Math.random() * 4e8) });
    return [
      B('b101', 'Aisha Al Marri', '+971 55 214 3381', ['bal'], day(0), '11:00', 'done', 'website'),
      B('b102', 'Noura Saeed', '+971 50 773 9025', ['gm', 'sp'], day(0), '13:00', 'confirmed', 'website'),
      B('b103', 'Fatima Rahman', '+971 52 118 4470', ['party', 'lash'], day(0), '16:00', 'confirmed', 'phone'),
      B('b104', 'Sara Khalid', '+971 56 902 1173', ['thr', 'hyd'], day(0), '18:00', 'confirmed', 'website'),
      B('b105', 'Reem Hassan', '+971 54 630 2288', ['cut'], day(0), '19:00', 'new', 'website'),
      B('b106', 'Latifa Obaid', '+971 50 455 6019', ['bridal', 'hb'], day(1), '15:00', 'confirmed', 'website'),
      B('b107', 'Meera Nair', '+971 52 381 7742', ['ext', 'art'], day(1), '17:00', 'new', 'website'),
      B('b108', 'Hind Al Shamsi', '+971 55 667 0134', ['ker'], day(2), '12:00', 'confirmed', 'walk-in'),
      B('b109', 'Asma Ali', '+971 56 210 4489', ['mor', 'wax'], day(2), '14:00', 'new', 'website'),
      B('b110', 'Amna Yousef', '+971 50 932 5521', ['color', 'blow'], day(-1), '12:00', 'done', 'website'),
      B('b111', 'Dana Ibrahim', '+971 54 118 9036', ['gm'], day(-1), '17:00', 'done', 'walk-in'),
      B('b112', 'Huda Salem', '+971 52 744 1208', ['hh', 'blow'], day(-2), '19:00', 'done', 'website'),
      B('b113', 'Shamma R.', '+971 55 390 6671', ['lam'], day(-2), '11:00', 'cancelled', 'website'),
      B('b114', 'Ritu Sharma', '+971 50 287 3390', ['hyd', 'thr'], day(-3), '16:00', 'done', 'phone'),
      B('b115', 'Maha Al Ali', '+971 56 804 2217', ['bal', 'blow'], day(-4), '13:00', 'done', 'website'),
      B('b116', 'Khadija Omar', '+971 54 551 9902', ['party'], day(-5), '18:00', 'done', 'website'),
    ];
  }

  const KEY = 'rose-noor-demo-v2';
  function defaults() {
    return { settings: { ...SETTINGS }, cats: CATS, services: SERVICES.map(s => ({ ...s })), offers: OFFERS.map(o => ({ ...o })), gallery: GALLERY.map(g => ({ ...g })), reviews: REVIEWS, hours: HOURS.map(h => ({ ...h })), bookings: sampleBookings() };
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); if (d && d.services) return Object.assign(defaults(), d, { cats: CATS, reviews: REVIEWS }); } } catch (e) {}
    return defaults();
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} return defaults(); }
  function total(d, ids) { return ids.reduce((a, id) => a + ((d.services.find(s => s.id === id) || {}).price || 0), 0); }

  window.RN = { IMG, P, load, save, reset, total, iso, KEY };
})();
