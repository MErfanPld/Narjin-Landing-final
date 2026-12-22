import PageImage from "@/app/components/PageImage";
import { editor } from "@/lib/editor";
import { getSite, pageCopy, pageMetadata } from "@/lib/pages";
import { Metadata } from "next";
import Link from "next/link";
import { toFaDigits } from "@/lib/site";

const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "درباره نارژین | نرم‌افزار مدیریت و نوبت‌دهی آنلاین سالن زیبایی و آرایشگاه",
  description:
    "با نارژین و داستان شکل‌گیری آن آشنا شوید؛ نرم‌افزار فارسی رزرو آنلاین، مدیریت مشتری و گزارش مالی سالن‌ها و آرایشگاه‌های زیبایی.",
};

export function generateMetadata() {
  return pageMetadata("about", metadata);
}

export default async function AboutPage({ searchParams }: { searchParams: Promise<{ cms_preview?: string }> }) {
  const { cms_preview } = await searchParams;
  const copy = await pageCopy("about", cms_preview);
  const { text, link, show } = editor(copy);
  const values = [
    {
      n: "۱",
      title: text("values.title", "سادگی"),
      text: text(
        "values.text",
        "طراحی بی‌تکلف و روان تا تمام اعضای سالن و آرایشگاه بدون نیاز به آموزش پیچیده از آن استفاده کنند.",
      ),
    },
    {
      n: "۲",
      title: text("values.title2", "شفافیت"),
      text: text("values.text2", "تعرفه‌های روشن، گزارش‌های مالی دقیق و بدون هیچ هزینه پنهان."),
    },
    {
      n: "۳",
      title: text("values.title3", "پشتیبانی پاسخ‌گو"),
      text: text("values.text3", "تیم پشتیبانی واقعی و ۲۴ ساعته که در تمام روزهای هفته کنار سالن و آرایشگاه شماست."),
    },
    {
      n: "۴",
      title: text("values.title4", "احترام به داده‌ها"),
      text: text(
        "values.text4",
        "لیست مشتریان و اطلاعات مالی سالن و آرایشگاه شما کاملاً محرمانه و منحصراً متعلق به شماست.",
      ),
    },
  ];
  const steps = [
    {
      n: "۱",
      title: text("steps.title", "ثبت‌نام و تعریف خدمات"),
      text: text("steps.text", "در کمتر از ۳ دقیقه نام سالن و آرایشگاه، خدمات و متخصصان خود را ثبت کنید."),
    },
    {
      n: "۲",
      title: text("steps.title2", "اشتراک لینک رزرو آنلاین"),
      text: text("steps.text2", "لینک اختصاصی narjin.ir خود را در بیو اینستاگرام و واتساپ قرار دهید."),
    },
    {
      n: "۳",
      title: text("steps.title3", "مدیریت خودکار و رشد"),
      text: text("steps.text3", "نوبت‌ها خودکار ثبت می‌شوند، پیامک‌ها ارسال می‌شوند و گزارش‌ها آماده است."),
    },
  ];
  const { settings } = await getSite();
  const phone = settings.phone ? toFaDigits(settings.phone) : "۰۲۱-۹۱۰۹۴۸۲۰";
  const email = settings.email || "support@narjin.ir";

  return (
    <main className="nr-about bg-surface text-on-surface font-body antialiased">
      {cms_preview && <meta name="robots" content="noindex,nofollow" />}
      {/* ABOUT HERO */}
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">
            {text("hero.title", "نارژین متولد شد تا آرامش را به سالن‌ها و آرایشگاه‌های زیبایی برگرداند")}
          </h1>
        </div>
      )}
      {show("hero") && (
        <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
              {show("badge") && (
                <span className="rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
                  {text("hero.caption", "همراه دیجیتال صنعت زیبایی ایران")}
                </span>
              )}
              <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
                {text("hero.title", "نارژین متولد شد تا آرامش را به سالن‌ها و آرایشگاه‌های زیبایی برگرداند")}
              </h1>
              {show("description") && (
                <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
                  {text(
                    "hero.body",
                    "ما باور داریم مدیران و متخصصان زیبایی باید زمان خود را صرف هنر و رضایت مشتریان کنند، نه درگیر دفترهای کاغذی، تماس‌های تکراری و محاسبات دستی.",
                  )}
                </p>
              )}
              {show("hero.href") && (
                <Link
                  href={link("hero.href", "/pricing")}
                  className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
                >
                  {text("hero.button", "ساخت سالن و آرایشگاه من (رایگان)")}
                </Link>
              )}
            </div>

            <div className="lg:col-span-6 min-w-0">
              {show("hero.src") && (
                <div className="rounded-[32px] overflow-hidden border border-accent/40 shadow-2xl aspect-[16/10]">
                  <PageImage
                    eager
                    src={link("hero.src", "/images/about.png")}
                    alt={text("hero.alt", "تیم و بنیان‌گذاران سالن زیبایی و آرایشگاه همکار نارژین")}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* BRAND STORY */}
      {show("story") && (
        <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md text-primary">{text("story.caption", "شروع یک تحول")}</span>
              <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
                {text("story.heading", "داستان نارژین")}
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5 font-body text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
              <p>
                {text(
                  "story.body",
                  "نارژین از دل گفت‌وگو با ده‌ها مدیر سالن زیبایی و آرایشگاه در تهران، شیراز، اصفهان و مشهد شکل گرفت؛ سالن‌ها و آرایشگاه‌هایی که با وجود کیفیت بالای خدمات، به دلیل روش‌های سنتی ثبت نوبت در دفتر و پیام‌رسان‌ها، روزانه ده‌ها تماس بی‌پاسخ و نوبت فراموش‌شده داشتند.",
                )}
              </p>
              <p>
                {text(
                  "story.body2",
                  "تیم مهندسی و طراحی ما با ترکیب سادگی کاربری و دقت نرم‌افزارهای مدرن، پلتفرمی بومی و کاملاً راست‌به‌چپ ساخت تا هر سالن و آرایشگاه در کمتر از ۵ دقیقه صاحب سیستم رزرواسیون و مدیریت حرفه‌ای شود.",
                )}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 3 PILLARS */}
      {show("pillars") && (
        <section className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
                {text("pillars.heading", "سه ستون اصلی پلتفرم نارژین")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <div className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    calendar_today
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {text("pillars.subheading", "تقویم هوشمند")}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {text("pillars.body", "نمای روزانه و هفتگی تمام متخصصان با نمایش لحظه‌ای نوبت‌های آنلاین و حضوری.")}
                </p>
              </div>
              <div className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    people
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {text("pillars.subheading2", "باشگاه مشتریان")}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {text("pillars.body2", "پرونده کامل سوابق، فرمول‌های تخصصی و ارسال پیامک‌های مناسبتی و یادآور.")}
                </p>
              </div>
              <div className="rounded-[24px] bg-deep-forest text-on-deep-forest border border-accent/40 p-6 sm:p-7 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-mint text-on-mint flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    bar_chart
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-mint">
                  {text("pillars.subheading3", "گزارش‌های دقیق")}
                </h3>
                <p className="font-body text-body-sm text-soft-mint/90">
                  {text("pillars.body3", "محاسبه شفاف درآمد روزانه، خدمات پرفروش و پورسانت دقیق هر پرسنل.")}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* VALUES */}
      {show("values") && (
        <section className="bg-off-white text-on-off-white py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
              {text("values.heading", "ارزش‌های بنیادین ما")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {values.map((v) => (
                <div
                  key={v.n}
                  className="rounded-[24px] bg-warm-ivory border border-outline-variant p-6 sm:p-7 flex flex-col gap-3"
                >
                  <span className="font-headline text-headline-sm text-primary">
                    {v.n}. {v.title}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-variant">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      {show("steps") && (
        <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-t border-outline-variant">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
              {text("steps.heading", "نارژین چگونه در ۳ گام راه‌اندازی می‌شود؟")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {steps.map((s) => (
                <div key={s.n} className="flex flex-col gap-3">
                  <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-headline-sm flex items-center justify-center tabular-nums">
                    {s.n}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{s.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      {show("cta") && (
        <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest py-16 sm:py-24 text-center">
          <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 sm:gap-6">
            <h2 className="font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest text-balance">
              {text("cta.heading", "آماده شروع یک فصل منظم در سالن و آرایشگاه خود هستید؟")}
            </h2>
            {show("cta.href") && (
              <Link
                href={link("cta.href", "/pricing")}
                className="rounded-full bg-mint text-on-mint px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
              >
                {text("cta.button", "ساخت سالن و آرایشگاه من (رایگان)")}
              </Link>
            )}
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-3 text-mint/90">
              <a href={`mailto:${email}`} className="font-mono text-mono-md" dir="ltr">
                {email}
              </a>
              <a href={`tel:${settings.phone}`} className="font-headline text-label-lg tabular-nums">
                {phone}
              </a>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
