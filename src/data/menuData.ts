export type CategoryId =
  | 'همه'
  | 'پیتزا'
  | 'برگر'
  | 'سوخاری'
  | 'پیش‌غذا'
  | 'ساندویچ'
  | 'فلافل لبنانی';

export type AppRoute =
  | 'home'
  | 'menu'
  | 'categories'
  | 'detail'
  | 'about'
  | 'contact'
  | 'faq';

export interface FoodCategory {
  id: Exclude<CategoryId, 'همه'>;
  title: string;
  subtitle: string;
  badge?: string;
  image: string;
  iconName: 'pizza' | 'burger' | 'fried' | 'appetizer' | 'sandwich' | 'falafel';
}

export interface FoodItem {
  id: string;
  category: Exclude<CategoryId, 'همه'>;
  title: string;
  shortTitle: string;
  price: number;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  ingredients: string;
  prepTime: string;
  sizeLabel: string;
  popular?: boolean;
}

export interface ComboOffer {
  id: string;
  title: string;
  badge: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  iconName: 'phone' | 'menu' | 'price' | 'clock' | 'location' | 'call' | 'delivery';
}

export const RESTAURANT_INFO = {
  name: 'فست‌فود حمید',
  englishName: 'Hamid Fast Food',
  tagline: 'فست‌فود حمید؛ طعم خوشمزه‌ای که فراموش نمی‌کنی!',
  phoneHref: 'tel:02100000000',
  phoneDisplay: '۰۲۱-۰۰۰۰۰۰۰۰',
  phoneCopy: '02100000000',
  address: 'تهران، خیابان نمونه، نبش کوچه فست‌فود، پلاک ۱۲۳',
  hours: 'همه‌روزه ۱۱:۳۰ تا ۲۴:۰۰',
  yearPersian: '۱۴۰۵',
};

