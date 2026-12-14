<<<<<<< HEAD
import { Metadata } from "next";
import Link from "next/link";
import { getSite, toFaDigits } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "درباره نارژین | نرم‌افزار مدیریت و نوبت‌دهی آنلاین سالن زیبایی و آرایشگاه",
  description:
    "با نارژین و داستان شکل‌گیری آن آشنا شوید؛ نرم‌افزار فارسی رزرو آنلاین، مدیریت مشتری و گزارش مالی سالن‌ها و آرایشگاه‌های زیبایی.",
};

const values = [
  {
    n: "۱",
    title: "سادگی",
    text: "طراحی بی‌تکلف و روان تا تمام اعضای سالن و آرایشگاه بدون نیاز به آموزش پیچیده از آن استفاده کنند.",
  },
  {
    n: "۲",
    title: "شفافیت",
    text: "تعرفه‌های روشن، گزارش‌های مالی دقیق و بدون هیچ هزینه پنهان.",
  },
  {
    n: "۳",
    title: "پشتیبانی پاسخ‌گو",
    text: "تیم پشتیبانی واقعی و ۲۴ ساعته که در تمام روزهای هفته کنار سالن و آرایشگاه شماست.",
  },
  {
    n: "۴",
    title: "احترام به داده‌ها",
    text: "لیست مشتریان و اطلاعات مالی سالن و آرایشگاه شما کاملاً محرمانه و منحصراً متعلق به شماست.",
  },
];

const steps = [
  {
    n: "۱",
    title: "ثبت‌نام و تعریف خدمات",
    text: "در کمتر از ۳ دقیقه نام سالن و آرایشگاه، خدمات و متخصصان خود را ثبت کنید.",
  },
  {
    n: "۲",
    title: "اشتراک لینک رزرو آنلاین",
    text: "لینک اختصاصی narjin.ir خود را در بیو اینستاگرام و واتساپ قرار دهید.",
  },
  {
    n: "۳",
    title: "مدیریت خودکار و رشد",
    text: "نوبت‌ها خودکار ثبت می‌شوند، پیامک‌ها ارسال می‌شوند و گزارش‌ها آماده است.",
  },
];

export default async function AboutPage() {
  const { settings } = await getSite();
  const phone = settings.phone ? toFaDigits(settings.phone) : "۰۲۱-۹۱۰۹۴۸۲۰";
  const email = settings.email || "support@narjin.ir";
=======
import Link from "next/link";
import { getPage, arr, txt, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";
import { toFaDigits } from "@/lib/site";

// همهٔ متن‌ها و تصاویر از API v2 (پنل ادمین) می‌آیند؛ هر ۱۰ ثانیه تازه می‌شود.
export const revalidate = 10;

type Pillar = { icon?: string; tone?: string; title?: string; description?: string };
type Value = { number?: string; title?: string; text?: string };
type Step = { title?: string; text?: string };

const faNums = ["۱", "۲", "۳", "۴"];

export default async function AboutPage() {
  const [about, global] = await Promise.all([getPage("about"), getPage("global")]);
  const phone = txt(global, "contact.phone");
  const email = txt(global, "contact.email");
  const pillars = arr<Pillar>(about, "pillars.items");
  const values = arr<Value>(about, "values.items");
  const steps = arr<Step>(about, "steps.items");
  const paragraphs = arr<{ text?: string }>(about, "story.paragraphs");
  const heroImage = txt(about, "hero.image");
>>>>>>> origin/main

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* ABOUT HERO */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
            <span className="rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
<<<<<<< HEAD
              همراه دیجیتال صنعت زیبایی ایران
            </span>
            <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
              نارژین متولد شد تا آرامش را به سالن‌ها و آرایشگاه‌های زیبایی برگرداند
            </h1>
            <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
              ما باور داریم مدیران و متخصصان زیبایی باید زمان خود را صرف هنر و رضایت مشتریان کنند،
              نه درگیر دفترهای کاغذی، تماس‌های تکراری و محاسبات دستی.
            </p>
            <Link
              href="/pricing"
              className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
            >
              ساخت سالن و آرایشگاه من (رایگان)
=======
              {txt(about, "hero.badge")}
            </span>
            <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
              {txt(about, "hero.title")}
            </h1>
            <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
              {txt(about, "hero.subtitle")}
            </p>
            <Link
              href={txt(about, "hero.cta_url", "/pricing")}
              className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
            >
              {txt(about, "hero.cta_text")}
>>>>>>> origin/main
            </Link>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-[32px] overflow-hidden border border-accent/40 shadow-2xl aspect-[16/10]">
<<<<<<< HEAD
              <img
                src="/images/about.png"
                alt="تیم و بنیان‌گذاران سالن زیبایی و آرایشگاه همکار نارژین"
                className="w-full h-full object-cover"
              />
=======
              {heroImage && (
                <img
                  src={heroImage}
                  alt={txt(about, "hero.image_alt")}
                  className="w-full h-full object-cover"
                />
              )}
>>>>>>> origin/main
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
<<<<<<< HEAD
            <span className="font-label text-label-md text-primary">شروع یک تحول</span>
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
              داستان نارژین
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5 font-body text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            <p>
              نارژین از دل گفت‌وگو با ده‌ها مدیر سالن زیبایی و آرایشگاه در تهران، شیراز، اصفهان و مشهد شکل
              گرفت؛ سالن‌ها و آرایشگاه‌هایی که با وجود کیفیت بالای خدمات، به دلیل روش‌های سنتی ثبت نوبت در دفتر و
              پیام‌رسان‌ها، روزانه ده‌ها تماس بی‌پاسخ و نوبت فراموش‌شده داشتند.
            </p>
            <p>
              تیم مهندسی و طراحی ما با ترکیب سادگی کاربری و دقت نرم‌افزارهای مدرن، پلتفرمی بومی و
              کاملاً راست‌به‌چپ ساخت تا هر سالن و آرایشگاه در کمتر از ۵ دقیقه صاحب سیستم رزرواسیون و مدیریت
              حرفه‌ای شود.
            </p>
=======
            <span className="font-label text-label-md text-primary">{txt(about, "story.eyebrow")}</span>
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
              {txt(about, "story.title")}
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5 font-body text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>{p.text}</p>
            ))}
