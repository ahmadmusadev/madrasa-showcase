export interface DemoRoleLink {
  key: 'mohtamim' | 'teacher';
  title: string;
  badge: string;
  description: string;
  url: string;
  btnLabel: string;
  relatedTabPath: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  studentLimitText: string;
  monthlyPrice: number;
  annualPrice: number;
  isFree?: boolean;
  isPopular?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface PricingExtra {
  title: string;
  rate: string;
  detail: string;
}

export interface DiscountOffer {
  title: string;
  badge: string;
  description: string;
}

export interface SiteConfig {
  nameUr: string;
  taglineUr: string;
  currency: string;
  demoBaseUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  formEndpointUrl: string;
  whatsappContact: string;
  demoRoles: DemoRoleLink[];
  pricingTiers: PricingTier[];
  pricingExtras: PricingExtra[];
  discountOffers: DiscountOffer[];
}

/**
 * مرکزی ترتیبات برائے تعارفی ویب سائٹ۔
 */
export const siteConfig: SiteConfig = {
  nameUr: 'جامعہ حفظ منیجر',
  taglineUr: 'مدارسِ دینیہ اور شعبہِ حفظ و ناظرہ کا مکمل تعلیمی و انتظامی سافٹ ویئر',
  currency: 'روپے',
  demoBaseUrl: '/madrasa-showcase/live-demo',
  supabaseUrl: 'https://uwjcdxbtelzmajwydeib.supabase.co',
  supabaseAnonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3amNkeGJ0ZWx6bWFqd3lkZWliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MTA2ODgsImV4cCI6MjExMTA4NjY4OH0.3TbZvNW4q21ZATuVteKjyYzjNHw4Rt-0owjMmmKvdNY',
  formEndpointUrl: '',
  whatsappContact: '923179653496',
  demoRoles: [
    {
      key: 'mohtamim',
      title: 'مہتمم (ایڈمن)',
      badge: 'ادارہ جاتی انتظام',
      description:
        'مہتمم کی جگہ پر پورے مدرسے کے درجات، طلباء کے داخلہ جات، فیس ریکارڈ، حاضری، جائزہ جات، امتحانات، اسٹاف، تنخواہ (پے رول) اور یاددہانیوں کا عملی مشاہدہ کریں۔',
      url: '/madrasa-showcase/live-demo/#/login?role=mohtamim',
      btnLabel: 'مہتمم ڈیمو کھولیں',
      relatedTabPath: '/tabs/dashboard'
    },
    {
      key: 'teacher',
      title: 'استاد (معلم)',
      badge: 'تعلیمی و کلاسی عمل',
      description:
        'استاد کی جگہ پر رہتے ہوئے روزانہ حاضری، سبق و سبقی و منزل، ماہانہ جائزہ جات، امتحانی مقدارِ خواندگی اور طلباء کے تعلیمی ریکارڈز کا عملی جائزہ لیں۔',
      url: '/madrasa-showcase/live-demo/#/login?role=teacher',
      btnLabel: 'استاد ڈیمو کھولیں',
      relatedTabPath: '/tabs/attendance'
    }
  ],
  pricingTiers: [
    {
      id: 'maktab-free',
      name: 'ابتدائی / مکتب پلان',
      badge: 'مفت پلان',
      studentLimitText: '1 تا 50 طلباء',
      monthlyPrice: 0,
      annualPrice: 0,
      isFree: true,
      description:
        'چھوٹے مکاتب اور محلہ مساجد کے حلقہ ہائے حفظ و ناظرہ کے لیے مفت پیکیج تاکہ ریکارڈ کا منظم آغاز ہو سکے۔',
      features: [
        '1 مدرسہ / حلقہ',
        'طلباء کے مکمل داخلہ فارمز اور تعلیمی کوائف',
        'روزانہ کلاسی حاضری اور غیر حاضری کی تفصیل',
        'روزانہ سبق، سبقی، منزل اور ماہانہ جائزہ',
        'مرکزی تصویری ڈیش بورڈ اور شماریات'
      ],
      ctaLabel: 'مفت رجسٹریشن کی درخواست کریں'
    },
    {
      id: 'standard-madrasa',
      name: 'معیاری مدرسہ پلان',
      badge: 'سب سے مقبول',
      studentLimitText: '51 تا 150 طلباء',
      monthlyPrice: 1500,
      annualPrice: 15000,
      isPopular: true,
      description:
        'متوسط اور باقاعدہ مدارس کے لیے تمام انتظامی، تعلیمی اور مالیاتی ماڈیولز پر مشتمل مکمل پیکیج۔',
      features: [
        'تمام 13 ٹیبز اور سہولیات تک مکمل رسائی',
        'ماہانہ فیس کارڈز، بقایا جات اور رسیدوں کی خودکار تیاری',
        'ششماہی و سالانہ امتحانی نظام اور رزلٹ کارڈز',
        'اساتذہ و ملازمین کی حاضری اور تنخواہ (پے رول)',
        'یومیہ و ماہانہ تعلیمی یاددہانیاں اور نوٹس بورڈ',
        'A4 بلیک اینڈ وائٹ پرنٹنگ اور ایکسل ایکسپورٹ'
      ],
      ctaLabel: 'معیاری پلان منتخب کریں'
    },
    {
      id: 'large-jamia',
      name: 'بڑا جامعہ پلان',
      badge: 'وسیع ادارہ',
      studentLimitText: '151 تا 300 طلباء',
      monthlyPrice: 2500,
      annualPrice: 25000,
      description:
        'بڑے تعلیمی اداروں اور جامعات کے لیے جہاں متعدد شعبہ جات اور اساتذہ کی بڑی تعداد فعال ہوتی ہے۔',
      features: [
        'تمام 13 ٹیبز اور لامحدود کلاسی درجات',
        'لامحدود اساتذہ اور عملے کے الگ لاگ ان اکاؤنٹس',
        'جامع سالانہ رپورٹیں اور تفصیلی تجزیاتی گراف',
        'آن لائن کلاؤڈ ریکارڈ اور کردار کے مطابق رسائی',
        'ترجیحی تکنیکی معاونت اور واٹس ایپ سپورٹ'
      ],
      ctaLabel: 'بڑا جامعہ پلان منتخب کریں'
    },
    {
      id: 'super-admin-network',
      name: 'سپر ایڈمن (ملٹی برانچ نیٹ ورک)',
      badge: 'مرکزی تنظیم و وفاق',
      studentLimitText: '3 تا 5 شاخیں (بیک وقت)',
      monthlyPrice: 10000,
      annualPrice: 100000,
      description:
        'مرکزی تنظیموں، ٹرسٹ اور جامعہ کی متعدد شاخوں کے لیے جہاں مرکزی سطح سے نگرانی مطلوب ہو۔',
      features: [
        'مرکزی سپر ایڈمن ڈیش بورڈ برائے تمام برانچز',
        'نئی شاخیں خود شامل کرنے اور مہتمم حضرات بنانے کا اختیار',
        'شاخوں کو فوری معطل، فعال یا حذف کرنے کا مکمل کنٹرول',
        'تمام شاخوں کے طلباء، فیسوں اور نتائج کا تقابلی جائزہ',
        'ہر شاخ کے اندر آزادانہ 13 ٹیبز اور عملہ',
        'مخصوص اکاؤنٹ مینیجر اور براہِ راست وی آئی پی رہنمائی'
      ],
      ctaLabel: 'سپر ایڈمن نیٹ ورک پلان حاصل کریں'
    }
  ],
  pricingExtras: [
    {
      title: '300 سے زائد طلباء کے لیے',
      rate: 'رابطہ کریں',
      detail: 'اگر آپ کے مدرسے میں 300 سے زائد طلباء ہوں تو حسبِ ضرورت پلان کے لیے رابطہ کریں۔'
    },
    {
      title: 'ملٹی برانچ میں اضافی شاخ کا اضافہ',
      rate: '1,500 روپے ماہانہ / فی اضافی شاخ',
      detail: 'سپر ایڈمن نیٹ ورک میں 5 شاخوں کے بعد ہر مزید نئی شاخ شامل کرنے پر 1,500 روپے ماہانہ لاگو ہوگا۔'
    }
  ],
  discountOffers: [
    {
      title: 'سالانہ یکمشت ادائیگی پر 2 ماہ کی فیس مفت',
      badge: '17% سالانہ بچت',
      description:
        'اگر آپ کا ادارہ سالانہ بنیاد پر یکمشت ادائیگی کرے تو آپ کو 12 ماہ کے لیے سروس 10 ماہ کی فیس میں فراہم کی جائے گی۔'
    },
    {
      title: 'شعبان و شووال کی داخلہ رعایتی پیشکش',
      badge: 'موسمی رعایت',
      description:
        'نئے تعلیمی سال کے آغاز پر 6 ماہ کی پیشگی ادائیگی پر 15% کی خصوصی رعایت حاصل کی جا سکتی ہے۔'
    },
    {
      title: 'مستحقین اور غیر معاون مدارس کے لیے خصوصی گرانٹ',
      badge: 'تعاون فی سبیل اللہ',
      description:
        'وہ مدارس اور مکاتب جو کلیتاً مستحق اور یتیم بچوں کے لیے مفت چل رہے ہیں اور مالی مشکلات کا شکار ہیں، وہ خصوصی درخواست کے ذریعے فیس میں رعایت یا مکمل استثناء حاصل کر سکتے ہیں۔'
    }
  ]
};

/**
 * بیس پاتھ کے مطابق محفوظ اندرونی ربط تیار کرتا ہے۔
 */
export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
