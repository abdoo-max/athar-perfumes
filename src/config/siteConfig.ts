const BASE_URL = import.meta.env.BASE_URL;
const assetUrl = (relativePath: string): string =>
  `${BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export type PerfumeCategory = 'all' | 'oud' | 'french' | 'oriental' | 'unisex';

export interface PerfumeSizeOption {
  ml: 50 | 100;
  label: string;
  priceQAR: number;
}

export interface PerfumeGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface PerfumeProduct {
  id: string;
  slug: string;
  editionNumber: string;
  nameAr: string;
  nameEn: string;
  subtitleAr: string;
  shortDescription: string;
  fullDescription: string;
  familyAr: string;
  familyEn: string;
  categories: Exclude<PerfumeCategory, 'all'>[];
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  longevityHours: number;
  longevityLabel: string;
  projectionLabel: string;
  projectionLevel: 1 | 2 | 3 | 4 | 5;
  concentration: string;
  sizes: PerfumeSizeOption[];
  images: {
    primary: string;
    mobile: string;
    gallery: PerfumeGalleryItem[];
  };
  packagingInfo: string;
  engravingEligible: boolean;
  quizProfile: {
    occasions: ('work' | 'events' | 'daily' | 'evening')[];
    moods: ('calm' | 'bold' | 'mysterious' | 'classic')[];
    times: ('morning' | 'evening' | 'all-day')[];
  };
}

export interface PyramidIngredient {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  originAr: string;
  image: string;
}

export interface PyramidLayer {
  id: 'top' | 'heart' | 'base';
  stepNumber: string;
  titleAr: string;
  titleEn: string;
  timingAr: string;
  summaryAr: string;
  ingredients: PyramidIngredient[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  availableInPhase1: boolean;
  upcomingPhaseNote?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    nameAr: 'أَثَر',
    nameEn: 'ATHAR',
    fullTitle: 'أَثَر | ATHAR',
    taglineAr: 'دار العطور النيش الفاخرة — الدوحة، قطر',
    descriptionAr:
      'دار عطور نيش قطرية تحتفي بفن الاستخلاص النادر والتركيبات المعتّقة، في إصدارات مرقّمة صُممت لتترك أثراً لا يُنسى.',
    currencyCode: 'QAR',
    currencySymbolAr: 'ر.ق',
    countryAr: 'دولة قطر',
    cityAr: 'الدوحة',
    studioSignature: 'Crafted with precision by VXR Web Studio',
  },

  // Replace with the verified Qatar business WhatsApp number (international format, no + or spaces)
  WHATSAPP_NUMBER: '974XXXXXXXX',

  colors: {
    midnightNavy: '#0A111A',
    deepEmerald: '#0F2A26',
    polishedBronze: '#C89B6E',
    pearlSand: '#F2EFE9',
    softIvory: '#E8E3DA',
    mutedText: '#A8AAA8',
  },

  typography: {
    displayFont: "'Amiri', Georgia, serif",
    bodyFont: "'Cairo', -apple-system, BlinkMacSystemFont, sans-serif",
  },

  navigation: [
    { id: 'hero', label: 'الرئيسية', href: '/#hero', availableInPhase1: true },
    { id: 'collection', label: 'المنيو', href: '/#collection', availableInPhase1: true },
    { id: 'pyramid', label: 'المكونات', href: '/#pyramid', availableInPhase1: true },
    {
      id: 'quiz',
      label: 'اكتشف أثرك',
      href: '/#discover',
      availableInPhase1: false,
      upcomingPhaseNote: 'اختبار "اكتشف أثرك" واستوديو النقش الشخصي ضمن المرحلة الثالثة.',
    },
    {
      id: 'story',
      label: 'القصة',
      href: '/#story',
      availableInPhase1: false,
      upcomingPhaseNote: 'قصة دار أَثَر والأسئلة الشائعة ضمن المرحلة الرابعة.',
    },
  ] as NavItem[],

  hero: {
    eyebrow: 'إصدارات الدوحة المرقّمة — Extrait de Parfum',
    headline: 'أَثَر.. العطر الذي يبقى',
    supportingText: 'ليست مجرد رائحة عابرة، بل توقيع يترك حضوره حتى بعد الرحيل.',
    primaryCta: 'اقتنِ الإصدار',
    secondaryCta: 'استكشف المنيو',
    featuredProductSlug: 'layl-al-doha',
    imageDesktop: assetUrl('images/editorial/hero-desktop.webp'),
    imageMobile: assetUrl('images/editorial/hero-mobile.webp'),
    imageAlt: 'قارورة عطر أَثَر الفاخرة من الكريستال المدخّن وغطاء البرونز المطروق',
  },

  categories: [
    { id: 'all', label: 'الكل' },
    { id: 'oud', label: 'عود' },
    { id: 'french', label: 'فرنسي' },
    { id: 'oriental', label: 'شرقي' },
    { id: 'unisex', label: 'للجنسين' },
  ] as { id: PerfumeCategory; label: string }[],

  fragrancePyramid: [
    {
      id: 'top',
      stepNumber: '٠١',
      titleAr: 'النوتات العليا',
      titleEn: 'TOP NOTES',
      timingAr: 'اللحظات الأولى · ٠ – ٣٠ دقيقة',
      summaryAr:
        'الانطباع الأول الذي يفتح المشهد بإشراقة حمضية نقيّة ولمسة توابل مخملية توقظ الحواس.',
      ingredients: [
        {
          id: 'bergamot',
          nameAr: 'البرغموت',
          nameEn: 'Calabrian Bergamot',
          originAr: 'كالابريا، إيطاليا',
          descriptionAr:
            'عصارة قشر البرغموت الأخضر المقطوف فجراً؛ إشراقة مشرقة ونقية تمنح الافتتاحية أناقة متوازنة.',
          image: assetUrl('images/ingredients/bergamot.webp'),
        },
        {
          id: 'pink-pepper',
          nameAr: 'الفلفل الوردي',
          nameEn: 'Pink Pepper',
          originAr: 'جزيرة ريونيون',
          descriptionAr:
            'حبات متبّلة دافئة بنفحة راتنجية ناعمة تضيف توهجاً عصرياً يمهّد لعمق القلب الشرقي.',
          image: assetUrl('images/ingredients/pink-pepper.webp'),
        },
      ],
    },
    {
      id: 'heart',
      stepNumber: '٠٢',
      titleAr: 'نوتات القلب',
      titleEn: 'HEART NOTES',
      timingAr: 'نبض العطر · ٣٠ دقيقة – ٤ ساعات',
      summaryAr:
        'جوهر التوقيع العطري حيث تتعانق البتلات الدمشقية المخملية مع خيوط الزعفران النادر في توازن فني مهيب.',
      ingredients: [
        {
          id: 'damask-rose',
          nameAr: 'الورد الدمشقي',
          nameEn: 'Damask Rose',
          originAr: 'قطاف الفجر اليدوي',
          descriptionAr:
            'خلاصة بتلات الورد الدمشقي المقطّرة على البخار؛ فخامة زهرية عميقة تنبض بالدفء والرقي.',
          image: assetUrl('images/ingredients/damask-rose.webp'),
        },
        {
          id: 'saffron',
          nameAr: 'الزعفران',
          nameEn: 'Crimson Saffron',
          originAr: 'خيوط الدرجة الملكية',
          descriptionAr:
            'ذهب التوابل النادر بنغمته الجلدية الدافئة ولمسته المضيئة التي تمنح التركيبة هيبة آسرة.',
          image: assetUrl('images/ingredients/saffron.webp'),
        },
      ],
    },
    {
      id: 'base',
      stepNumber: '٠٣',
      titleAr: 'نوتات القاعدة',
      titleEn: 'BASE NOTES',
      timingAr: 'الأثر الباقي · ٤ – ١٦ ساعة',
      summaryAr:
        'التوقيع الذي يلتصق بالذاكرة والمكان طويلاً بعد الرحيل؛ خشب عود معتّق، عنبر دافئ، وفانيليا مدغشقر.',
      ingredients: [
        {
          id: 'aged-oud',
          nameAr: 'العود المعتّق',
          nameEn: 'Aged Oud',
          originAr: 'تعتيق خاص في أوعية داكنة',
          descriptionAr:
            'خلاصة خشب العود الراتنجي المعتّق بعمق دخاني مصقول يمنح العطر حضوراً ملكياً طويلاً.',
          image: assetUrl('images/ingredients/aged-oud.webp'),
        },
        {
          id: 'amber',
          nameAr: 'العنبر',
          nameEn: 'Royal Amber',
          originAr: 'راتنجات عنبرية دافئة',
          descriptionAr:
            'دفء بلسمي متوهج يحتضن النوتات الخشبية ويصنع هالة فواحة تزداد جمالاً مع مرور الساعات.',
          image: assetUrl('images/ingredients/amber.webp'),
        },
        {
          id: 'vanilla',
          nameAr: 'فانيليا مدغشقر',
          nameEn: 'Madagascar Vanilla',
          originAr: 'قرون بوربون طبيعية',
          descriptionAr:
            'نعومة كريمية داكنة غير مُحلاة بعمق مخملي يوازن قوة العود ويترك ختاماً حريرياً لا يُقاوم.',
          image: assetUrl('images/ingredients/vanilla.webp'),
        },
      ],
    },
  ] as PyramidLayer[],

  products: [
    {
      id: 'athar-01',
      slug: 'layl-al-doha',
      editionNumber: 'إصدار ٠١',
      nameAr: 'ليل الدوحة',
      nameEn: 'LAYL AL-DOHA',
      subtitleAr: 'إكسير العود المعتّق والزعفران',
      shortDescription:
        'توقيع الدار الأيقوني؛ لقاء مهيب بين العود الكمبودي المعتّق وخيوط الزعفران الدافئ والورد الدمشقي.',
      fullDescription:
        'استُلهم «ليل الدوحة» من سكون الخليج حين يعانق النسيم البحري دفء المجالس القطرية الفاخرة. يفتتح العطر بإشراقة برغموت كالابريا ولمسة الفلفل الوردي، قبل أن ينكشف قلب غني بالورد الدمشقي والزعفران الملكي، ليستقر أخيراً على قاعدة ممتدة من العود الكمبودي المعتّق والعنبر الرمادي وفانيليا مدغشقر الداكنة.',
      familyAr: 'عود شرقي فاخر',
      familyEn: 'Amber Woody Oud',
      categories: ['oud', 'oriental', 'unisex'],
      notes: {
        top: ['برغموت كالابريا', 'فلفل وردي'],
        heart: ['ورد دمشقي', 'زعفران أحمر'],
        base: ['عود كمبودي معتّق', 'عنبر رمادي', 'فانيليا مدغشقر'],
      },
      longevityHours: 14,
      longevityLabel: '١٤ ساعة ثبات',
      projectionLabel: 'فواح ومهيب',
      projectionLevel: 5,
      concentration: 'Extrait de Parfum · 32%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 890 },
        { ml: 100, label: '100 مل', priceQAR: 1450 },
      ],
      images: {
        primary: assetUrl('images/products/layl-al-doha.webp'),
        mobile: assetUrl('images/products/layl-al-doha-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/layl-al-doha.webp'),
            alt: 'قارورة عطر ليل الدوحة من أَثَر',
            caption: 'قارورة الكريستال المدخّن متعددة الأوجه بغطاء البرونز المطروق يدوياً',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'تفاصيل مرشّ البرونز المصقول وغطاء عطر أَثَر',
            caption: 'رذاذ دقيق فائق النعومة مع غطاء معدني ثقيل بلمسة برونزية مطروقة',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'صندوق عرض عطر أَثَر الفاخر بالكتان الكحلي ومخمل الزمرد',
            caption: 'صندوق اقتناء مرقّم من الكتان الكحلي الداكن ومبطّن بمخمل الزمرد العميق',
          },
        ],
      },
      packagingInfo:
        'يُقدّم داخل صندوق اقتناء صلب مغلّف بالكتان الكحلي ومبطّن بمخمل الزمرد العميق مع قفل برونزي وشهادة رقم الإصدار.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['events', 'evening'],
        moods: ['mysterious', 'bold'],
        times: ['evening', 'all-day'],
      },
    },
    {
      id: 'athar-02',
      slug: 'sarab-al-yaqut',
      editionNumber: 'إصدار ٠٢',
      nameAr: 'سراب الياقوت',
      nameEn: 'SARAB AL-YAQUT',
      subtitleAr: 'زعفران ملكي ولبان عماني وعنبر',
      shortDescription:
        'توليفة شرقية مشرقة تجمع دفء الزعفران والورد الطائفي مع صفاء اللبان العماني وخشب الصندل.',
      fullDescription:
        'يحاكي «سراب الياقوت» وهج الغسق على الكثبان الذهبية في تركيبة متوازنة تجمع بين الفخامة الشرقية والصفاء المعاصر. يتناغم الزعفران والهيل الأخضر في الافتتاحية مع قلب نقي من الورد الطائفي وبخور اللبان العماني، فوق قاعدة ناعمة من العنبر الدافئ وخشب الصندل الكريمي والمسك الأبيض.',
      familyAr: 'شرقي زهري متبّل',
      familyEn: 'Spiced Oriental Amber',
      categories: ['oriental', 'unisex'],
      notes: {
        top: ['زعفران ملكي', 'هيل أخضر', 'برغموت'],
        heart: ['ورد طائفي', 'لبان عماني نقي'],
        base: ['عنبر دافئ', 'خشب الصندل', 'مسك أبيض'],
      },
      longevityHours: 12,
      longevityLabel: '١٢ ساعة ثبات',
      projectionLabel: 'فواح ومتوازن',
      projectionLevel: 4,
      concentration: 'Extrait de Parfum · 28%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 790 },
        { ml: 100, label: '100 مل', priceQAR: 1290 },
      ],
      images: {
        primary: assetUrl('images/products/sarab-al-yaqut.webp'),
        mobile: assetUrl('images/products/sarab-al-yaqut-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/sarab-al-yaqut.webp'),
            alt: 'قارورة عطر سراب الياقوت من أَثَر',
            caption: 'زجاج زمردي عميق يكشف بريق الإكسير العنبري بغطاء برونزي مضلّع',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'تغليف عطر سراب الياقوت الفاخر',
            caption: 'تغليف الدار المخصص للإهداء والاقتناء مع بطاقة توثيق',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'حرفية صناعة زجاج وغطاء أَثَر',
            caption: 'تفاصيل معدنية برونزية مصقولة تعكس حرفية الدار',
          },
        ],
      },
      packagingInfo:
        'يأتي في علبة أَثَر المبطّنة بالمخمل الزمردي مع كتيّب التركيبة العطرية وتغليف إهداء فاخر عند الطلب.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['events', 'work', 'evening'],
        moods: ['bold', 'classic'],
        times: ['evening', 'all-day'],
      },
    },
    {
      id: 'athar-03',
      slug: 'samt-al-oud',
      editionNumber: 'إصدار ٠٣',
      nameAr: 'صمت العود',
      nameEn: 'SAMT AL-OUD',
      subtitleAr: 'عود هندي نادر وجلد مدبوغ ولابدانوم',
      shortDescription:
        'عطر مهيب داكن لعشّاق العود الخالص؛ دخان عود هندي نادر يلتقي بالجلد الفاخر والباتشولي الداكن.',
      fullDescription:
        'صُمّم «صمت العود» لمن يفضّل الحضور الهادئ الواثق الذي لا يحتاج إلى تعريف. يبدأ بنبضة حادة من الفلفل الأسود وجوزة الطيب والبرغموت الصقلي، ثم يغوص في قلب عميق من الجلد المدبوغ والورد التركي، ليترك أثراً استثنائياً يدوم طوال اليوم من العود الهندي المعتّق وراتينج اللابدانوم والباتشولي.',
      familyAr: 'عود جلدي دخاني',
      familyEn: 'Dark Leather Oud',
      categories: ['oud', 'oriental'],
      notes: {
        top: ['فلفل أسود', 'برغموت صقلي', 'جوزة الطيب'],
        heart: ['جلد مدبوغ', 'ورد تركي', 'قريضة'],
        base: ['عود هندي نادر', 'راتينج اللابدانوم', 'باتشولي داكن'],
      },
      longevityHours: 16,
      longevityLabel: '١٦ ساعة ثبات',
      projectionLabel: 'استثنائي وممتد',
      projectionLevel: 5,
      concentration: 'Extrait de Parfum · 35%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 980 },
        { ml: 100, label: '100 مل', priceQAR: 1620 },
      ],
      images: {
        primary: assetUrl('images/products/samt-al-oud.webp'),
        mobile: assetUrl('images/products/samt-al-oud-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/samt-al-oud.webp'),
            alt: 'قارورة عطر صمت العود من أَثَر',
            caption: 'قارورة زجاج الأوبسيديان المصنفر مع صفيحة برونزية محفورة وغطاء ثماني الأضلاع',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'تفاصيل حرفية مرشّ وغطاء أَثَر',
            caption: 'مواد مصقولة تمنح تجربة استخدام متفردة في كل رشة',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'صندوق الاقتناء المرقّم لعطر صمت العود',
            caption: 'صندوق اقتناء مخصص يحفظ العطر بعيداً عن الضوء للحفاظ على نقاء العود',
          },
        ],
      },
      packagingInfo:
        'يُعبّأ في زجاج داكن يحمي الزيوت العطرية النادرة من الضوء داخل صندوق كتان كحلي مرقّم يدوياً.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['evening', 'events'],
        moods: ['mysterious', 'bold'],
        times: ['evening'],
      },
    },
    {
      id: 'athar-04',
      slug: 'nada-al-lulu',
      editionNumber: 'إصدار ٠٤',
      nameAr: 'ندى اللؤلؤ',
      nameEn: 'NADA AL-LULU',
      subtitleAr: 'سوسن فلورنسي وبرغموت أبيض ومسك حريري',
      shortDescription:
        'أناقة فرنسية صافية مستوحاة من بريق اللؤلؤ القطري؛ نفحات ناعمة من البرغموت والسوسن والمسك الحريري.',
      fullDescription:
        'يحتفي «ندى اللؤلؤ» بصفاء الصباحات الهادئة وبإرث اللؤلؤ الطبيعي في الخليج، بصياغة فرنسية معاصرة شفافة. يفتتح العطر بانتعاش البرغموت الأبيض والكمثرى الناضجة وزهر النيرولي، ويتوسطه قلب بودري راقٍ من السوسن الفلورنسي وياسمين السامباك، ليستقر على مسك حريري وخشب الأرز والكشميران الدافئ.',
      familyAr: 'فرنسي زهري مسكي',
      familyEn: 'Luminous Floral Musk',
      categories: ['french', 'unisex'],
      notes: {
        top: ['برغموت أبيض', 'كمثرى ناضجة', 'نيرولي'],
        heart: ['سوسن فلورنسي', 'ياسمين سامباك', 'ورد أبيض'],
        base: ['مسك حريري', 'خشب الأرز', 'كشميران'],
      },
      longevityHours: 9,
      longevityLabel: '٩ ساعات ثبات',
      projectionLabel: 'ناعم ومترف',
      projectionLevel: 3,
      concentration: 'Eau de Parfum Intense · 24%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 680 },
        { ml: 100, label: '100 مل', priceQAR: 1120 },
      ],
      images: {
        primary: assetUrl('images/products/nada-al-lulu.webp'),
        mobile: assetUrl('images/products/nada-al-lulu-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/nada-al-lulu.webp'),
            alt: 'قارورة عطر ندى اللؤلؤ من أَثَر',
            caption: 'قارورة زجاجية صافية بملصق قطني رملي لؤلؤي وغطاء كروي برونزي',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'علبة عرض عطر ندى اللؤلؤ',
            caption: 'صندوق عرض فاخر ملائم للإهداء الرسمي والشخصي',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'تفاصيل حرفية مرشّ عطر أَثَر',
            caption: 'صناعة دقيقة توفر انتشاراً ضبابياً ناعماً ومتجانساً',
          },
        ],
      },
      packagingInfo:
        'يُقدّم في صندوق أَثَر الصلب مع بطاقة تعريف بالتركيبة ومغلف قطني لحماية القارورة.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['work', 'daily'],
        moods: ['calm', 'classic'],
        times: ['morning', 'all-day'],
      },
    },
    {
      id: 'athar-05',
      slug: 'makhmal-al-amber',
      editionNumber: 'إصدار ٠٥',
      nameAr: 'مخمل العنبر',
      nameEn: 'MAKHMAL AL-AMBER',
      subtitleAr: 'عنبر ملكي وفانيليا مدغشقر وتونكا محمصة',
      shortDescription:
        'دفء عنبري آسر بنعومة مخملية؛ مزيج متوازن من العنبر الملكي وحبوب التونكا وفانيليا مدغشقر.',
      fullDescription:
        '«مخمل العنبر» هو العطر الذي يلتف حولك كمعطف كشمير دافئ في أمسيات الشتاء الهادئة. تنساب في بدايته القرفة السيلانية والبرتقال الدموي والفلفل الوردي، ثم تنكشف نغمات التونكا المحمصة وزهرة الأوسمانثوس ولمسة عسل بري غير طاغٍ، وتستقر التركيبة على عنبر ملكي وفانيليا مدغشقر وبنزوين سيام.',
      familyAr: 'شرقي عنبري دافئ',
      familyEn: 'Velvet Amber Gourmand',
      categories: ['oriental', 'unisex'],
      notes: {
        top: ['قرفة سيلانية', 'برتقال دموي', 'فلفل وردي'],
        heart: ['تونكا محمصة', 'أوسمانثوس', 'عسل بري'],
        base: ['عنبر ملكي', 'فانيليا مدغشقر', 'بنزوين سيام'],
      },
      longevityHours: 13,
      longevityLabel: '١٣ ساعة ثبات',
      projectionLabel: 'قوي ودافئ',
      projectionLevel: 4,
      concentration: 'Extrait de Parfum · 30%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 820 },
        { ml: 100, label: '100 مل', priceQAR: 1340 },
      ],
      images: {
        primary: assetUrl('images/products/makhmal-al-amber.webp'),
        mobile: assetUrl('images/products/makhmal-al-amber-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/makhmal-al-amber.webp'),
            alt: 'قارورة عطر مخمل العنبر من أَثَر',
            caption: 'قارورة كريستال مشطوفة الحواف بملصق زمردي مخملي وغطاء برونزي مخروطي مطروق',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'تفاصيل البرونز المطروق والزجاج المصقول',
            caption: 'انكسار الضوء عبر إكسير العنبر الدافئ والبرونز المصقول',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'صندوق عرض عطر مخمل العنبر',
            caption: 'صندوق عرض فاخر مبطن بالمخمل الزمردي العميق',
          },
        ],
      },
      packagingInfo:
        'مغلّف بعناية داخل صندوق أَثَر الكحلي مع بطاقة أصلية للإصدار وخيار النقش الشخصي.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['evening', 'events', 'daily'],
        moods: ['calm', 'mysterious'],
        times: ['evening', 'all-day'],
      },
    },
    {
      id: 'athar-06',
      slug: 'naseem-grasse',
      editionNumber: 'إصدار ٠٦',
      nameAr: 'نسيم غراس',
      nameEn: 'NASEEM GRASSE',
      subtitleAr: 'برغموت كالابريا وشاي أبيض ونجيل الهند',
      shortDescription:
        'انتعاش أرستقراطي مستلهم من حقول غراس الفرنسية؛ أوراق التين والشاي الأبيض مع نجيل الهند الهايتي.',
      fullDescription:
        'تحية من دار أَثَر إلى عاصمة العطور العالمية غراس، حيث يلتقي الإتقان الفرنسي الكلاسيكي بنقاء النوتات الخضراء والأخشاب الأنيقة. يبدأ بنفحات مشرقة من برغموت كالابريا والجريب فروت الوردي وأوراق التين الخضراء، ثم قلب رقيق من ورد السنتيفوليا والشاي الأبيض، على قاعدة مصقولة من نجيل الهند الهايتي وخشب الغاياك والأمبروكسان.',
      familyAr: 'فرنسي أروماتيك خشبي',
      familyEn: 'French Aromatic Woody',
      categories: ['french', 'unisex'],
      notes: {
        top: ['برغموت كالابريا', 'جريب فروت وردي', 'أوراق التين'],
        heart: ['ورد سنتيفوليا الفرنسي', 'شاي أبيض', 'إبرة الراعي'],
        base: ['نجيل الهند الهايتي', 'أمبروكسان', 'خشب الغاياك'],
      },
      longevityHours: 10,
      longevityLabel: '١٠ ساعات ثبات',
      projectionLabel: 'معتدل ومنعش',
      projectionLevel: 3,
      concentration: 'Eau de Parfum Intense · 25%',
      sizes: [
        { ml: 50, label: '50 مل', priceQAR: 740 },
        { ml: 100, label: '100 مل', priceQAR: 1190 },
      ],
      images: {
        primary: assetUrl('images/products/naseem-grasse.webp'),
        mobile: assetUrl('images/products/naseem-grasse-mobile.webp'),
        gallery: [
          {
            src: assetUrl('images/products/naseem-grasse.webp'),
            alt: 'قارورة عطر نسيم غراس من أَثَر',
            caption: 'قارورة كريستال زمردية مقطوعة كالجوهرة بغطاء برونزي مضلّع طويل',
          },
          {
            src: assetUrl('images/editorial/packaging-detail.webp'),
            alt: 'صندوق عرض عطر نسيم غراس',
            caption: 'يُسلّم في صندوق أَثَر المبطّن بالمخمل الزمردي الفاخر',
          },
          {
            src: assetUrl('images/editorial/craft-macro.webp'),
            alt: 'تفاصيل حرفية مرشّ عطر أَثَر',
            caption: 'مرشّ برونزي عالي الدقة لانتشار متوازن ومريح طوال اليوم',
          },
        ],
      },
      packagingInfo:
        'يُسلّم داخل صندوق أَثَر الصلب المبطّن بالمخمل مع غلاف حماية مخصص للتنقل والسفر.',
      engravingEligible: true,
      quizProfile: {
        occasions: ['work', 'daily'],
        moods: ['classic', 'calm'],
        times: ['morning', 'all-day'],
      },
    },
  ] as PerfumeProduct[],

  delivery: {
    areasQatar: [
      'الدوحة',
      'اللؤلؤة قطر',
      'لوسيل',
      'الريان',
      'الوكرة',
      'الدفنة / الخليج الغربي',
      'الخور',
      'أم صلال',
      'الشمال',
    ],
    summaryNote:
      'يتم التوصيل داخل دولة قطر عبر مندوب خاص بعد تأكيد الطلب عبر واتساب (سيتم تحديث رسوم ومواعيد التوصيل الدقيقة وفق سياسة الدار المعتمدة).',
  },

  paymentMethods: [
    {
      id: 'cod',
      labelAr: 'الدفع عند الاستلام',
      descriptionAr: 'سداد قيمة الطلب نقداً أو عبر البطاقة عند وصول المندوب.',
    },
    {
      id: 'payment_link',
      labelAr: 'رابط دفع إلكتروني',
      descriptionAr: 'يتم إرسال رابط الدفع الآمن عبر واتساب بعد تأكيد توفر الطلب.',
    },
  ],

  faqs: [
    {
      id: 'delivery-qatar',
      question: 'كيف يتم التوصيل داخل قطر؟',
      answer:
        'يتم تنسيق التوصيل داخل جميع مناطق دولة قطر عبر خدمة التوصيل الخاصة بدار أَثَر بعد تأكيد العنوان والوقت المناسب عبر واتساب. (سياسة قابلة للتعديل من إعدادات الموقع).',
    },
    {
      id: 'delivery-time',
      question: 'كم يستغرق وصول الطلب؟',
      answer:
        'يتم تحديد موعد الوصول المتوقع فور تأكيد الطلب، وتخضع الطلبات التي تتضمن نقشاً شخصياً لوقت تجهيز إضافي يوضّح لك عند التأكيد. (يرجى استبدال هذه الملاحظة بالمدة المعتمدة رسمياً).',
    },
    {
      id: 'engraving',
      question: 'هل يمكن تخصيص الزجاجة بالنقش؟',
      answer:
        'نعم، نوفر خدمة النقش البرونزي الدقيق حتى ١٢ حرفاً على قارورة العطر أو بطاقة الإهداء لتكون القطعة فريدة ومخصصة لك أو لمن تهديه.',
    },
    {
      id: 'samples',
      question: 'هل تتوفر مجموعة عينات؟',
      answer:
        'تتوفر مجموعات الاستكشاف والعينات وفق توفر الإصدارات الموسمية؛ يمكنك الاستفسار مباشرة عبر واتساب لمعرفة التوفر الحالي.',
    },
    {
      id: 'authenticity',
      question: 'هل العطور أصلية؟',
      answer:
        'جميع عطور أَثَر هي تركيبات حصرية أصلية تُنتج وتُعبّأ خصيصاً للدار بزيوت عطرية منتقاة بعناية وإصدارات مرقّمة.',
    },
    {
      id: 'payment',
      question: 'ما طرق الدفع المتاحة؟',
      answer:
        'يمكنك اختيار الدفع عند الاستلام داخل قطر أو طلب رابط دفع إلكتروني يُرسل إليك عبر واتساب بعد تأكيد الطلب.',
    },
    {
      id: 'exchange-cancel',
      question: 'هل يمكن استبدال أو إلغاء الطلب؟',
      answer:
        'يمكن تعديل أو إلغاء الطلب قبل بدء التجهيز أو تنفيذ النقش الشخصي. تخضع العطور المفتوحة أو المنقوشة خصيصاً لشروط الاستبدال المعتمدة لدى الدار. (سياسة قابلة للتخصيص).',
    },
  ] as FaqItem[],

  contact: {
    locationAr: 'الدوحة، دولة قطر',
    email: 'concierge@athar-qatar.example',
    instagram: 'https://instagram.com/athar.qatar',
    snapchat: 'https://snapchat.com/add/athar.qatar',
    tiktok: 'https://tiktok.com/@athar.qatar',
  },
} as const;

export function formatPriceQAR(amount: number): string {
  return `${amount.toLocaleString('en-US')} ${siteConfig.brand.currencySymbolAr}`;
}