>>>>>>> origin/main
          </div>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
<<<<<<< HEAD
              سه ستون اصلی پلتفرم نارژین
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  calendar_today
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">تقویم هوشمند</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                نمای روزانه و هفتگی تمام متخصصان با نمایش لحظه‌ای نوبت‌های آنلاین و حضوری.
              </p>
            </div>
            <div className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  people
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">باشگاه مشتریان</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                پرونده کامل سوابق، فرمول‌های تخصصی و ارسال پیامک‌های مناسبتی و یادآور.
              </p>
            </div>
            <div className="rounded-[24px] bg-deep-forest text-on-deep-forest border border-accent/40 p-6 sm:p-7 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-mint text-on-mint flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  bar_chart
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-mint">گزارش‌های دقیق</h3>
              <p className="font-body text-body-sm text-soft-mint/90">
                محاسبه شفاف درآمد روزانه، خدمات پرفروش و پورسانت دقیق هر پرسنل.
              </p>
            </div>
=======
              {txt(about, "pillars.title")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {pillars.map((pillar, i) => {
              const dark = pillar.tone === "dark";
              return (
                <div
                  key={`${pillar.title}-${i}`}
                  className={
                    dark
                      ? "rounded-[24px] bg-deep-forest text-on-deep-forest border border-accent/40 p-6 sm:p-7 flex flex-col gap-4"
                      : "rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-4"
                  }
                >
                  <div
                    className={
                      "w-12 h-12 rounded-full flex items-center justify-center " +
                      (dark ? "bg-mint text-on-mint" : "bg-primary text-on-primary")
                    }
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3
                    className={
                      "font-headline text-headline-sm " +
                      (dark ? "text-mint" : "text-on-surface")
                    }
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={
                      "font-body text-body-sm " +
                      (dark ? "text-soft-mint/90" : "text-on-surface-variant")
                    }
                  >
                    {pillar.description}
                  </p>
                </div>
              );
            })}
>>>>>>> origin/main
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-off-white text-on-off-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
<<<<<<< HEAD
            ارزش‌های بنیادین ما
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {values.map((v) => (
              <div
                key={v.n}
                className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-3"
              >
                <span className="font-headline text-headline-sm text-primary">
                  {v.n}. {v.title}
=======
            {txt(about, "values.title")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {values.map((v, i) => (
              <div
                key={`${v.title}-${i}`}
                className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-3"
              >
                <span className="font-headline text-headline-sm text-primary">
                  {v.number || faNums[i] || i + 1}. {v.title}
>>>>>>> origin/main
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
<<<<<<< HEAD
            نارژین چگونه در ۳ گام راه‌اندازی می‌شود؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((s) => (
              <div key={s.n} className="flex flex-col gap-3">
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-headline-sm flex items-center justify-center tabular-nums">
                  {s.n}
=======
            {txt(about, "steps.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((s, i) => (
              <div key={`${s.title}-${i}`} className="flex flex-col gap-3">
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-headline-sm flex items-center justify-center tabular-nums">
                  {faNums[i] || i + 1}
>>>>>>> origin/main
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">{s.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest py-16 sm:py-24 text-center">
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 sm:gap-6">
          <h2 className="font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest text-balance">
<<<<<<< HEAD
            آماده شروع یک فصل منظم در سالن و آرایشگاه خود هستید؟
          </h2>
          <Link
            href="/pricing"
            className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
          >
            ساخت سالن و آرایشگاه من (رایگان)
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-3 text-mint/90">
            <a href={`mailto:${email}`} className="font-mono text-mono-md" dir="ltr">
              {email}
            </a>
            <a href={`tel:${settings.phone}`} className="font-headline text-label-lg tabular-nums">
              {phone}
            </a>
=======
            {txt(about, "cta.title")}
          </h2>
          <Link
            href={txt(about, "cta.button_url", "/pricing")}
            className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
          >
            {txt(about, "cta.button_text")}
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-3 text-mint/90">
            {email && (
              <a href={`mailto:${email}`} className="font-mono text-mono-md" dir="ltr">
                {email}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="font-headline text-label-lg tabular-nums">
                {toFaDigits(phone)}
              </a>
            )}
>>>>>>> origin/main
          </div>
        </div>
      </section>
    </main>
  );
}
<<<<<<< HEAD
=======

export async function generateMetadata() {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "about"));
}
>>>>>>> origin/main
