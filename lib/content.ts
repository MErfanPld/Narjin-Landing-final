/**
 * لایهٔ یکپارچهٔ محتوای داینامیک لندینگ (v2)
 * ------------------------------------------------
 * منبع حقیقت: API بک‌اند `/landing/content/{page}/` که از مدل PageContent
 * و نقشهٔ `content_map.py` تغذیه می‌شود و از پنل `/manage/` قابل ویرایش است.
 *
 * قرارداد پاسخ API:
 *   { page, version, content: Record<key, value>, sections, fields, seo?, updated_at? }
 *
 * اگر API در دسترس نباشد یا فیلدی خالی باشد، به DEFAULTS همان صفحه fallback می‌شود
 * تا سایت هرگز خالی نماند. SEO (title/description/OG) از همین لایه خوانده می‌شود.
 */

import { apiFetch, LandingEndpoints } from "./narjin-api";

export type ContentValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, unknown>
  | unknown[];

export interface ContentField {
  key: string;
  label?: string;
  type?: string;
  section?: string;
  value?: ContentValue;
}

export interface PageContentResponse {
  page: string;
  version?: number;
  content?: Record<string, ContentValue>;
  sections?: Record<string, Record<string, ContentValue>> | unknown[];
  fields?: ContentField[];
  seo?: { title?: string; description?: string };
  updated_at?: string | null;
}

export type ContentMap = Record<string, ContentValue>;

const REVALIDATE = 30; // ثانیه — تعادل بین تازگی و کش

/** نرمال‌سازی هر سه شکل پاسخ به نگاشت تخت key -> value */
export function normalizeContent(pc: PageContentResponse | null | undefined): ContentMap {
  const out: ContentMap = {};
  if (!pc) return out;

  if (pc.content && typeof pc.content === "object" && !Array.isArray(pc.content)) {
    for (const [k, v] of Object.entries(pc.content)) out[k] = v as ContentValue;
  }

  if (Array.isArray(pc.fields)) {
    for (const f of pc.fields) {
      if (f && typeof f.key === "string") out[f.key] = f.value as ContentValue;
    }
  }

  if (pc.sections && typeof pc.sections === "object" && !Array.isArray(pc.sections)) {
    for (const [sectionKey, sectionVal] of Object.entries(pc.sections as Record<string, unknown>)) {
      if (sectionVal && typeof sectionVal === "object" && !Array.isArray(sectionVal)) {
        for (const [k, v] of Object.entries(sectionVal as Record<string, ContentValue>)) {
          if (k.includes(".")) out[k] = v;
          else if (!(k in out)) out[`${sectionKey}.${k}`] = v;
          else out[k] = v;
        }
      }
    }
  }

  return out;
}

/** خواندن خام یک صفحه از API */
export async function fetchContent(page: string): Promise<PageContentResponse | null> {
  return apiFetch<PageContentResponse>(LandingEndpoints.content(page), {
    revalidate: REVALIDATE,
    timeoutMs: 8000,
  });
}

/** مقدار یک کلید با fallback */
export function getField(map: ContentMap, key: string, fallback: ContentValue = ""): ContentValue {
  const v = map[key];
  if (v === undefined || v === null || v === "") return fallback;
  return v;
}

export function asText(v: ContentValue, fallback = ""): string {
  if (v === undefined || v === null) return fallback;
  if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") return String(v);
  return fallback;
}

export function asBool(v: ContentValue, fallback = false): boolean {
  if (typeof v === "boolean") return v;
  if (v === "true" || v === "1" || v === 1) return true;
  if (v === "false" || v === "0" || v === 0) return false;
  return fallback;
}

