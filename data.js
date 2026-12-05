/**
 * ملف البيانات المركزي لبرنامج "كورة في الأوت"
 * ------------------------------------------------------------------
 * لإضافة حلقة جديدة أو تعديل رابط:
 * 1. حدّث بيانات `featuredEpisode` عند نشر حلقة رئيسية جديدة.
 * 2. أضف أو حدّث عناصر مصفوفة `episodes` (يظهر الغلاف بنسبة 9:16).
 * 3. استبدل روابط القنوات بالروابط المباشرة للحلقات فور نشرها.
 */

window.SHOW_DATA = {
  brand: {
    name: 'كورة في الأوت',
    tagline: 'برنامج تحليل كورة ساخر بالأرقام والكوميكس',
    subTagline: 'صفقات، كواليس، وحقائق خارج الخطوط',
    badge: 'برنامج مستقل بالأرقام والكوميكس',
    email: 'korafielout@gmail.com',
    creatorName: 'كريم العشري',
    creatorInstagram: 'https://www.instagram.com/karimalashry/',
    logo: 'assets/logo.png',
    banner: 'assets/banner.jpg',
    // اتركه فارغاً لاستخدام نافذة الاقتراح المدمجة في الموقع، أو ضع رابط Google Form / Tally خارجي
    suggestFormUrl: '',
    copyrightYear: '2026'
  },

  platforms: [
    {
      id: 'youtube',
      label: 'يوتيوب',
      sublabel: 'شاهد جميع الحلقات بجودة كاملة',
      url: 'https://www.youtube.com/@KoraFiElOut'
    },
    {
      id: 'tiktok',
      label: 'تيك توك',
      sublabel: 'أقوى التفاعل والنقاشات السريعة',
      url: 'https://www.tiktok.com/@korafielout'
    },
    {
      id: 'instagram',
      label: 'إنستجرام',
      sublabel: 'ريلز، كواليس، واستطلاعات يومية',
      url: 'https://www.instagram.com/korafielout/'
    },
    {
      id: 'facebook',
      label: 'فيسبوك',
      sublabel: 'مجتمع البرنامج والمناقشات',
      url: 'https://www.facebook.com/KoraFiElOut'
    },
    {
      id: 'x',
      label: 'منصة X',
      sublabel: 'أرقام سريعة وثريدات كروية',
      url: 'https://x.com/korafielout'
    }
  ],

  featuredEpisode: {
    id: 'ep3-khatib',
    title: 'أسطورة الأهلي.. بس؟! | أرقام الخطيب الحقيقية مع المنتخب',
    badgeBeforeRelease: 'الحلقة الجديدة',
    badgeAfterRelease: 'متاحة الآن',
    // توقيت القاهرة (+02:00): السبت 5 ديسمبر 2026 الساعة 6:00 مساءً
    releaseIso: '2026-12-05T18:00:00+02:00',
    cover: 'assets/ep3_cover.jpg',
    // TODO: استبدل الرابط برابط فيديو الخطيب المباشر فور النشر
    watchUrl: 'https://www.youtube.com/@KoraFiElOut',
    ctaBeforeRelease: 'توجّه لقناة يوتيوب وتابع العرض',
    ctaAfterRelease: 'شاهد الحلقة الآن',
    summary:
      'الخطيب سجل 24 هدف مع منتخب مصر؟ فصلنا مباريات الأولمبياد عن الفئة الأولى للفيفا، ورجعنا لأرشيف هدف تونس 1977 المنسي.',
    sources: [
      'أرشيف الإحصائيات الدولية RSSSF (سجل مباريات وأهداف محمود الخطيب الدولية)',
      'قاعدة بيانات الكرة المصرية (د. طارق سعيد)',
      'سجلات الاتحاد المصري لكرة القدم ومعايير الفيفا لمباريات الفئة الأولى (Category A) بعد 1952',
      'لقطة أرشيفية: هدف محمود الخطيب في مرمى تونس (تصفيات مونديال 1978 - 25 نوفمبر 1977)'
    ]
  },

  episodes: [
    {
      id: 'ep3-khatib',
      title: 'الخطيب مع المنتخب: أسطورة الأهلي.. بس؟!',
      cover: 'assets/ep3_cover.jpg',
      badge: 'الحلقة الجديدة',
      // TODO: استبدل الرابط برابط فيديو الخطيب المباشر فور النشر
      watchUrl: 'https://www.youtube.com/@KoraFiElOut',
      sources: [
        'أرشيف الإحصائيات الدولية RSSSF (سجل مباريات وأهداف محمود الخطيب الدولية)',
        'قاعدة بيانات الكرة المصرية (د. طارق سعيد)',
        'سجلات الاتحاد المصري لكرة القدم ومعايير الفيفا لمباريات الفئة الأولى (Category A) بعد 1952',
        'لقطة أرشيفية: هدف محمود الخطيب في مرمى تونس (تصفيات مونديال 1978 - 25 نوفمبر 1977)'
      ]
    },
    {
      id: 'ep-marmoush-trez',
      title: 'مرموش vs تريزيجيه: الفلوس ما كسبتش؟!',
      cover: 'assets/ep_marmoush_trez.jpg',
      badge: 'تحليل بالأرقام',
      // TODO: استبدل الرابط برابط حلقة مرموش وتريزيجيه المباشر فور توفره
      watchUrl: 'https://www.youtube.com/@KoraFiElOut',
      sources: ['سيتم إضافة روابط المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-bassem-belal',
      title: 'تاريخك كله 60 جون؟! باسم مرسي vs أحمد بلال',
      cover: 'assets/ep_bassem_belal.jpg',
      badge: 'الأكثر مشاهدة',
      // TODO: استبدل الرابط برابط فيديو باسم مرسي وأحمد بلال المباشر فور توفره
      watchUrl: 'https://www.tiktok.com/@korafielout',
      sources: ['سيتم إضافة روابط المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-billion-squad',
      title: 'فرقة المليار؟!',
      cover: 'assets/ep_billion_squad.jpg',
      badge: 'ملف خاص',
      // TODO: استبدل الرابط برابط حلقة فرقة المليار المباشر فور توفره
      watchUrl: 'https://www.youtube.com/@KoraFiElOut',
      sources: ['سيتم إضافة روابط المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-united',
      title: 'اليونايتد في التشامبيونشيب؟!',
      cover: 'assets/ep_united.jpg',
      badge: 'أرشيف الأرقام',
      // TODO: استبدل الرابط برابط حلقة اليونايتد المباشر فور توفره
      watchUrl: 'https://www.youtube.com/@KoraFiElOut',
      sources: ['سيتم إضافة روابط المصادر التفصيلية قريباً']
    }
  ]
};