// Exact food photography URLs from /design/*.html
export const DESIGN_IMAGES = {
  heroFeast:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOSo9CULJpansHycubJj6pyyNqrHKtCN6jdk8OhmxipJLlpHYfJot5djTSuZEgOY05IKPKgEWYYS3cwBnGXBnwUcceJFtxWBr4hrxBpQu33kYfVnJTWYpuj3rcLIEWaQaY39GKQXk3U-ZEN_p35Y5SJjSVIZoc4j_ohax2P2ADsGLZjK95fvMjoBOPpnFU3JwEKv9orPk9jsGEnUW-MQdiXbl91zzDYQgPJbKHu34cIvAUhw',
  pizza:
    'https://lh3.googleusercontent.com/aida/ALJJyrBtCIY2ECEVLySocGDZ_bi4BZ30_90GQkkY3R3g1oDfGSTHL-xx4XpBMstfzABKlTHPbm9TGdhiS3QKEYiS6vPcdoaQcGSX0psVM_Hdfm1bMDHa4dk-7z0wIvsMAQJh36G8eEEjYe7yGVs2QRUg2X_PQ5jHqCinfZiMQCYQqc5BVKd5gevYHliMqQMZDEiMstJQxH4fz0GTZnko57o0e3SHDiB8v4ZdoSJFJfz57n-IBhfI',
  burger:
    'https://lh3.googleusercontent.com/aida/ALJJyrCNScXaiDRlWp6PSYK3Uuz9LC5X-UFnsnmEYxQ7B7KHAFUFZYLSjehkrEcLIgRKo3AndNRwarclSdTo8tzJv-Xg8ctfFkvO5ivoIsIGNNbFkaBUmekmVDBgQFP8AEtvssaNjKstzO3VQy7fbkD75nTdEPfCJMC6wQ5VNEQLwUxMUiPl-A-isD7K9Arc32x37ETTGTwVU6kvAeiWiMREQYot0xFskbDOMb5MlbkCb9sG9_Hm',
  fried:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLJf4Bdl2KnDMK29gdqImLtnID0kvtVcS7EDQY2LzDhr9CqMN_Q47pWw8YloSsev-0HDWAgIfCLb0oTATpTTpjsDdgc5gozImxNVb-qLlCQEAFPVRvV-8o9uIpCplfWms2pjkbv-dMD3kFbx-9vY_aDzxnHI9qz8HU1q2QFroVN97AQ98NVUh6-eE0bf-Hcdm-UbiaOD07b9ZNbNbQyklxTm0gAyB09vwQol3n0T2jmDbG',
  appetizer:
    'https://lh3.googleusercontent.com/aida/ALJJyrAyZiKYP6CCqeFtiFLaoqqrM6AarahdKptuczGGrqFn9ytXpeEaRXNvwy2hAWWhnAwA4v9sm1uimxqCaVGrfirAGdjad5ztIP9QlrqOQlf9ytT3H9YRTyrb-HScNQUYVXEkd4bBYStSO8BGGrhCjMUMyfLnp7IP38p-A_TS_GAn41jCW7w9kkUt7826ov1CvAUgYTOeUoRFgL1bGMeqzRhpCYin_DawDMMwtyi-Iz4PXT4metwXCQ',
  sandwich:
    'https://lh3.googleusercontent.com/aida/ALJJyrCzG_gaRSpdEOFuyjgISpQHYGZzXR04Debdt0V4ZAG7u00C9iA9kt5dt5DR6rdfx9P2O7z_NGR-A4te2NVsGZzAPhXK454RlsC0BUdjJpH2ar-YI2BtkUbHqjfn-LW97g5mkKFJ0qekO5PK2NNFsagH17PcEj5OLV9RVtyKI5CIO_-JB7aJYUaecYU_VWxp-IV7DzeP1t8a3Us60m51jYKb7SxQw0llZW5A1KdsnpVqUyfykPxj',
  falafel:
    'https://lh3.googleusercontent.com/aida/ALJJyrAPv5BKWuOzPUwPqwgbk5WkK2v_Qb66irglxBOhSJgxyjweNmYYblWf6p0-bhEYfJDnTwb4z80a0eOz0UAZ1AD0LtYD1-7C9LxMiCeoxhIJ8v4r7nDzmvihKIuuopN9B1yJ4UEIGsfLw-zGsR4RgDpsLSJfdLvghwCrvniH7-CKqYlkf9TiG24omj7uWVBVR_IzAgrhQCINPzmB9YAP8rsxe5zP2cyoWwqxkN8-fiGzV1P2Db0',
  offerCombo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfgzTD2Gicaci5pTCkoFeLLwh-kwDQB5QI2o5UUyXk5_HJQXpxGUokj47hlN8caz_-wVKn7p4gAAe9dvMmq_iy3p-EkjZ8MtQC1Uzn2NnCrx5l2GGb0NbB_KoDTjvcdFCvXKgl-GBtUmA6g6xPndVPThXNPrBMnXUqmPG-KwPr9WWnDRNFyKhILlW_ma9QXFelJV0AT9CpPdaTmQBqquQOepz1Iu_MyWY91j2cUEiCsVTSwok',
};

export const CATEGORIES: FoodCategory[] = [
  {
    id: 'پیتزا',
    title: 'پیتزا',
    subtitle: 'پیتزاهای دست‌ساز با خمیر تازه، پنیر موزارلای کش‌دار و سس مخصوص سرآشپز.',
    badge: 'پرفروش',
    image: DESIGN_IMAGES.pizza,
    iconName: 'pizza',
  },
  {
    id: 'برگر',
    title: 'برگر',
    subtitle: 'برگرهای آبدار گریل‌شده روی ذغال با پنیر چدار، نان بریوش تازه و سس دودی اختصاصی.',
    badge: 'ذغالی دست‌ساز',
    image: DESIGN_IMAGES.burger,
    iconName: 'burger',
  },
  {
    id: 'سوخاری',
    title: 'سوخاری',
    subtitle: 'مرغ سوخاری ترد و طلایی شامل بال و کتف، فیله استریپس و تکه‌های مرغ ادویه‌دار.',
    image: DESIGN_IMAGES.fried,
    iconName: 'fried',
  },
  {
    id: 'پیش‌غذا',
    title: 'پیش‌غذا',
    subtitle: 'سیب‌زمینی سرخ‌کرده ویژه با دیپ پنیر، نان سیر و سالادهای تازه برای تکمیل وعده شما.',
    image: DESIGN_IMAGES.appetizer,
    iconName: 'appetizer',
  },
  {
    id: 'ساندویچ',
    title: 'ساندویچ',
    subtitle: 'انواع هات‌داگ تنوری، ساندویچ‌های ویژه سرآشپز و باگت‌های پرملات گرم و تازه.',
    image: DESIGN_IMAGES.sandwich,
    iconName: 'sandwich',
  },
  {
    id: 'فلافل لبنانی',
    title: 'فلافل لبنانی',
    subtitle: 'فلافل ترد و معطر لبنانی با نخود و سبزیجات تازه و سس کنجدی تاهینی اصیل.',
    badge: 'اصیل لبنانی',
    image: DESIGN_IMAGES.falafel,
    iconName: 'falafel',
  },
];

