import type { Metadata } from "next";
import Link from "next/link";
import { getPageContent, pageMetadata, t, list } from "@/lib/content";
import { getSite, toFaDigits } from "@/lib/site";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("about");
  return pageMetadata(page, {
    canonical: "/about",
    keywords: [
      "درباره نارژین",
      "نرم‌افزار مدیریت سالن زیبایی",
      "نوبت‌دهی آنلاین آرایشگاه",
      "تیم نارژین",
    ],
  });
}

type ValueItem = { number?: string; n?: string; title: string; text: string };
type StepItem = { number?: string; n?: string; title: string; text: string };
type Paragraph = { text: string };
type Pillar = { icon?: string; title: string; description: string; tone?: string };

export default async function AboutPage() {
  const [page, site] = await Promise.all([getPageContent("about"), getSite()]);
  const m = page.map;
  const settings = site.settings;

  const phoneRaw = t(m, "contact.phone") || settings.phone || "09912146083";
  const phone = toFaDigits(phoneRaw);
  const email = t(m, "contact.email") || settings.email || "support@narjin.ir";

  const values = list<ValueItem>(m, "values.items", [
    { number: "۱", title: "سادگی", text: "طراحی بی‌تکلف و روان تا تمام اعضای سالن و آرایشگاه بدون نیاز به آموزش پیچیده از آن استفاده کنند." },
    { number: "۲", title: "شفافیت", text: "تعرفه‌های روشن، گزارش‌های مالی دقیق و بدون هیچ هزینه پنهان." },
    { number: "۳", title: "پشتیبانی پاسخ‌گو", text: "تیم پشتیبانی واقعی و ۲۴ ساعته که در تمام روزهای هفته کنار سالن و آرایشگاه شماست." },
    { number: "۴", title: "احترام به داده‌ها", text: "لیست مشتریان و اطلاعات مالی سالن و آرایشگاه شما کاملاً محرمانه و منحصراً متعلق به شماست." },
  ]);

  const steps = list<StepItem>(m, "steps.items", [
    { number: "۱", title: "ثبت‌نام و تعریف خدمات", text: "در کمتر از ۳ دقیقه نام سالن و آرایشگاه، خدمات و متخصصان خود را ثبت کنید." },
    { number: "۲", title: "اشتراک لینک رزرو آنلاین", text: "لینک اختصاصی narjin.ir خود را در بیو اینستاگرام و واتساپ قرار دهید." },
    { number: "۳", title: "مدیریت خودکار و رشد", text: "نوبت‌ها خودکار ثبت می‌شوند، پیامک‌ها ارسال می‌شوند و گزارش‌ها آماده است." },
  ]);

  const paragraphs = list<Paragraph>(m, "story.paragraphs", [
    { text: "مدیریت نوبت‌ها، پاسخ‌گویی به درخواست‌ها و نگهداری اطلاعات مشتریان بخشی از کارهای روزمره هر سالن زیبایی است." },
    { text: "نارژین با تمرکز بر همین نیازها طراحی شده است تا این کارها در فضایی آنلاین و ساده‌تر انجام شوند." },
  ]);

  const pillars = list<Pillar>(m, "pillars.items", [
    { icon: "calendar_today", title: "مدیریت نوبت‌ها", description: "برنامه نوبت‌ها را منظم‌تر دنبال کنید.", tone: "light" },
    { icon: "link", title: "رزرو آنلاین", description: "مسیر ثبت نوبت را برای مشتریان ساده کنید.", tone: "light" },
    { icon: "people", title: "اطلاعات مشتریان", description: "اطلاعات مشتریان را در یک محل نگهداری کنید.", tone: "dark" },
  ]);

  const heroBadge = t(m, "hero.badge", "همراه دیجیتال صنعت زیبایی ایران");
  const heroTitle = t(m, "hero.title", "نارژین برای منظم‌تر شدن کارهای روزانه سالن ساخته شده است");
  const heroSubtitle = t(
    m,
    "hero.subtitle",
    "هدف ما این است که مدیریت نوبت‌ها و اطلاعات مشتریان ساده‌تر شود تا مدیران سالن زمان بیشتری برای رسیدگی به مشتریان داشته باشند.",
  );
  const heroCtaText = t(m, "hero.cta_text", "شروع رایگان ۱۴ روزه");
  const heroCtaUrl = t(m, "hero.cta_url", "/pricing");
  const heroImage = t(m, "hero.image", "/images/about.png");
  const heroImageAlt = t(m, "hero.image_alt", "تیم و بنیان‌گذاران سالن زیبایی و آرایشگاه همکار نارژین");

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* ABOUT HERO */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
            <span className="rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
              {heroBadge}
            </span>
            <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
              {heroTitle}
            </h1>
            <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
              {heroSubtitle}
            </p>
            <Link
              href={heroCtaUrl}
              className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
            >
              {heroCtaText}
            </Link>
          </div>
          <div className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImage}
              alt={heroImageAlt}
              className="w-full rounded-2xl object-cover shadow-xl max-h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <span className="font-label text-label-sm text-primary">{t(m, "story.eyebrow", "چرا نارژین؟")}</span>
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
            {t(m, "story.title", "داستان نارژین")}
          </h2>
          {paragraphs.map((p, i) => (
            <p key={i} className="font-body text-body-md text-on-surface-variant leading-relaxed">
              {p.text}
            </p>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-surface py-16 sm:py-24 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
            {t(m, "pillars.title", "سه بخش مهم در مدیریت روزانه سالن")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {pillars.map((p, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 flex flex-col gap-3 ${
                  p.tone === "dark" ? "bg-deep-forest text-on-deep-forest" : "bg-warm-ivory text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-[28px]">{p.icon || "star"}</span>
                <h3 className="font-headline text-headline-sm">{p.title}</h3>
                <p className="font-body text-body-sm opacity-90">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
            {t(m, "values.title", "اصول کاری نارژین")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {values.map((v, i) => (
              <div key={i} className="rounded-2xl bg-surface p-6 flex flex-col gap-2 border border-outline-variant">
                <span className="font-label text-label-md text-primary">
                  {v.number || v.n}. {v.title}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-surface text-on-surface py-16 sm:py-24 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
            {t(m, "steps.title", "نارژین چگونه در ۳ گام راه‌اندازی می‌شود؟")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col gap-3">
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-headline-sm flex items-center justify-center tabular-nums">
                  {s.number || s.n}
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
            {t(m, "cta.title", "آماده شروع یک فصل منظم در سالن و آرایشگاه خود هستید؟")}
          </h2>
          <Link
            href={t(m, "cta.button_url", "/pricing")}
            className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
          >
            {t(m, "cta.button_text", "ساخت سالن و آرایشگاه من (رایگان)")}
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-3 text-mint/90">
            <a href={`mailto:${email}`} className="font-mono text-mono-md" dir="ltr">
              {email}
            </a>
            <a href={`tel:${phoneRaw}`} className="font-headline text-label-lg tabular-nums">
              {phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
