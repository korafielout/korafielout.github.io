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
    scheduleLabel: 'السبت والثلاثاء | 6:00 مساءً بتوقيت القاهرة',
    copyrightYear: '2026'
  },

  themeAudio: {
    src: 'assets/theme.mp3',
    title: 'شغّل تتر كورة في الأوت',
    playingTitle: 'جاري تشغيل تتر البرنامج',
    defaultDurationSeconds: 121
  },

  upcomingTrailer: {
    enabled: false,
    badge: 'الحلقة القادمة | السبت 6:00 مساءً',
    title: 'الأهلي طرد الحسين عموتة بنسبة فوز 79%! اتظلم ولا خدعة؟!',
    description:
      'كسب 11 ماتش من 14 واتطرد الفجر بعد 4 ساعات بس من تصريح الـ CV! لكن لما فككنا أرقامه تحت السطح اكتشفنا سر بدأ في رسالة ماجستير سنة 1994. الحلقة باقتراح صديق البرنامج: أحمد حسام.',
    releaseDate: '2026-12-12T18:00:00+02:00',
    durationMinutes: 15,
    youtubeUrl: '',
    mp4Path: '',
    posterImage: 'assets/ep6_teaser_poster.jpg',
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
    id: 'ep11-amr-zaki',
    title: 'عمرو زكي: أسطورة الـ 63 يوم ولغز الـ 250 مليون',
    badgeBeforeRelease: 'كشف حساب بالأرقام',
    badgeAfterRelease: 'متاحة الآن',
    // توقيت القاهرة (+02:00): الثلاثاء 22 ديسمبر 2026
    releaseIso: '2026-12-22T18:00:00+02:00',
    cover: 'assets/ep11-amr-zaki.webp',
    links: {
      youtube: 'https://youtube.com/shorts/ABQRjbaP0R0',
      tiktok: 'https://www.tiktok.com/@korafielout/video/7722153967190379796',
      instagram: 'https://www.instagram.com/p/DhQZ-40B-XV/',
      facebook: 'https://www.facebook.com/share/v/153uNvaGejP/',
      x: 'https://x.com/korafielout/status/2135405709806473634'
    },
    views: { youtube: 27627, tiktok: 4581, instagram: 15302, facebook: 12227, x: 0 },
    stats: { likes: 717, comments: 25, shares: 20, saves: 18 },
    ctaBeforeRelease: 'اختر المنصة وتابع العرض',
    ctaAfterRelease: 'شاهد الحلقة الآن',
    summary:
      'رجع قبل ماتش ليفربول بـ 24 ساعة وقال لستيف بروس "زكي محتاج إجازة"، وتاني يوم هزّ أنفيلد بثنائية! لكن بالأرقام: أهدافه من اللعب المفتوح في إنجلترا خلصت في 63 يوم، وقصة الـ 250 مليون إسترليني طلعت غلطة ترجمة ضربت الرقم في 9.',
    sources: [
      'FBref (إحصاءات عمرو زكي الرسمية): https://fbref.com/en/players/fb1fca2e/Amr-Zaki',
      'LFChistory (أرشيف ليفربول 3-2 ويجان، 18 أكتوبر 2008): https://www.lfchistory.net/games/5126',
      'RSSSF (السجل الدولي لعمرو زكي مع منتخب مصر): https://www.rsssf.org/miscellaneous/amrzaki-intlg.html',
      'بودكاست The Good, The Bad & The Football (شهادة ستيف بروس): https://www.youtube.com/watch?v=oZw44izU92I',
      'The Guardian (تصريح ستيف بروس، 3 أبريل 2009): https://www.theguardian.com/football/2009/apr/03/steve-bruce-amr-zaki-wigan-athletic',
      'Planet Football (تفكيك رقم الـ 250 مليون جنيه): https://www.planetfootball.com/nostalgia/amr-zaki-from-better-than-messi-to-worse-than-mido'
    ],
    debate: {
      sectionKicker: 'محكمة الأوت',
      sectionTitle: 'صمّم كارت رأيك للستوري',
      question: 'محكمة الأوت: مين اللي ضيّع مسيرة عمرو زكي؟',
      defaultName: 'مشاهد من كورة في الأوت',
      handleWatermark: '@korafielout',
      siteUrl: 'korafielout.pages.dev',
      downloadFilename: 'korafielout-opinion.png',
      choices: [
        {
          id: '1',
          accent: 'gold',
          label: 'عقليته وعدم احترافيته'
        },
        {
          id: '2',
          accent: 'crimson',
          label: 'إدارة الزمالك وإصابة ركبته'
        }
      ]
    }
  },
  featuredEpisodes: [
    {
      id: 'ep11-amr-zaki',
      title: 'عمرو زكي: أسطورة الـ 63 يوم ولغز الـ 250 مليون',
      badgeBeforeRelease: 'كشف حساب بالأرقام',
      badgeAfterRelease: 'متاحة الآن',
      releaseIso: '2026-12-22T18:00:00+02:00',
      cover: 'assets/ep11-amr-zaki.webp',
      links: {
        youtube: 'https://youtube.com/shorts/ABQRjbaP0R0',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7722153967190379796',
        instagram: 'https://www.instagram.com/p/DhQZ-40B-XV/',
        facebook: 'https://www.facebook.com/share/v/153uNvaGejP/',
        x: 'https://x.com/korafielout/status/2135405709806473634'
      },
      views: { youtube: 27627, tiktok: 4581, instagram: 15302, facebook: 12227, x: 0 },
      stats: { likes: 717, comments: 25, shares: 20, saves: 18 },
      ctaBeforeRelease: 'اختر المنصة وتابع العرض',
      ctaAfterRelease: 'شاهد الحلقة الآن',
      summary:
        'رجع قبل ماتش ليفربول بـ 24 ساعة وقال لستيف بروس "زكي محتاج إجازة"، وتاني يوم هزّ أنفيلد بثنائية! لكن بالأرقام: أهدافه من اللعب المفتوح في إنجلترا خلصت في 63 يوم، وقصة الـ 250 مليون إسترليني طلعت غلطة ترجمة ضربت الرقم في 9.',
      sources: [
        'FBref (إحصاءات عمرو زكي الرسمية): https://fbref.com/en/players/fb1fca2e/Amr-Zaki',
        'LFChistory (أرشيف ليفربول 3-2 ويجان، 18 أكتوبر 2008): https://www.lfchistory.net/games/5126',
        'RSSSF (السجل الدولي لعمرو زكي مع منتخب مصر): https://www.rsssf.org/miscellaneous/amrzaki-intlg.html',
        'بودكاست The Good, The Bad & The Football (شهادة ستيف بروس): https://www.youtube.com/watch?v=oZw44izU92I',
        'The Guardian (تصريح ستيف بروس، 3 أبريل 2009): https://www.theguardian.com/football/2009/apr/03/steve-bruce-amr-zaki-wigan-athletic',
        'Planet Football (تفكيك رقم الـ 250 مليون جنيه): https://www.planetfootball.com/nostalgia/amr-zaki-from-better-than-messi-to-worse-than-mido'
      ]
    }
  ],
  nextEpisodeVote: {
    enabled: true,
    pollId: 'next-ep-sat-2026-12-19',
    sectionKicker: 'اختيار الجمهور',
    sectionTitle: 'صوّت للحلقة الجاية',
    scheduleBadge: 'مواعيد الحلقات: السبت والثلاثاء 6:00 مساءً',
    subtitle: 'اختار الموضوع اللي عايزنا نفككه بالأرقام في الحلقة الجاية:',
    options: [
      { id: 'salah-trabzon', label: 'تأثير محمد صلاح مع طرابزون' },
      { id: 'sami-qomsan-ahly', label: 'سامي قمصان وتدريب النادي الأهلي' },
      { id: 'pyramids-historic', label: 'بيراميدز والموسم التاريخي' }
    ]
  },
  episodes: [
    {
      id: 'ep13-mentality-egypt',
      slug: 'ep13-mentality-egypt',
      title: 'مش أهم واحد! - ليه لعيب الكورة في مصر فوق القانون؟',
      cover: 'assets/ep13_cover.webp',
      duration: '02:50',
      badge: 'أحدث حلقة قصيرة',
      pinnedInXI: true,
      summary:
        'الشحات اتعاقب بـ 20 ألف جنيه، يعني أجر 13 ساعة ونص شغل. ولاعب في الدرجة التالتة خد 8 ماتشات فورا من غير تظلمات. وفي أوروبا نفس الغلطة بتكلفك أسبوعين مرتب إجباري، يعني أكتر من 110 ضعف غرامة الدوري المصري.',
      links: {
        youtube: 'https://youtube.com/shorts/533KDWdWdW0',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7724014853861510420',
        instagram: 'https://www.instagram.com/reel/DhdTr9etP8m/?lqvp=MzRlODBiNWFlZA==',
        facebook: 'https://www.facebook.com/reel/1332113825758340',
        x: 'https://x.com/korafielout/status/2137223238975701342'
      },
      views: { youtube: 0, tiktok: 0, instagram: 0, facebook: 0, x: 0 },
      stats: { likes: 0, comments: 0, shares: 0, saves: 0 },
      sources: [
        'لوائح لجنة المسابقات ورابطة الأندية المصرية المحترفة: عقوبات واقعة حسين الشحات ومحمد الشيبي (20 ألف جنيه)',
        'قواعد الانضباط والأجور في الدوريات الأوروبية الكبرى: خصم أسبوعين مرتب إجباري للسلوك غير الرياضي',
        'تصريح محمد عبد المنعم بعد انتقاله إلى نيس الفرنسي حول مكانة وقيمة اللاعب مقارنة ببقية المهن'
      ]
    },
    {
      id: 'ep11-amr-zaki',
      title: 'عمرو زكي: أسطورة الـ 63 يوم ولغز الـ 250 مليون',
      cover: 'assets/ep11-amr-zaki.webp',
      badge: 'كشف حساب بالأرقام',
      links: {
        youtube: 'https://youtube.com/shorts/ABQRjbaP0R0',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7722153967190379796',
        instagram: 'https://www.instagram.com/p/DhQZ-40B-XV/',
        facebook: 'https://www.facebook.com/share/v/153uNvaGejP/',
        x: 'https://x.com/korafielout/status/2135405709806473634'
      },
      views: { youtube: 27627, tiktok: 4581, instagram: 15302, facebook: 12227, x: 0 },
      stats: { likes: 717, comments: 25, shares: 20, saves: 18 },
      sources: [
        'FBref (إحصاءات عمرو زكي الرسمية): https://fbref.com/en/players/fb1fca2e/Amr-Zaki',
        'LFChistory (أرشيف ليفربول 3-2 ويجان، 18 أكتوبر 2008): https://www.lfchistory.net/games/5126',
        'RSSSF (السجل الدولي لعمرو زكي مع منتخب مصر): https://www.rsssf.org/miscellaneous/amrzaki-intlg.html',
        'بودكاست The Good, The Bad & The Football (شهادة ستيف بروس): https://www.youtube.com/watch?v=oZw44izU92I',
        'The Guardian (تصريح ستيف بروس، 3 أبريل 2009): https://www.theguardian.com/football/2009/apr/03/steve-bruce-amr-zaki-wigan-athletic',
        'Planet Football (تفكيك رقم الـ 250 مليون جنيه): https://www.planetfootball.com/nostalgia/amr-zaki-from-better-than-messi-to-worse-than-mido'
      ]
    },
    {
      id: 'ep10-qomsan-ahly',
      title: 'سامي قمصان: 5 من 5 بـ 15 جون.. ليه لسه مدرب طوارئ؟!',
      cover: 'assets/ep10_cover.jpg',
      badge: 'حلقة استثنائية',
      links: {
        youtube: 'https://www.youtube.com/shorts/nDObDZSrua4',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7721514102056635654',
        instagram: 'https://www.instagram.com/p/DhL9v6FBGqo/',
        facebook: 'https://www.facebook.com/share/v/1FcDaDfJGF/',
        x: 'https://x.com/korafielout/status/2134781808503882082'
      },
      views: { youtube: 11061, tiktok: 1903, instagram: 15275, facebook: 8143, x: 0 },
      stats: { likes: 826, comments: 35, shares: 27, saves: 22 },
      sources: [
        'كأس الاتحاد الأفريقي (CAF): فوز الأهلي 3-1 على الرجاء المغربي في الجولة الثالثة (20 ديسمبر 2026) وتصدر المجموعة الأولى بالعلامة الكاملة 9 نقاط',
        'سجل سامي قمصان الرسمي مع الأهلي بعد قرار تثبيته يوم 11 ديسمبر 2026 لنهاية الموسم: 5 انتصارات متتالية، 15 هدفاً له و3 فقط في شباكه',
        'نتائج سلسلة الانتصارات الخمسة: أول أغسطس 4-0، أسكو دي كارا 2-0، غزل المحلة 2-1، بترول أسيوط 4-1، والرجاء المغربي 3-1',
        'المؤتمر الصحفي الرسمي قبل مباراة الرجاء: تصريح حسين الشحات حول تعامل قمصان مع اللاعبين كأخ أكبر نفسياً وخططياً',
        'جدول الدوري المصري الممتاز ومواعيد CAF: فارق 7 نقاط خلف بيراميدز وموعد مواجهة العودة الحاسمة في المغرب يوم 8 يناير'
      ]
    },
    {
      id: 'ep9-raphinha',
      title: 'رافينيا: طردوه من الـ 30.. فرد وسابق ميسي بـ 7 أهداف!',
      cover: 'assets/ep9_cover.jpg',
      badge: 'حلقة استثنائية',
      links: {
        youtube: 'https://www.youtube.com/shorts/LL32cH1HoEw',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7721304843138256148?is_from_webapp=1&sender_device=pc',
        instagram: 'https://www.instagram.com/reel/DhLSiCxh4eF/?knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
        facebook: 'https://www.facebook.com/share/p/1A2t6hHpfr/',
        x: 'https://x.com/korafielout/status/2134685045373751470'
      },
      views: { youtube: 77564, tiktok: 1022, instagram: 165897, facebook: 139334, x: 0 },
      stats: { likes: 5469, comments: 47, shares: 149, saves: 183 },
      sources: [
        'إحصائيات Opta وTransfermarkt: أرقام رافينيا تحت تشافي (20 هدفاً في 87 مباراة) مقابل هانزي فليك (84 هدفاً في 112 مباراة) وكفاءة التسديد',
        'الدوري الإسباني ونادي برشلونة: مباراة برشلونة 3-0 ريال سوسيداد (19 ديسمبر 2026)، هدف الثانية 33 ومعادلة 68 هدفاً لنيمار بالليجا',
        'مجلة فرانس فوتبول (Ballon d\'Or): المركز الخامس في 2025 بـ 620 نقطة والاستبعاد من قائمة أفضل 30 لاعباً في سبتمبر 2026',
        'المؤتمرات الصحفية الرسمية (Diario AS وبرشلونة): تصريحات لويس جارسيا ورافينيا وهانزي فليك',
        'أرشيف الدوري الإنجليزي الممتاز: نجاة ليدز يونايتد بالمركز 17 بفارق 3 نقاط (مايو 2022)'
      ]
    },
    {
      id: 'ep8-salah-knockout',
      title: 'اختبار من 4 جولات لصلاح المنتهي: النتيجة 4-0 بالقاضية! | حلبة القاضية بالأرقام',
      cover: 'assets/ep8_cover.jpg',
      badge: 'تحليل بالأرقام',
      links: {
        youtube: 'https://www.youtube.com/shorts/nkY0PgOu-dM',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7720759942147230997',
        instagram: 'https://www.instagram.com/p/DhItNZNxFdn/',
        facebook: 'https://www.facebook.com/share/r/1Ry5LTqx1f/',
        x: 'https://x.com/korafielout/status/2134324090550849884'
      },
      views: { youtube: 140169, tiktok: 85900, instagram: 271552, facebook: 250174, x: 0 },
      stats: { likes: 14729, comments: 235, shares: 553, saves: 413 },
      sources: [
        'تصريح واين روني المصوّر حول تراجع محمد صلاح بدنيّاً',
        'إحصائيات الدوري الإنجليزي الممتاز (Premier League & FBref): مقارنة مساهمات ومعدلات محمد صلاح وبوكايو ساكا، وأرقام أجنحة ليفربول الأربعة (باركولا، جاكبو، فيكتور مونيوز، نجوموها) ومباراة برينتفورد',
        'جدول الدوري الإنجليزي الممتاز: حساب تأثير أهداف ومساهمات محمد صلاح على رصيد وترتيب ليفربول',
        'إحصائيات الدوري التركي الممتاز (Süper Lig & Transfermarkt): سجل محمد صلاح مع طرابزون سبور (21 مساهمة في 22 مباراة أمام جالاتا سراي وبشكتاش وفنربخشة)',
        'Opta Power Rankings: مقارنة تصنيف الدوري الإنجليزي الممتاز (المركز 1) بالدوري التركي الممتاز (المركز 14)'
      ]
    },
    {
      id: 'ep7-ghaly-gullit',
      title: 'رود خوليت عن حسام غالي: "أكبر فشل في مسيرتي!" | عنده كل حاجة إلا العقلية؟',
      cover: 'assets/ep7_cover.jpg',
      badge: 'الأكثر مشاهدة',
      links: {
        youtube: 'https://www.youtube.com/shorts/UThCXtm4WWc',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7719415105540181300',
        instagram: 'https://www.instagram.com/p/Dg-aF2Ox42J/',
        facebook: 'https://www.facebook.com/share/v/1FxUyZbYuU/',
        x: ''
      },
      views: { youtube: 244869, tiktok: 91300, instagram: 502857, facebook: 454564, x: 0 },
      stats: { likes: 17733, comments: 599, shares: 2457, saves: 1161 },
      sources: [
        'The Overlap / Stick to Football Podcast: شهادة رود خوليت الكاملة حول تدريب حسام غالي في فاينورد وتجربة كاميرا الـ 90 دقيقة ولقاء لندن بعد 10 سنوات',
        'Transfermarkt & Premier League Stats: السجل الإجمالي لحسام غالي (464 مباراة مع 6 أندية، 71 مساهمة تهديفية، 31 أسيست مع الأهلي) وأرقام ديربي كاونتي وتوتنهام',
        'Feyenoord Rotterdam Archives: توثيق تيفو جماهير فاينورد "Geen Genade" (بلا رحمة) بعد 21 عاماً من رحيله',
        'WADA & DSHS Cologne / USM Penang Lab: ملف فحص عينة المنشطات عام 2010 وبراءة حسام غالي في المعمل الألماني وإيقاف اعتماد المعمل الماليزي',
        'BBC Sport & Al Ahly Official Archives: وقائع توتنهام وبرمنجهام وأزمة 2009 وشارة القيادة 2015 واستبعاده قبل أمم أفريقيا 2017 وكأس العالم 2018'
      ]
    },
    {
      id: 'ep6-amouta-ahly',
      title: 'الأهلي طرد الحسين عموتة بنسبة فوز 79%! اتظلم ولا خدعة؟ | كشف حساب بالأرقام',
      cover: 'assets/ep6_cover.jpg',
      badge: 'كشف حساب بالأرقام',
      links: {
        youtube: 'https://www.youtube.com/shorts/Zlahual7WgQ',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7718449997431213319',
        instagram: 'https://www.instagram.com/reel/Dg2s7_RBiYA/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
        facebook: 'https://www.facebook.com/share/v/19zCkyLoCt/',
        x: 'https://x.com/korafielout/status/2131784769575006353?a=z_NcCcWVQy4fltVLPw8&s=20'
      },
      views: { youtube: 1656, tiktok: 1468, instagram: 48285, facebook: 45704, x: 0 },
      stats: { likes: 465, comments: 22, shares: 4, saves: 15 },
      sources: [
        'الموقع الرسمي للنادي الأهلي ورابطة الأندية المصرية المحترفة - بيان الإقالة الرسمي فجر 24 نوفمبر 2026 وسجل المباريات الـ 14 الرسمية (11 فوزاً، تعادلان، خسارة واحدة، 30 هدفاً له و9 عليه)',
        '365Scores & Scorehubio - الإحصائيات المتقدمة للجولات التسع بالدوري المصري (هبوط الاستحواذ من 61.20% إلى 48.75% وتراجع الأهداف المتوقعة بنسبة 41% من 1.56 إلى 0.92 و0 فرص خطيرة أمام بيراميدز)',
        'CAF, FIFA & BeSoccer - السجل الرسمي لبطولات الحسين عموتة الـ 11 ووصافة كأس آسيا 2023 مع الأردن',
        'يلا كورة وكووورة وwinwin - توثيق رسالة الماجستير بالمعهد الملكي بالرباط عام 1994 وأزمة إمام عاشور واستبعاد رضا سليم وتصريحات أحمد شوبير حول غرفة الملابس',
        'الجزيرة نت وبطولات ومصراوي وصدى البلد - تغطية مؤتمر بيراميدز وتصريح السيرة الذاتية والعقوبات المضاعفة وتجميد مستحقات اللاعبين'
      ]
    },
    {
      id: 'ep5-mido-zidan',
      title: 'ميدو ولا محمد زيدان؟! نفس الدقايق بس النتيجة صادمة!',
      cover: 'assets/ep5_cover.jpg',
      badge: 'مواجهة بالأرقام',
      links: {
        youtube: 'https://youtube.com/shorts/QmouEom-eBI',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7717705422278233345',
        instagram: 'https://www.instagram.com/reel/DgxiRIYOKUR/?cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
        facebook: 'https://www.facebook.com/share/v/1V6ZmRBCVw/',
        x: 'https://x.com/korafielout/status/2131058703101034612'
      },
      views: { youtube: 1827, tiktok: 741, instagram: 19522, facebook: 16831, x: 0 },
      stats: { likes: 352, comments: 40, shares: 6, saves: 14 },
      sources: [
        'FBref & Premier League Official: إحصائيات الدقائق والأهداف والتمريرات الحاسمة لميدو ومحمد زيدان في الدوريات الأوروبية الخمسة الكبرى والدوري الهولندي والدنماركي',
        'DFB Datencenter & Borussia Dortmund Official: سجل مشاركات وأهداف محمد زيدان في البوندسليجا والمسابقات الألمانية',
        'RSSSF, Football Database & Sofascore: السجل الدولي الكامل لميدو (51 مباراة / 19 هدفاً) وزيدان (41-44 مباراة / 11-13 هدفاً) وتحديد القدم الأساسية لكل لاعب',
        'Goal+Assist Lab & Playmakerstats: إجماليات المسيرة الاحترافية مع الأندية (297 مباراة و102 هدف لزيدان مقابل 276 مباراة و86 هدفاً لميدو)',
        'FilGoal, KingFut & CNN Arabic: أرشيف التصريحات الموثقة ليورجن كلوب وميدو وحسن شحاتة ومواقف بطولات أمم أفريقيا 2006 و2008 و2010'
      ]
    },
    {
      id: 'ep4-motamed-gamal',
      title: 'تكتيك معتمد جمال: عبقري.. ولا طوارئ؟!',
      cover: 'assets/ep4_cover.jpg',
      badge: 'تحليل بالأرقام',
      links: {
        youtube: 'https://www.youtube.com/shorts/H37i14Wzdxw',
        tiktok: 'https://www.tiktok.com/@korafielout/video/7716586624984927540',
        instagram: 'https://www.instagram.com/p/Dgp13IFBprf/',
        facebook: 'https://www.facebook.com/share/v/1A56by6UEQ/',
        x: 'https://x.com/korafielout/status/2129974550851125337'
      },
      views: { youtube: 1886, tiktok: 1197, instagram: 2346, facebook: 778, x: 0 },
      stats: { likes: 169, comments: 11, shares: 11, saves: 13 },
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
      views: { youtube: 1418, tiktok: 1102, instagram: 7696, facebook: 5829, x: 0 },
      stats: { likes: 132, comments: 9, shares: 10, saves: 6 },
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
      views: { youtube: 1919, tiktok: 695, instagram: 7653, facebook: 5600, x: 0 },
      stats: { likes: 147, comments: 11, shares: 10, saves: 6 },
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
      views: { youtube: 1499, tiktok: 910, instagram: 0, facebook: 0, x: 0 },
      stats: { likes: 49, comments: 15, shares: 2, saves: 3 },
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
      views: { youtube: 1530, tiktok: 133600, instagram: 1807, facebook: 0, x: 0 },
      stats: { likes: 5974, comments: 178, shares: 298, saves: 540 },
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
      views: { youtube: 1452, tiktok: 0, instagram: 1400, facebook: 0, x: 0 },
      stats: { likes: 74, comments: 5, shares: 1 },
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
      views: { youtube: 1236, tiktok: 948, instagram: 1535, facebook: 0, x: 0 },
      stats: { likes: 72, comments: 11, shares: 4, saves: 4 },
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
    },
    {
      name: 'أحمد حسام',
      handle: '@ahmedkotp09',
      profileUrl: 'https://www.tiktok.com/@ahmedkotp09',
      platform: 'tiktok',
      platformLabel: 'تيك توك',
      episodeCount: 1,
      rank: 'كشّاف حلقة',
      episodeId: 'ep6-amouta-ahly',
      episodeTitle: 'الحسين عموتة مع الأهلي: اتظلم ولا أرقام خادعة؟!',
      quote: 'كنت عاوز اعرف هل حسين عموته مجني ولا مجني عليه وهل كان يستحق انه يمشي ولا لا'
    }
  ]
};