export const FILTER_CATEGORIES: CategoryId[] = [
  'همه',
  'پیتزا',
  'برگر',
  'سوخاری',
  'پیش‌غذا',
  'ساندویچ',
  'فلافل لبنانی',
];

export const MENU_ITEMS: FoodItem[] = [
  {
    id: 'pizza-special',
    category: 'پیتزا',
    title: 'پیتزا مخصوص حمید',
    shortTitle: 'پیتزا مخصوص حمید',
    price: 345000,
    badge: 'پرفروش‌ترین',
    image: DESIGN_IMAGES.pizza,
    gallery: [DESIGN_IMAGES.pizza, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'خمیر تازه دست‌ساز با پنیر موزارلای کش‌دار، سس گوجه‌فرنگی معطر و ترکیب پپرونی و ژامبون گوشت که داغ و تازه سرو می‌شود.',
    ingredients: 'پپرونی، ژامبون گوشت ۹۰٪، قارچ تازه، فلفل دلمه‌ای، زیتون سیاه، پنیر موزارلا، سس گوجه مخصوص',
    prepTime: '۲۰ تا ۲۵ دقیقه',
    sizeLabel: 'بزرگ (مناسب ۲ نفر)',
    popular: true,
  },
  {
    id: 'pizza-pepperoni',
    category: 'پیتزا',
    title: 'پیتزا پپرونی تند',
    shortTitle: 'پیتزا پپرونی تند',
    price: 310000,
    image: DESIGN_IMAGES.pizza,
    gallery: [DESIGN_IMAGES.pizza, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'پپرونی دودی برش‌خورده با فلفل هالوپینو و سس گوجه‌فرنگی تند روی خمیر ترد و تازه.',
    ingredients: 'پپرونی دودی، هالوپینو، پنیر موزارلا، سس گوجه تند، آویشن تازه',
    prepTime: '۱۸ تا ۲۲ دقیقه',
    sizeLabel: 'بزرگ (مناسب ۲ نفر)',
  },
  {
    id: 'double-burger',
    category: 'برگر',
    title: 'دوبل چیزبرگر ذغالی',
    shortTitle: 'دوبل چیزبرگر ذغالی',
    price: 285000,
    badge: 'پیشنهاد سرآشپز',
    image: DESIGN_IMAGES.burger,
    gallery: [DESIGN_IMAGES.burger, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'دو لایه گوشت تازه گوساله گریل‌شده روی ذغال به همراه پنیر چدار آب‌شده و نان بریوش برشته.',
    ingredients: '۲ عدد برگر ۱۵۰ گرمی، پنیر چدار، پیاز کاراملی، کاهو، گوجه، سس دودی حمید',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    sizeLabel: 'دوبل (۳۰۰ گرم گوشت)',
    popular: true,
  },
  {
    id: 'mushroom-burger',
    category: 'برگر',
    title: 'ماشروم برگر خامه‌ای',
    shortTitle: 'ماشروم برگر خامه‌ای',
    price: 265000,
    image: DESIGN_IMAGES.burger,
    gallery: [DESIGN_IMAGES.burger, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'برگر آبدار با سس قارچ و خامه گرم در نان بریوش برشته و پنیر گودا ذوب‌شده.',
    ingredients: 'برگر گوساله دست‌ساز، قارچ تفت‌داده‌شده، پنیر گودا، سس خامه معطر',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    sizeLabel: 'سینگل ویژه (۱۸۰ گرم)',
  },
  {
    id: 'crispy-wings',
    category: 'سوخاری',
    title: 'بال و کتف سوخاری',
    shortTitle: 'بال و کتف سوخاری',
    price: 240000,
    badge: 'ترد و داغ',
    image: DESIGN_IMAGES.fried,
    gallery: [DESIGN_IMAGES.fried, DESIGN_IMAGES.offerCombo, DESIGN_IMAGES.heroFeast],
    description: 'تکه‌های بال و کتف مرینیت‌شده در ادویه مخصوص سرآشپز با روکش بسیار ترد و مغز آبدار.',
    ingredients: '۶ تکه بال و کتف مرغ، پودر سوخاری کریسپی، سس سیر دست‌ساز، سس باربیکیو',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    sizeLabel: 'پرس ۶ تکه کامل',
    popular: true,
  },
  {
    id: 'crispy-strips',
    category: 'سوخاری',
    title: 'فیله استریپس ۵ تکه',
    shortTitle: 'فیله استریپس ۵ تکه',
    price: 290000,
    image: DESIGN_IMAGES.fried,
    gallery: [DESIGN_IMAGES.fried, DESIGN_IMAGES.offerCombo, DESIGN_IMAGES.heroFeast],
    description: 'فیله مرغ تازه سوخاری‌شده همراه با سالاد کلم، نان سیر و سیب‌زمینی سرخ‌کرده.',
    ingredients: '۵ تکه فیله مرغ تازه، نان سیر، سالاد کلم، سیب‌زمینی، سس مخصوص',
    prepTime: '۱۸ تا ۲۲ دقیقه',
    sizeLabel: 'پرس ۵ تکه کامل',
  },
  {
    id: 'special-fries',
    category: 'پیش‌غذا',
    title: 'سیب‌زمینی سرخ‌کرده ویژه',
    shortTitle: 'سیب‌زمینی سرخ‌کرده',
    price: 135000,
    badge: 'پیش‌غذای محبوب',
    image: DESIGN_IMAGES.appetizer,
    gallery: [DESIGN_IMAGES.appetizer, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'خلال سیب‌زمینی طلایی و ترد مزه‌دارشده با ادویه معطر، سرو‌شده با دیپ پنیر چدار داغ.',
    ingredients: 'سیب‌زمینی تازه، ادویه پاپریکا و آویشن، جعفری تازه، دیپ پنیر چدار',
    prepTime: '۱۰ تا ۱۵ دقیقه',
    sizeLabel: 'پرس بزرگ ۲ نفره',
    popular: true,
  },
  {
    id: 'cheese-hotdog',
    category: 'ساندویچ',
    title: 'هات‌داگ تنوری پنیری',
    shortTitle: 'هات‌داگ تنوری',
    price: 195000,
    badge: 'سرو تنوری',
    image: DESIGN_IMAGES.sandwich,
    gallery: [DESIGN_IMAGES.sandwich, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'هات‌داگ تنوری ۹۰٪ گوشت با پنیر گودای آب‌شده، پیاز سوخاری ترد و سس خردل عسلی در نان باگت تازه.',
    ingredients: 'هات‌داگ ۹۰٪ گوشت، پنیر گودا، پیاز سوخاری، خیارشور، سس خردل و کچاپ',
    prepTime: '۱۲ تا ۱۵ دقیقه',
    sizeLabel: 'ساندویچ کامل',
    popular: true,
  },
  {
    id: 'lebanese-falafel',
    category: 'فلافل لبنانی',
    title: 'فلافل لبنانی ترد',
    shortTitle: 'فلافل لبنانی',
    price: 125000,
    badge: 'اصیل لبنانی',
    image: DESIGN_IMAGES.falafel,
    gallery: [DESIGN_IMAGES.falafel, DESIGN_IMAGES.heroFeast, DESIGN_IMAGES.offerCombo],
    description: 'فلافل اصیل لبنانی تهیه‌شده از نخود و سبزیجات معطر تازه به همراه سس کنجدی تاهینی.',
    ingredients: 'قرص فلافل لبنانی ترد، ترشی شلغم، جعفری، گوجه، سس تاهینی مخصوص',
    prepTime: '۱۰ تا ۱۵ دقیقه',
    sizeLabel: 'ساندویچ ۵ قرصی',
    popular: true,
  },
];

export const SPECIAL_COMBO: ComboOffer = {
  id: 'chef-combo-2',
  title: 'کمبوی دو نفره سرآشپز حمید',
  badge: 'پیشنهاد ویژه — ۲۰٪ تخفیف',
  description: 'شامل یک دوبل برگر ذغالی، ۴ تکه بال سوخاری، سیب‌زمینی ویژه با دیپ پنیر و دو نوشیدنی خنک.',
  price: 460000,
  originalPrice: 575000,
  image: DESIGN_IMAGES.offerCombo,
};

export const BRAND_VALUES = [
  {
    id: 'fresh',
    title: 'تازگی مواد اولیه',
    description: 'تأمین روزانه گوشت، مرغ، نان و سبزیجات برای حفظ کیفیت پایدار.',
  },
  {
    id: 'live',
    title: 'پخت لحظه‌ای',
    description: 'آماده‌سازی بلافاصله پس از ثبت تماس تلفنی برای سرو داغ و ترد.',
  },
  {
    id: 'hygiene',
    title: 'بهداشت و نظم',
    description: 'رعایت اصول بهداشتی در تمامی مراحل آماده‌سازی و بسته‌بندی.',
  },
  {
    id: 'direct',
    title: 'پاسخگویی مستقیم',
    description: 'ثبت سفارش تلفنی سریع بدون پیچیدگی و پیگیری مستقیم.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'how-to-order',
    question: 'چطور می‌توانم از فست‌فود حمید سفارش بدهم؟',
    answer: 'کافی است غذای مورد نظر خود را از منو انتخاب کنید (یا در لیست یادداشت سفارش بگذارید) و با شماره تلفن رستوران تماس بگیرید. سفارش شما به‌صورت مستقیم و تلفنی ثبت و آماده می‌شود.',
    iconName: 'phone',
  },
  {
    id: 'menu-items',
    question: 'چه غذاهایی در منوی فست‌فود حمید وجود دارد؟',
    answer: 'منوی ما شامل ۶ دسته‌بندی اصلی پیتزا، برگر، سوخاری، پیش‌غذا، ساندویچ و فلافل لبنانی است که می‌توانید در بخش منوی غذا مشاهده کنید.',
    iconName: 'menu',
  },
  {
    id: 'prices',
    question: 'چطور می‌توانم قیمت غذاها را مشاهده کنم؟',
    answer: 'قیمت هر غذا روی کارت محصول در بخش منوی غذا و صفحه جزئیات درج شده است. این قیمت‌ها به‌صورت نمونه هستند و هنگام تماس نهایی می‌شوند.',
    iconName: 'price',
  },
  {
    id: 'hours',
    question: 'ساعات کاری فست‌فود حمید چیست؟',
    answer: 'ساعات کاری همه‌روزه از ساعت ۱۱:۳۰ ظهر تا ۲۴:۰۰ شب است.',
    iconName: 'clock',
  },
  {
    id: 'address',
    question: 'آدرس فست‌فود حمید کجاست؟',
    answer: 'نشانی نمونه (تهران، خیابان نمونه، پلاک ۱۲۳) در صفحه تماس با ما قرار دارد و با آدرس دقیق رستوران جایگزین می‌شود.',
    iconName: 'location',
  },
  {
    id: 'contact',
    question: 'چطور می‌توانم با مجموعه تماس بگیرم؟',
    answer: 'از طریق دکمه «سفارش تلفنی» در بالای صفحات یا مراجعه به بخش تماس با ما می‌توانید مستقیماً تماس بگیرید.',
    iconName: 'call',
  },
  {
    id: 'phone-order',
    question: 'آیا امکان سفارش تلفنی وجود دارد؟',
    answer: 'بله، سفارش تلفنی روش اصلی ثبت سفارش در فست‌فود حمید است تا غذا با بیشترین سرعت و کیفیت به دست شما برسد.',
    iconName: 'delivery',
  },
];

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

export function formatToman(amount: number): string {
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
}