export function asNumber(v: ContentValue, fallback = 0): number {
  if (typeof v === "number" && !Number.isNaN(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    if (!Number.isNaN(n)) return n;
  }
  return fallback;
}

/** استخراج آرایه از repeater / JSON */
export function asList<T = Record<string, unknown>>(v: ContentValue, fallback: T[] = []): T[] {
  if (Array.isArray(v)) return v as T[];
  if (typeof v === "string") {
    try {
      const parsed = JSON.parse(v);
      if (Array.isArray(parsed)) return parsed as T[];
    } catch {
      /* ignore */
    }
  }
  return fallback;
}

/** helper کوتاه برای خواندن متن از map با default صفحه */
export function t(map: ContentMap, key: string, fallback = ""): string {
  return asText(getField(map, key, fallback), fallback);
}

export function list<T = Record<string, unknown>>(
  map: ContentMap,
  key: string,
  fallback: T[] = [],
): T[] {
  return asList<T>(getField(map, key, fallback), fallback);
}

// ---------------------------------------------------------------------------
// DEFAULTS — مطابق content_map.py و متن‌های فعلی UI (برای fallback)
// ---------------------------------------------------------------------------

export const DEFAULTS: Record<string, ContentMap> = {
  global: {
    "brand.name": "نارژین",
    "brand.tagline": "مدیریت ساده‌تر نوبت‌ها و مشتریان سالن زیبایی",
    "brand.site_url": "https://narjin.ir",
    "brand.panel_url": "https://panel.narjin.ir",
    "brand.copyright": "© ۱۴۰۵ نارژین — تمامی حقوق محفوظ است.",
    "brand.og_image": "/images/logo-main.png",
    "nav.cta_text": "شروع رایگان ۱۴ روزه",
    "nav.cta_url": "/pricing",
    "contact.phone": "09912146083",
    "contact.email": "support@narjin.ir",
    "contact.whatsapp": "989912146083",
    "contact.instagram": "https://instagram.com/narjin.ir",
    "contact.telegram": "",
    "footer.description":
      "نارژین، نرم‌افزار مدیریت و نوبت‌دهی آنلاین سالن‌ها و آرایشگاه‌های زیبایی.",
  },
  home: {
    "hero.badge": "نسل جدید مدیریت سالن‌ها و آرایشگاه‌های زیبایی ایران",
    "hero.title": "نوبت‌دهی آنلاین و نظم بی‌نقص برای سالن‌ها و آرایشگاه‌های زیبایی لوکس",
    "hero.subtitle":
      "با نارژین، مشتریان شما در کمتر از ۳۰ ثانیه نوبت خود را رزرو می‌کنند، پیامک یادآور خودکار می‌گیرند و شما تمام درآمد و برنامه پرسنل را یکجا مدیریت می‌کنید.",
    "hero.cta_text": "شروع ۱۴ روز تست رایگان",
    "hero.cta_url": "https://panel.narjin.ir",
    "hero.secondary_text": "تماشای معرفی محصول",
    "meta.title": "نرم‌افزار مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی | نارژین",
    "meta.description":
      "با نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین، نوبت‌ها، مشتریان، کارکنان و گزارش‌های مالی سالن و آرایشگاه خود را مدیریت کنید و رزرو آنلاین را ساده‌تر کنید.",
  },
  features: {
    "hero.badge": "۱۵ قابلیت تخصصی",
    "hero.title": "همه ابزارهای مدیریت سالن زیبایی در یک پنل",
    "hero.subtitle":
      "از رزرو آنلاین و پیامک یادآور تا گزارش درآمد و باشگاه مشتریان — همه چیز برای رشد سالن و آرایشگاه شما.",
    "hero.primary_cta_text": "شروع رایگان ۱۴ روزه",
    "hero.primary_cta_url": "https://panel.narjin.ir",
    "hero.secondary_cta_text": "مشاهده تعرفه‌ها",
    "hero.secondary_anchor": "/pricing",
    "meta.title": "امکانات نرم‌افزار مدیریت سالن زیبایی | نارژین",
    "meta.description":
      "۱۵ قابلیت تخصصی مدیریت سالن و آرایشگاه در یک پنل: نوبت‌دهی آنلاین، پیامک یادآور، گزارش مالی، مدیریت پرسنل و باشگاه مشتریان.",
  },
  pricing: {
    "hero.badge": "تعرفه‌های شفاف",
    "hero.title": "پلن مناسب سالن و آرایشگاه خود را انتخاب کنید",
    "hero.subtitle": "از رایگان شروع کنید؛ با رشد سالن ارتقا دهید. بدون هزینه پنهان.",
    "trial_text":
      "۱۴ روز اول کاملاً رایگان است؛ با تمامی ویژگی‌ها و بدون نیاز به کارت بانکی.",
    "trial_link_text": "شروع تست رایگان",
    "trial_link_url": "https://panel.narjin.ir",
    "meta.title": "تعرفه‌ها و پلن‌های نارژین | نرم‌افزار مدیریت سالن زیبایی",
    "meta.description":
      "پلن‌های شفاف و انعطاف‌پذیر نارژین برای سالن‌ها و آرایشگاه‌ها. ۱۴ روز تست رایگان بدون کارت بانکی.",
  },
  about: {
    "hero.badge": "همراه دیجیتال صنعت زیبایی ایران",
    "hero.title": "نارژین برای منظم‌تر شدن کارهای روزانه سالن ساخته شده است",
    "hero.subtitle":
      "هدف ما این است که مدیریت نوبت‌ها و اطلاعات مشتریان ساده‌تر شود تا مدیران سالن زمان بیشتری برای رسیدگی به مشتریان داشته باشند.",
    "hero.cta_text": "شروع رایگان ۱۴ روزه",
    "hero.cta_url": "/pricing",
    "hero.image": "/images/about.png",
    "hero.image_alt": "تیم و بنیان‌گذاران سالن زیبایی و آرایشگاه همکار نارژین",
    "story.eyebrow": "چرا نارژین؟",
    "story.title": "داستان نارژین",
    "story.paragraphs": [
      { text: "مدیریت نوبت‌ها، پاسخ‌گویی به درخواست‌ها و نگهداری اطلاعات مشتریان بخشی از کارهای روزمره هر سالن زیبایی است." },
      { text: "نارژین با تمرکز بر همین نیازها طراحی شده است تا این کارها در فضایی آنلاین و ساده‌تر انجام شوند." },
    ],
    "pillars.title": "سه بخش مهم در مدیریت روزانه سالن",
    "pillars.items": [
      { icon: "calendar_today", title: "مدیریت نوبت‌ها", description: "برنامه نوبت‌ها را منظم‌تر دنبال کنید.", tone: "light" },
      { icon: "link", title: "رزرو آنلاین", description: "مسیر ثبت نوبت را برای مشتریان ساده کنید.", tone: "light" },
      { icon: "people", title: "اطلاعات مشتریان", description: "اطلاعات مشتریان را در یک محل نگهداری کنید.", tone: "dark" },
    ],
    "values.title": "اصول کاری نارژین",
    "values.items": [
      { number: "۱", title: "سادگی", text: "طراحی بی‌تکلف و روان تا تمام اعضای سالن و آرایشگاه بدون نیاز به آموزش پیچیده از آن استفاده کنند." },
      { number: "۲", title: "شفافیت", text: "تعرفه‌های روشن، گزارش‌های مالی دقیق و بدون هیچ هزینه پنهان." },
      { number: "۳", title: "پشتیبانی پاسخ‌گو", text: "تیم پشتیبانی واقعی و ۲۴ ساعته که در تمام روزهای هفته کنار سالن و آرایشگاه شماست." },
      { number: "۴", title: "احترام به داده‌ها", text: "لیست مشتریان و اطلاعات مالی سالن و آرایشگاه شما کاملاً محرمانه و منحصراً متعلق به شماست." },
    ],
    "steps.title": "نارژین چگونه در ۳ گام راه‌اندازی می‌شود؟",
    "steps.items": [
      { number: "۱", title: "ثبت‌نام و تعریف خدمات", text: "در کمتر از ۳ دقیقه نام سالن و آرایشگاه، خدمات و متخصصان خود را ثبت کنید." },
      { number: "۲", title: "اشتراک لینک رزرو آنلاین", text: "لینک اختصاصی narjin.ir خود را در بیو اینستاگرام و واتساپ قرار دهید." },
      { number: "۳", title: "مدیریت خودکار و رشد", text: "نوبت‌ها خودکار ثبت می‌شوند، پیامک‌ها ارسال می‌شوند و گزارش‌ها آماده است." },
    ],
    "cta.title": "آماده شروع یک فصل منظم در سالن و آرایشگاه خود هستید؟",
    "cta.button_text": "ساخت سالن و آرایشگاه من (رایگان)",
    "cta.button_url": "/pricing",
    "meta.title": "درباره نارژین | نرم‌افزار مدیریت و نوبت‌دهی آنلاین سالن زیبایی و آرایشگاه",
    "meta.description":
      "با نارژین و داستان شکل‌گیری آن آشنا شوید؛ نرم‌افزار فارسی رزرو آنلاین، مدیریت مشتری و گزارش مالی سالن‌ها و آرایشگاه‌های زیبایی.",
  },
  blog: {
    "hero.eyebrow": "مجله و آموزش‌ها",
    "hero.title": "آموزش مدیریت سالن زیبایی",
    "hero.subtitle":
      "راهنماهای کاربردی برای مدیریت نوبت‌ها، ارتباط با مشتریان و بهبود تجربه رزرو در سالن زیبایی.",
    "labels.featured": "مقاله ویژه",
    "labels.author": "نارژین",
    "labels.author_initial": "ن",
    "labels.reading_time_suffix": "دقیقه مطالعه",
    "labels.latest_title": "جدیدترین آموزش‌های مدیریت سالن زیبایی",
    "labels.load_more": "مشاهده مطالب بیشتر",
    "labels.loading_more": "در حال بارگذاری...",
    "labels.untitled": "بدون عنوان",
    "labels.empty_title": "مقاله‌ای با این مشخصات یافت نشد",
    "labels.empty_text": "به زودی آموزش‌های جدید منتشر خواهد شد.",
    "labels.error_title": "امکان بارگذاری مقاله‌ها وجود ندارد",
    "labels.error_text": "دریافت فهرست مقالات با مشکل مواجه شد. لطفاً دوباره تلاش کنید.",
    "labels.retry": "تلاش مجدد",
    "labels.cover_alt_prefix": "مقاله نارژین",
    "labels.per_page": 6,
    "labels.load_more_step": 3,
    "blog_post.cta.title": "مدیریت سالن خود را با نارژین ساده‌تر کنید",
    "blog_post.cta.button_text": "شروع رایگان ۱۴ روزه",
    "blog_post.cta.button_url": "/pricing",
    "blog_post.author.name": "نارژین",
    "blog_post.related_title": "مطالب مرتبط",
    "meta.title": "آموزش‌ها و مجلهٔ نارژین | مدیریت سالن زیبایی",
    "meta.description":
      "راهکارهای عملی برای مدیریت و رشد سالن‌های زیبایی؛ آموزش نوبت‌دهی، ارتباط با مشتری و افزایش درآمد.",
  },
  legal: {
    "privacy.title": "سیاست حفظ حریم خصوصی نارژین",
    "privacy.breadcrumb_label": "حریم خصوصی",
    "privacy.last_updated": "۱۰ آذر ۱۴۰۵",
    "privacy.intro": "در نارژین، حفاظت از اطلاعات کاربران اولویت ماست.",
    "privacy.toc_title": "فهرست بخش‌ها",
    "privacy.contact_email": "info@narjin.ir",
    "privacy.contact_phone": "09912146083",
    "privacy.back_to_top": "بازگشت به بالا",
    "privacy.meta_title": "سیاست حریم خصوصی | نارژین",
    "privacy.meta_description":
      "سیاست حریم خصوصی نارژین درباره جمع‌آوری، استفاده، نگهداری و حفاظت از اطلاعات کاربران و مشتریان سالن‌ها و آرایشگاه‌های زیبایی.",
    "terms.title": "قوانین و شرایط استفاده از نارژین",
    "terms.breadcrumb_label": "قوانین و مقررات",
    "terms.last_updated": "۱۰ آذر ۱۴۰۵",
    "terms.intro": "با استفاده از سرویس نارژین، این شرایط را می‌پذیرید.",
    "terms.toc_title": "فهرست بخش‌ها",
    "terms.meta_title": "قوانین و مقررات | نارژین",
    "terms.meta_description":
      "قوانین و شرایط استفاده از نرم‌افزار مدیریت و نوبت‌دهی آنلاین نارژین برای سالن‌ها و آرایشگاه‌های زیبایی.",
  },
  seo: {},
  ui: {
    "common.loading": "در حال بارگذاری…",
    "common.retry": "تلاش مجدد",
    "breadcrumb.home": "خانه",
    "nav.open_menu": "باز کردن منو",
    "nav.close_menu": "بستن منو",
  },
};

/** ادغام defaults با دادهٔ API (API اولویت دارد) */
export function mergeWithDefaults(page: string, apiMap: ContentMap): ContentMap {
  const base = DEFAULTS[page] ?? {};
  return { ...base, ...apiMap };
}

export interface ResolvedPage {
  page: string;
  map: ContentMap;
  seo: { title: string; description: string };
  updatedAt: string | null;
  fromApi: boolean;
}

/**
 * خواندن کامل یک صفحه با fallback به defaults.
 * برای SEO از کلیدهای meta.title / meta.description یا seo.title استفاده می‌کند.
 */
export async function getPageContent(page: string): Promise<ResolvedPage> {
  const raw = await fetchContent(page);
  const apiMap = normalizeContent(raw);
  const map = mergeWithDefaults(page, apiMap);

  const defTitle = asText(DEFAULTS[page]?.["meta.title"], "");
  const defDesc = asText(DEFAULTS[page]?.["meta.description"], "");

  const title =
    asText(raw?.seo?.title) ||
    t(map, "meta.title") ||
    t(map, `${page}.meta_title`) ||
    defTitle;
  const description =
    asText(raw?.seo?.description) ||
    t(map, "meta.description") ||
    t(map, `${page}.meta_description`) ||
    defDesc;

  return {
    page,
    map,
    seo: { title, description },
    updatedAt: raw?.updated_at ?? null,
    fromApi: !!raw && Object.keys(apiMap).length > 0,
  };
}

/** چند صفحه را موازی بخوان */
export async function getPagesContent(pages: string[]): Promise<Record<string, ResolvedPage>> {
  const results = await Promise.all(pages.map((p) => getPageContent(p)));
  const out: Record<string, ResolvedPage> = {};
  results.forEach((r) => {
    out[r.page] = r;
  });
  return out;
}

/** Metadata آماده برای generateMetadata صفحات */
export function pageMetadata(
  resolved: ResolvedPage,
  opts: {
    canonical: string;
    keywords?: string[];
    ogImage?: string;
    siteName?: string;
  },
) {
  const title = resolved.seo.title;
  const description = resolved.seo.description;
  const ogImage = opts.ogImage || "/images/logo-main.png";
  return {
    alternates: { canonical: opts.canonical },
    title,
    description,
    keywords: opts.keywords,
    robots: "index, follow" as const,
    openGraph: {
      title,
      description,
      type: "website" as const,
      locale: "fa_IR",
      url: `https://narjin.ir${opts.canonical === "/" ? "/" : opts.canonical}`,
      siteName: opts.siteName || "نارژین",
      images: [{ url: ogImage, width: 1280, height: 1280, alt: "لوگوی نارژین" }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}
