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

  themeAudio: {
    src: 'assets/theme.mp3',
    title: 'شغّل تتر كورة في الأوت',
    playingTitle: 'جاري تشغيل تتر البرنامج',
    defaultDurationSeconds: 121
  },

  upcomingTrailer: {
    enabled: true,
    badge: 'قريباً في كورة في الأوت',
    title: 'ميدو ولا محمد زيدان؟! الأرقام صادمة!',
    description:
      'نفس عدد الدقايق تقريباً في الدوريات الخمسة الكبرى، بس واحد فيهم اكتسح التاني بفارق مرعب! قوة 190 سنتي ورأسيات في ريال مدريد ضد سرعة ومهارة كلوب قال إنها أعلى من صلاح.',
    releaseDate: '2026-12-10T18:00:00+02:00',
    durationMinutes: 15,
    youtubeUrl: '',
    mp4Path: 'assets/ep5_trailer.mp4',
    posterImage: 'assets/ep5_cover.jpg',
    autoHideAfterRelease: true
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
    id: 'ep4-motamed-gamal',
    title: 'تكتيك معتمد جمال: عبقري.. ولا طوارئ؟! | 3 خدع على السبورة',
    badgeBeforeRelease: 'الحلقة الجديدة',
    badgeAfterRelease: 'متاحة الآن',
    // توقيت القاهرة (+02:00): الإثنين 7 ديسمبر 2026 الساعة 6:00 مساءً
    releaseIso: '2026-12-07T18:00:00+02:00',
    cover: 'assets/ep4_cover.jpg',
    links: {
      youtube: 'https://www.youtube.com/shorts/H37i14Wzdxw',
      tiktok: 'https://www.tiktok.com/@korafielout/video/7716586624984927540',
      instagram: 'https://www.instagram.com/p/Dgp13IFBprf/',
      facebook: 'https://www.facebook.com/share/v/1A56by6UEQ/',
      x: 'https://x.com/korafielout/status/2129974550851125337'
    },
    ctaBeforeRelease: 'اختر المنصة وتابع العرض',
    ctaAfterRelease: 'شاهد الحلقة الآن',
    summary:
      'تحليل تكتيكي بالسبورة لانتصاري الزمالك على الإفريقي التونسي ومولودية الجزائر رغم 11 غياباً وعجز 1.2 مليار جنيه، وكشف السقف التكتيكي للمنظومة.',
    sources: [
      'FotMob & 365Scores: إحصائيات مباراتي الزمالك أمام الإفريقي التونسي ومولودية الجزائر بدوري أبطال أفريقيا 2026-2027 (الاستحواذ، دقة التمرير، العرضيات، والتشتيتات)',
      'Sofascore: بيانات الأهداف المتوقعة (xG) وتقييمات اللاعبين',
      'الاتحاد الأفريقي لكرة القدم (CAF) & FilGoal: التشكيلات الرسمية، التبديلات، والرقم القياسي التاريخي لعبد الله السعيد (157 مباراة أفريقية)',
      'Kora Plus & winwin: التحليل التكتيكي لتوظيف عبد الله السعيد، أحمد فتوح، محمود بنتايج، وشيكو بانزا',
      'القوائم المالية المعتمدة لنادي الزمالك وتقارير اليوم السابع ومصراوي: بيانات العجز المالي (1.196 مليار جنيه)، المستحقات المتأخرة، وقائمة الغيابات'
    ],
    debate: {
      sectionKicker: 'محكمة الأوت',
      sectionTitle: 'صمّم كارت رأيك للستوري',
      question: 'تكتيك معتمد جمال مع الزمالك.. عبقري ولا خطة طوارئ؟',
      defaultName: 'مشاهد من كورة في الأوت',
      handleWatermark: '@korafielout',
      siteUrl: 'korafielout.github.io',
      downloadFilename: 'korafielout-opinion.png',
      choices: [
        {
          id: '1',
          accent: 'gold',
          label: '1 | عبقري تكتيكي لازم يكمّل'
        },
        {
          id: '2',
          accent: 'crimson',
          label: '2 | خطة طوارئ مؤقتة وسقفها محدود'
        }
      ]
    }
  },

  episodes: [
    {
      id: 'ep4-motamed-gamal',
      title: 'تكتيك معتمد جمال: عبقري.. ولا طوارئ؟!',
      cover: 'assets/ep4_cover.jpg',
      badge: 'الحلقة الجديدة',
      links: {
        youtube: 'https://www.youtube.com/shorts/H37i14Wzdxw',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7716586624984927540',
        instagram: 'https://www.instagram.com/p/Dgp13IFBprf/',
        facebook: 'https://www.facebook.com/share/v/1A56by6UEQ/',
        x: 'https://x.com/korafielout/status/2129974550851125337'
      },
      sources: [
        'FotMob & 365Scores: إحصائيات مباراتي الزمالك أمام الإفريقي التونسي ومولودية الجزائر بدوري أبطال أفريقيا 2026-2027 (الاستحواذ، دقة التمرير، العرضيات، والتشتيتات)',
        'Sofascore: بيانات الأهداف المتوقعة (xG) وتقييمات اللاعبين',
        'الاتحاد الأفريقي لكرة القدم (CAF) & FilGoal: التشكيلات الرسمية، التبديلات، والرقم القياسي التاريخي لعبد الله السعيد (157 مباراة أفريقية)',
        'Kora Plus & winwin: التحليل التكتيكي لتوظيف عبد الله السعيد، أحمد فتوح، محمود بنتايج، وشيكو بانزا',
        'القوائم المالية المعتمدة لنادي الزمالك وتقارير اليوم السابع ومصراوي: بيانات العجز المالي (1.196 مليار جنيه)، المستحقات المتأخرة، وقائمة الغيابات'
      ]
    },
    {
      id: 'ep3-khatib',
      title: 'الخطيب مع المنتخب: أسطورة الأهلي.. بس؟!',
      cover: 'assets/ep3_cover.jpg',
      badge: 'تحليل بالأرقام',
      links: {
        youtube: 'https://youtube.com/shorts/CRR6HQXbsDA',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7715835157839826183',
        instagram: 'https://www.instagram.com/reel/DgkrdTWvoA2/?avpt=MzRlODBiNWFlZA==',
        facebook: 'https://www.facebook.com/share/r/191qmRg6gh/',
        x: 'https://x.com/korafielout/status/2129251971752415261'
      },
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
      links: {
        youtube: 'https://www.youtube.com/shorts/Q1daosvvO9k',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7715480841517878535',
        instagram: 'https://www.instagram.com/p/DgiF_8vhd6K/',
        facebook: '',
        x: ''
      },
      sources: ['سيتم إضافة المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-ahly-zamalek',
      title: 'حقيقتين في مقتل! | الأهلي ولا الزمالك آخر 3 مواسم',
      cover: 'assets/ep_ahly_zamalek.jpg',
      badge: 'تحليل بالأرقام',
      links: {
        youtube: 'https://www.youtube.com/shorts/dl5vBC61d0s',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7715072660522290433',
        instagram: '',
        facebook: '',
        x: ''
      },
      sources: ['سيتم إضافة المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-bassem-belal',
      title: 'تاريخك كله 60 جون؟! باسم مرسي vs أحمد بلال',
      cover: 'assets/ep_bassem_belal.jpg',
      badge: 'الأكثر مشاهدة',
      links: {
        youtube: 'https://www.youtube.com/shorts/qR2dcNYguOk',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7714718343487327509',
        instagram: 'https://www.instagram.com/p/DgdErzJs3w4/',
        facebook: '',
        x: ''
      },
      sources: ['سيتم إضافة المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-billion-squad',
      title: 'فرقة المليار؟!',
      cover: 'assets/ep_billion_squad.jpg',
      badge: 'ملف خاص',
      links: {
        youtube: 'https://www.youtube.com/shorts/CINeQ1dPtXI',
        tiktok: '',
        instagram: 'https://www.instagram.com/p/DgaZzdqADxD/',
        facebook: '',
        x: ''
      },
      sources: ['سيتم إضافة المصادر التفصيلية قريباً']
    },
    {
      id: 'ep-united',
      title: 'اليونايتد في التشامبيونشيب؟!',
      cover: 'assets/ep_united.jpg',
      badge: 'أرشيف الأرقام',
      links: {
        youtube: 'https://www.youtube.com/shorts/wWfNYyDDqe4',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7714013183282875668',
        instagram: 'https://www.instagram.com/reel/DgX4YvngtHh/',
        facebook: '',
        x: ''
      },
      sources: ['سيتم إضافة المصادر التفصيلية قريباً']
    }
  ],

  /**
   * لوحة شرف الكشّافين: أضف مقترح كل حلقة جديدة هنا خلال ثوانٍ
   */
  hallOfFame: [
    {
      name: 'Abo Essam',
      handle: '@aboessam000',
      profileUrl: 'https://www.tiktok.com/@aboessam000',
      platform: 'tiktok',
      platformLabel: 'تيك توك',
      episodeCount: 1,
      rank: 'كشّاف حلقة',
      episodeId: 'ep3-khatib',
      episodeTitle: 'أسطورة الأهلي.. بس؟! | محمود الخطيب',
      quote: 'ممكن إحصائية للخطيب مع المنتخب علشان نسكت الشكاكين'
    }
  ]
};
