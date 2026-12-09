// محتوای پویای لندینگ: از API نارژین (پنل مدیریت ← «سایت لندینگ») خوانده می‌شود.
// اگر API در دسترس نبود، مقادیر پیش‌فرض همین فایل نمایش داده می‌شود.

export interface SiteSettings {
  hero_badge: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_text: string;
  hero_cta_url: string;
  hero_secondary_text: string;
  video_title: string;
  video_embed_url: string;
  features_title: string;
  comparison_title: string;
  comparison_without_title: string;
  comparison_with_title: string;
  testimonials_title: string;
  pricing_title: string;
  pricing_trial_text: string;
  faq_title: string;
  contact_title: string;
  contact_subtitle: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  telegram: string;
  footer_description: string;
  meta_title: string;
  meta_description: string;
}

export interface SiteContent {
  settings: SiteSettings;
  chips: { title: string; icon: string }[];
  features: { title: string; description: string; icon: string }[];
  comparison: { without: string[]; with: string[] };
  testimonials: { name: string; role: string; text: string; avatar: string | null }[];
  faqs: { question: string; answer: string }[];
  hero_video: { video: string | null; poster: string | null };
}

export const DEFAULT_SITE: SiteContent = {
  settings: {
    hero_badge: "نسل جدید مدیریت سالن‌ها و آرایشگاه‌های زیبایی ایران",
    hero_title: "نوبت‌دهی آنلاین و نظم بی‌نقص برای سالن‌ها و آرایشگاه‌های زیبایی لوکس",
    hero_subtitle:
      "با نارژین، مشتریان شما در کمتر از ۳۰ ثانیه نوبت خود را رزرو می‌کنند، پیامک یادآور خودکار می‌گیرند و شما تمام درآمد و برنامه پرسنل را یکجا مدیریت می‌کنید.",
    hero_cta_text: "شروع ۱۴ روز تست رایگان",
    hero_cta_url: "https://panel.narjin.ir",
    hero_secondary_text: "تماشای معرفی محصول",
    video_title: "ببینید نارژین چگونه روز کاری سالن و آرایشگاه شما را متحول می‌کند",
    video_embed_url: "https://www.aparat.com/video/video/embed/videohash/nelxg17/vt/frame",
    features_title: "پایان سه چالش همیشگی در مدیریت سالن‌ها و آرایشگاه‌های زیبایی",
    comparison_title: "تفاوت یک سالن و آرایشگاه سنتی با سالن و آرایشگاهی که هوشمند مدیریت می‌شود",
    comparison_without_title: "بدون نارژین",
    comparison_with_title: "با نارژین",
    testimonials_title: "صدای سالن‌داران و آرایشگاه‌داران همراه نارژین",
    pricing_title: "پلن مناسب سالن و آرایشگاه خود را انتخاب کنید",
    pricing_trial_text: "۱۴ روز اول کاملاً رایگان است؛ با تمامی ویژگی‌ها و بدون نیاز به کارت بانکی.",
    faq_title: "سوالات متداول",
    contact_title: "آماده پاسخ‌گویی به شما هستیم",
    contact_subtitle:
      "برای دریافت مشاوره راه‌اندازی، دموی اختصاصی یا پرسش درباره تعرفه‌ها، با تیم پشتیبانی ۲۴ ساعته نارژین در ارتباط باشید.",
    phone: "09912146083",
    whatsapp: "989912146083",
    email: "info@narjin.ir",
    instagram: "https://instagram.com/narjin",
    telegram: "https://t.me/narjin",
    footer_description:
      "پلتفرم جامع مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی آنلاین در ایران؛ طراحی‌شده برای آرامش مدیران، نظم پرسنل و تجربه لوکس مشتریان.",
    meta_title: "نرم‌افزار مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی | نارژین",
    meta_description:
      "با نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین، نوبت‌ها، مشتریان، کارکنان و گزارش‌های مالی سالن و آرایشگاه خود را مدیریت کنید و رزرو آنلاین را ساده‌تر کنید.",
  },
  chips: [
    ["access_time", "رزرو آنلاین ۲۴ ساعته"], ["link", "لینک اختصاصی رزرو"], ["calendar", "تقویم هوشمند نوبت‌ها"],
    ["groups", "مدیریت کارکنان"], ["content_cut", "مدیریت خدمات سالن و آرایشگاه"], ["storefront", "مدیریت اطلاعات سالن و آرایشگاه"],
    ["bar_chart", "گزارش درآمد سالن و آرایشگاه"], ["trending_up", "تحلیل خدمات پرفروش"], ["assessment", "گزارش عملکرد کارکنان"],
    ["folder", "پرونده اختصاصی مشتریان"], ["history", "تاریخچه مراجعات"], ["search", "جستجوی سریع مشتریان"],
    ["sms", "پیامک یادآوری خودکار"], ["loyalty", "باشگاه مشتریان"], ["cake", "پیام تبریک تولد"],
  ].map(([icon, title]) => ({ icon, title })),
  features: [
    {
      icon: "notifications_active",
      title: "نوبت‌های فراموش‌شده",
      description:
        "کنسلی‌های لحظه آخری و فراموشی قرارها، زمان طلایی متخصصان شما را هدر می‌دهد. نارژین ۲۴ ساعت و ۲ ساعت قبل از هر نوبت، پیامک یادآور خودکار با نام سالن و آرایشگاه شما ارسال می‌کند.",
    },
    {
      icon: "phone_disabled",
      title: "تماس‌های تلفنی بی‌پایان",
      description:
        "به جای پاسخ‌گویی مداوم به تماس‌های «ساعت چند وقت دارید؟»، لینک اختصاصی رزرو آنلاین سالن و آرایشگاه خود را در بیو اینستاگرام و واتساپ قرار دهید تا مشتریان خودشان نوبت بگیرند.",
    },
    {
      icon: "insights",
      title: "مدیریت درآمد و زمان",
      description:
        "دیگر نیازی به دفتر کاغذی و ماشین‌حساب در پایان شب نیست. سهم هر پرسنل، پرفروش‌ترین خدمات و درآمد خالص روزانه و ماهانه را در یک نگاه ببینید.",
    },
  ],
  comparison: {
    without: [
      "ثبت دستی نوبت‌ها در دفتر و پیام‌رسان‌ها",
      "فراموشی قرارهای مشتریان و صندلی‌های خالی",
      "سردرگمی در برنامه پرسنل و تداخل نوبت‌ها",
      "نبود گزارش دقیق عملکرد و درآمد واقعی",
    ],
    with: [
      "نوبت‌دهی آنلاین ۲۴ ساعته بدون نیاز به تماس",
      "مدیریت منظم مشتریان با پیامک یادآور خودکار",
      "برنامه‌ریزی یکپارچه پرسنل بدون کوچک‌ترین تداخل",
      "گزارش‌های شفاف و کاربردی درآمد و پورسانت",
    ],
  },
  testimonials: [
    {
      name: "سارا بهرامی",
      role: "سالن زیبایی و آرایشگاه روژا • تهران",
      text: "از وقتی لینک نوبت‌دهی نارژین را در اینستاگرام گذاشتیم، حجم تماس‌های تکراری نصف شد و مشتریان خیلی راحت‌تر نوبت می‌گیرند.",
      avatar: null,
    },
    {
      name: "نیلوفر رضایی",
      role: "استودیو موی نیلوفر • شیراز",
      text: "یادآور پیامکی خودکار باعث شد نوبت‌های کنسلی لحظه آخری ما تقریباً به صفر برسد. بهترین تصمیمی بود که برای سالن و آرایشگاه گرفتیم.",
      avatar: null,
    },
    {
      name: "پریسا اکبری",
      role: "کلینیک پوست و زیبایی آوا • اصفهان",
      text: "محاسبه پورسانت ۱۲ پرسنل قبلاً ساعت‌ها وقتم را می‌گرفت. الان با یک کلیک تمام گزارش‌های مالی و سهم هر متخصص آماده است.",
      avatar: null,
    },
    {
      name: "مریم جلالی",
      role: "خانه زیبایی مریم • مشهد",
      text: "ظاهر شیک صفحه رزرو آنلاین نارژین دقیقاً حس لوکس بودن برند سالن و آرایشگاه ما را به مشتری منتقل می‌کند.",
      avatar: null,
    },
  ],
  faqs: [
    {
      question: "آیا برای استفاده از نارژین نیاز به نصب نرم‌افزار داریم؟",
      answer: "خیر، نارژین کاملاً تحت وب است و روی موبایل، تبلت و کامپیوتر بدون نیاز به نصب اجرا می‌شود.",
    },
    {
      question: "مشتریان چگونه نوبت آنلاین رزرو می‌کنند؟",
      answer:
        "کافی است لینک اختصاصی سالن و آرایشگاه خود را در اینستاگرام یا واتساپ قرار دهید تا مشتریان خدمت، متخصص و ساعت دلخواهشان را انتخاب کنند.",
    },
    {
      question: "آیا پیامک‌های یادآور به صورت خودکار ارسال می‌شوند؟",
      answer:
        "بله، بلافاصله پس از ثبت نوبت و همچنین در زمان‌های قابل تنظیم پیش از مراجعه، پیامک یادآور به مشتری ارسال می‌شود.",
    },
    {
      question: "امکان تعریف چند پرسنل با ساعت‌های کاری متفاوت وجود دارد؟",
      answer:
        "بله، هر متخصص تقویم، خدمات و روزهای کاری مستقل خود را دارد و مشتریان تنها زمان‌های آزاد همان متخصص را می‌بینند.",
    },
    {
      question: "پس از پایان ۱۴ روز تست رایگان چه اتفاقی می‌افتد؟",
      answer: "هیچ هزینه خودکاری کسر نمی‌شود؛ در صورت رضایت می‌توانید پلن مناسب سالن و آرایشگاه خود را انتخاب و فعال کنید.",
    },
    {
      question: "امنیت و محرمانگی اطلاعات مشتریان چگونه تضمین می‌شود؟",
      answer:
        "تمامی داده‌های سالن و آرایشگاه شما با پروتکل‌های رمزنگاری‌شده نگهداری شده و هیچ‌کس جز مدیر سالن و آرایشگاه شما به لیست مشتریان دسترسی ندارد.",
    },
  ],
  hero_video: { video: null, poster: null },
};

const UPSTREAM = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/site/`;

/** فقط روی سرور استفاده شود. در صورت خطا، مقادیر پیش‌فرض برمی‌گردد. */
export async function getSite(): Promise<SiteContent> {
  try {
    const res = await fetch(UPSTREAM, {
      headers: { accept: "application/json" },
      next: { revalidate: 30 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return DEFAULT_SITE;
    const d = (await res.json()) as Partial<SiteContent>;
    return {
      settings: { ...DEFAULT_SITE.settings, ...(d.settings ?? {}) },
      chips: d.chips ?? DEFAULT_SITE.chips,
      features: d.features ?? DEFAULT_SITE.features,
      comparison: d.comparison ?? DEFAULT_SITE.comparison,
      testimonials: d.testimonials ?? DEFAULT_SITE.testimonials,
      faqs: d.faqs ?? DEFAULT_SITE.faqs,
      hero_video: d.hero_video ?? DEFAULT_SITE.hero_video,
    };
  } catch {
    return DEFAULT_SITE;
  }
}

/** شمارهٔ موبایل را به نمایش فارسی (اعداد فارسی) تبدیل می‌کند. */
export function toFaDigits(s: string): string {
  return s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
