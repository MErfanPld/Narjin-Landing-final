"use client";
import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";

import { useState } from "react";
import Link from "next/link";

type Feature = {
  id: number;
  cat: string;
  wide?: boolean;
  icon: string;
  badge?: string;
  title: string;
  desc: string;
  tone?: "deep" | "green" | "surface" | "surfaceLow";
};

function cardTone(tone: Feature["tone"]) {
  if (tone === "deep") {
    return "bg-deep-forest text-on-deep-forest border border-accent/30";
  }
  if (tone === "green") {
    return "bg-dark-green text-on-dark-green border border-accent/30";
  }
  if (tone === "surface") {
    return "bg-surface-container border border-outline-variant";
  }
  return "bg-surface-container-low border border-outline-variant";
}

export default function FeaturesPage({ copy, faqs }: { copy: Copy; faqs: { question: string; answer: string }[] }) {
  const { text, link, show } = editor(copy);
  const features: Feature[] = [
    {
      id: 1,
      cat: "booking",
      wide: true,
      icon: "calendar_month",
      badge: text("capabilities.badge", "نوبت‌دهی"),
      title: text("capabilities.title", "۱. رزرو آنلاین ۲۴ ساعته با لینک اختصاصی"),
      desc: text(
        "capabilities.desc",
        "صفحه اختصاصی سالن و آرایشگاه شما با آدرس narjin.ir برای قرار دادن در بیو اینستاگرام و واتساپ تا مشتریان در هر ساعت شبانه‌روز نوبت بگیرند.",
      ),
      tone: "deep",
    },
    {
      id: 2,
      cat: "booking",
      icon: "notifications_active",
      title: text("capabilities.title2", "۲. پیامک یادآور خودکار"),
      desc: text(
        "capabilities.desc2",
        "ارسال خودکار پیامک تأیید و یادآوری ۲۴ ساعت و ۲ ساعت پیش از مراجعه با نام سالن و آرایشگاه شما.",
      ),
      tone: "surface",
    },
    {
      id: 3,
      cat: "booking",
      icon: "event_busy",
      title: text("capabilities.title3", "۳. جلوگیری از تداخل زمانی"),
      desc: text(
        "capabilities.desc3",
        "محاسبه دقیق مدت زمان هر خدمت و مسدودسازی خودکار بازه‌های پرشده در تقویم متخصص.",
      ),
      tone: "surfaceLow",
    },
    {
      id: 4,
      cat: "booking",
      icon: "payments",
      title: text("capabilities.title4", "۴. دریافت بیعانه آنلاین"),
      desc: text(
        "capabilities.desc4",
        "امکان دریافت پیش‌پرداخت هنگام رزرو برای خدمات تخصصی و جلوگیری از کنسلی بی‌دلیل.",
      ),
      tone: "surfaceLow",
    },
    {
      id: 5,
      cat: "management",
      icon: "groups",
      title: text("capabilities.title5", "۵. برنامه‌ریزی یکپارچه پرسنل"),
      desc: text(
        "capabilities.desc5",
        "تعریف شیفت‌ها، مرخصی‌ها و روزهای کاری مستقل برای هر یک از متخصصان سالن و آرایشگاه.",
      ),
      tone: "surface",
    },
    {
      id: 6,
      cat: "management",
      icon: "spa",
      title: text("capabilities.title6", "۶. مدیریت منوی خدمات و تعرفه‌ها"),
      desc: text("capabilities.desc6", "دسته‌بندی خدمات زیبایی با قیمت، مدت زمان اجرا و اختصاص به متخصصان مربوطه."),
      tone: "surfaceLow",
    },
    {
      id: 7,
      cat: "management",
      icon: "storefront",
      title: text("capabilities.title7", "۷. پشتیبانی از چند شعبه"),
      desc: text("capabilities.desc7", "مدیریت متمرکز تمام شعبه‌های سالن زیبایی و آرایشگاه از یک پنل مدیریتی واحد."),
      tone: "surfaceLow",
    },
    {
      id: 8,
      cat: "management",
      icon: "admin_panel_settings",
      title: text("capabilities.title8", "۸. سطوح دسترسی پیشرفته"),
      desc: text(
        "capabilities.desc8",
        "تعیین دقیق دسترسی پذیرش، مدیر سالن و آرایشگاه و هر متخصص به تقویم و اطلاعات مالی.",
      ),
      tone: "surface",
    },
    {
      id: 9,
      cat: "reports",
      wide: true,
      icon: "analytics",
      badge: text("capabilities.badge2", "گزارش‌گیری"),
      title: text("capabilities.title9", "۹. گزارش‌های شفاف درآمد و پورسانت پرسنل"),
      desc: text(
        "capabilities.desc9",
        "محاسبه خودکار سهم سالن و آرایشگاه و درصد پورسانت هر متخصص در پایان روز یا ماه، بدون نیاز به اکسل و حساب‌وکتاب دستی.",
      ),
      tone: "green",
    },
    {
      id: 10,
      cat: "reports",
      icon: "pie_chart",
      title: text("capabilities.title10", "۱۰. تحلیل خدمات پرفروش"),
      desc: text(
        "capabilities.desc10",
        "شناسایی محبوب‌ترین خدمات و ساعات اوج شلوغی سالن و آرایشگاه برای تصمیم‌گیری دقیق.",
      ),
      tone: "surfaceLow",
    },
    {
      id: 11,
      cat: "customers",
      icon: "badge",
      title: text("capabilities.title11", "۱۱. پرونده الکترونیک مشتریان"),
      desc: text(
        "capabilities.desc11",
        "ثبت فرمول رنگ، حساسیت‌های پوستی، سوابق مراجعات و یادداشت‌های اختصاصی هر مشتری.",
      ),
      tone: "surface",
    },
    {
      id: 12,
      cat: "customers",
      icon: "history",
      title: text("capabilities.title12", "۱۲. تاریخچه کامل مراجعات"),
      desc: text("capabilities.desc12", "دسترسی فوری به تاریخ، مبلغ و متخصص تمام مراجعات قبلی هر مشتری در یک ثانیه."),
      tone: "surfaceLow",
    },
    {
      id: 13,
      cat: "loyalty",
      icon: "loyalty",
      title: text("capabilities.title13", "۱۳. باشگاه مشتریان و امتیازدهی"),
      desc: text("capabilities.desc13", "اعطای امتیاز خودکار پس از هر مراجعه و تبدیل مشتریان عادی به مشتریان وفادار."),
      tone: "surfaceLow",
    },
    {
      id: 14,
      cat: "loyalty",
      icon: "cake",
      title: text("capabilities.title14", "۱۴. تبریک تولد و کد تخفیف خودکار"),
      desc: text("capabilities.desc14", "ارسال پیامک تبریک تولد یا دعوت به ترمیم دوره‌ای همراه با کد تخفیف اختصاصی."),
      tone: "surface",
    },
    {
      id: 15,
      cat: "loyalty",
      icon: "devices",
      title: text("capabilities.title15", "۱۵. دسترسی همه‌جانبه موبایل و وب"),
      desc: text(
        "capabilities.desc15",
        "اجرای روان در مرورگر گوشی، تبلت و کامپیوتر بدون نیاز به نصب هیچ برنامه اضافی.",
      ),
      tone: "surfaceLow",
    },
  ];
  const tabs = [
    { id: "all", label: text("capabilities.label", "همه") },
    { id: "booking", label: text("capabilities.label2", "نوبت‌دهی") },
    { id: "management", label: text("capabilities.label3", "مدیریت") },
    { id: "reports", label: text("capabilities.label4", "گزارش‌گیری") },
    { id: "customers", label: text("capabilities.label5", "مشتریان") },
    { id: "loyalty", label: text("capabilities.label6", "وفاداری") },
  ];
  const [active, setActive] = useState("all");
  const visible = features.filter((f) => show("card." + f.id) && (active === "all" || f.cat === active));

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* HERO */}
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">{text("hero.title", "امکانات نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین")}</h1>
        </div>
      )}
      {show("hero") && (
        <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
          {show("hero.src") && (
            <PageImage
              eager
              src={link("hero.src", "/images/slider-2.jpg")}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/85 via-deep-forest/90 to-deep-forest pointer-events-none" />
          <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
              {show("badge") && (
                <span className="inline-flex items-center gap-2 rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
                  {text("hero.caption", "۱۵ قابلیت تخصصی مدیریت سالن و آرایشگاه")}
                </span>
              )}
              <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
                {text("hero.title", "امکانات نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین")}
              </h1>
              {show("description") && (
                <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
                  {text(
                    "hero.body",
                    "از نوبت‌دهی آنلاین ۲۴ ساعته تا محاسبه خودکار پورسانت پرسنل و باشگاه وفاداری مشتریان؛ همه ابزارهایی که یک سالن و آرایشگاه مدرن نیاز دارد در یک پلتفرم یکپارچه.",
                  )}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {show("hero.href") && (
                  <Link
                    href={link("hero.href", "/pricing")}
                    className="rounded-full bg-mint text-on-mint px-6 sm:px-7 py-3.5 font-label text-label-lg hover:bg-soft-mint transition-colors"
                  >
                    {text("hero.button", "شروع ۱۴ روز تست رایگان")}
                  </Link>
                )}
                {show("hero.href2") && (
                  <a
                    href={link("hero.href2", "#capabilities")}
                    className="rounded-full border border-accent px-5 sm:px-6 py-3.5 font-label text-label-lg text-mint hover:bg-dark-green transition-colors"
                  >
                    {text("hero.button2", "بررسی ۱۵ قابلیت")}
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <div className="rounded-[24px] bg-warm-ivory text-on-warm-ivory p-5 sm:p-6 border border-outline-variant shadow-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-label-lg text-primary">
                    {text("hero.caption2", "تقویم امروز سالن و آرایشگاه")}
                  </span>
                  <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm tabular-nums">
                    {text("hero.caption3", "۱۸ نوبت فعال")}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <div className="rounded-lg bg-surface-container p-3 border-r-4 border-primary flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {text("hero.caption4", "رنگ و لایت • سارا م.")}
                    </span>
                    <span className="font-mono text-label-sm text-primary tabular-nums" dir="ltr">
                      11:00
                    </span>
                  </div>
                  <div className="rounded-lg bg-surface-container-low p-3 flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {text("hero.caption5", "فیشال تخصصی • مهسا ر.")}
                    </span>
                    <span className="font-mono text-label-sm text-on-surface-variant tabular-nums" dir="ltr">
                      13:30
                    </span>
                  </div>
                  <div className="rounded-lg bg-surface-container-low p-3 flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-on-surface">
                      {text("hero.caption6", "کوتاهی ژورنالی • نگین ک.")}
                    </span>
                    <span className="font-mono text-label-sm text-on-surface-variant tabular-nums" dir="ltr">
                      15:00
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-dark-green text-on-dark-green p-5 sm:p-6 border border-accent/40 shadow-2xl flex flex-col justify-between gap-5 sm:gap-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-accent">{text("hero.caption7", "درآمد لحظه‌ای")}</span>
                  <span className="material-symbols-outlined text-mint" aria-hidden="true">
                    trending_up
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-headline-lg text-on-deep-forest tabular-nums">
                    {text("hero.caption8", "۴۲,۸۰۰,۰۰۰ ت")}
                  </span>
                  <span className="font-body text-body-sm text-mint">
                    {text("hero.caption9", "فروش ثبت‌شده این هفته")}
                  </span>
                </div>
                <div className="rounded-lg bg-deep-forest p-3 flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-mint">
                    {text("hero.caption10", "نوبت‌های آنلاین")}
                  </span>
                  <span className="font-label text-label-md text-on-deep-forest tabular-nums">
                    {text("hero.caption11", "٪۸۶ خودکار")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CAPABILITIES */}
      {show("capabilities") && (
        <section id="capabilities" className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
              <div>
                <span className="font-label text-label-md text-primary">
                  {text("capabilities.caption", "نقشه کامل امکانات")}
                </span>
                <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface mt-2">
                  {text("capabilities.heading", "همه ۱۵ ابزار تخصصی در ۶ دسته‌بندی")}
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-outline-variant pb-2"
                role="tablist"
                aria-label={text("capabilities.aria_label", "دسته‌بندی امکانات")}
              >
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active === t.id}
                    onClick={() => setActive(t.id)}
                    className={
                      "relative px-3 sm:px-4 py-2 font-label text-label-md sm:text-label-lg rounded-t-md transition-colors " +
                      (active === t.id
                        ? "text-primary border-b-2 border-primary"
                        : "text-on-surface-variant hover:text-primary")
                    }
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visible.map((f) => {
                const dark = f.tone === "deep" || f.tone === "green";
                return (
                  <article
                    key={f.id}
                    className={
                      "rounded-[24px] p-6 sm:p-7 flex flex-col gap-4 " +
                      cardTone(f.tone) +
                      (f.wide ? " lg:col-span-2" : "")
                    }
                  >
                    {f.wide ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="w-12 h-12 rounded-full bg-mint text-on-mint flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined" aria-hidden="true">
                              {f.icon}
                            </span>
                          </span>
                          {f.badge && (
                            <span className="rounded-full bg-dark-green px-3 py-1 font-label text-label-sm text-mint">
                              {f.badge}
                            </span>
                          )}
                        </div>
                        <div>
                          <h3
                            className={
                              "font-headline text-headline-sm sm:text-headline-md mb-2 " +
                              (dark ? "text-on-deep-forest" : "text-on-surface")
                            }
                          >
                            {f.title}
                          </h3>
                          <p
                            className={"font-body text-body-md " + (dark ? "text-mint/90" : "text-on-surface-variant")}
                          >
                            {f.desc}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined" aria-hidden="true">
                            {f.icon}
                          </span>
                        </span>
                        <h3 className="font-headline text-headline-sm text-on-surface">{f.title}</h3>
                        <p className="font-body text-body-sm text-on-surface-variant">{f.desc}</p>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* DASHBOARD SHOWCASE */}
      {show("showcase") && (
        <section className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
              <span className="font-label text-label-md text-primary">
                {text("showcase.caption", "داشبورد یکپارچه و دسترسی موبایل")}
              </span>
              <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
                {text("showcase.heading", "نبض سالن و آرایشگاه خود را از هر کجا در دست بگیرید")}
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
                {text(
                  "showcase.body",
                  "چه پشت میز پذیرش باشید و چه در سفر، گزارش‌های لحظه‌ای فروش، وضعیت صندلی‌های خالی و نوبت‌های آنلاین همیشه همراه شماست.",
                )}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-warm-ivory border border-outline-variant p-4">
                  <span className="block font-display text-headline-md text-primary tabular-nums">
                    {text("showcase.caption2", "۹۹.۹٪")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {text("showcase.caption3", "پایداری سرور و دسترسی")}
                  </span>
                </div>
                <div className="rounded-xl bg-warm-ivory border border-outline-variant p-4">
                  <span className="block font-display text-headline-md text-primary tabular-nums">
                    {text("showcase.caption4", "۳۰ ثانیه")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {text("showcase.caption5", "زمان ثبت نوبت مشتری")}
                  </span>
                </div>
              </div>
            </div>

            {show("showcase.src") && (
              <div className="lg:col-span-7 rounded-[24px] bg-deep-forest text-on-deep-forest p-5 sm:p-8 border border-accent/40 shadow-2xl flex flex-col gap-5 sm:gap-6 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-green pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-mint" />
                    <span className="font-headline text-headline-sm text-on-deep-forest">
                      {text("showcase.caption6", "نمای زنده داشبورد مدیریت نارژین")}
                    </span>
                  </div>
                  <span className="font-mono text-label-sm text-accent">{text("showcase.caption7", "آذر ۱۴۰۵")}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-dark-green p-4 border border-accent/25">
                    <span className="block font-label text-label-sm text-accent">
                      {text("showcase.caption8", "درآمد امروز")}
                    </span>
                    <span className="font-headline text-headline-md text-mint tabular-nums">
                      {text("showcase.caption9", "۱۲,۴۰۰,۰۰۰ ت")}
                    </span>
                  </div>
                  <div className="rounded-xl bg-dark-green p-4 border border-accent/25">
                    <span className="block font-label text-label-sm text-accent">
                      {text("showcase.caption10", "نوبت‌های آنلاین")}
                    </span>
                    <span className="font-headline text-headline-md text-mint tabular-nums">
                      {text("showcase.caption11", "۲۴ نوبت")}
                    </span>
                  </div>
                  <div className="rounded-xl bg-dark-green p-4 border border-accent/25">
                    <span className="block font-label text-label-sm text-accent">
                      {text("showcase.caption12", "مشتریان جدید")}
                    </span>
                    <span className="font-headline text-headline-md text-mint tabular-nums">
                      {text("showcase.caption13", "۷ نفر")}
                    </span>
                  </div>
                </div>
                <PageImage
                  src={link("showcase.src", "/images/slider-2.jpg")}
                  alt={text("showcase.alt", "فضای سالن زیبایی و آرایشگاه مدرن متصل به نارژین")}
                  className="w-full h-48 sm:h-56 object-cover rounded-xl border border-accent/30"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="bg-off-white text-on-off-white py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-8 sm:mb-12">
              {text("faq.heading", "سوالات متداول درباره امکانات")}
            </h2>
            <div className="flex flex-col gap-3">
              {faqs.map((f, i) => (
                <details
                  key={f.question}
                  name="feat-faq"
                  open={i === 0}
                  className="group rounded-lg bg-warm-ivory border border-outline-variant px-4 sm:px-6 py-4 open:bg-surface-container"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-on-surface">
                    <span>{f.question}</span>
                    <span
                      className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant pt-3 mt-3 border-t border-outline-variant">
                    {f.answer}
                  </p>
                </details>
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
              {text("cta.heading", "آماده‌اید مدیریت سالن و آرایشگاه خود را هوشمند کنید؟")}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {show("cta.href") && (
                <Link
                  href={link("cta.href", "/pricing")}
                  className="rounded-full bg-mint text-on-mint px-7 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
                >
                  {text("cta.button", "شروع ۱۴ روز تست رایگان")}
                </Link>
              )}
              {show("cta.href2") && (
                <Link
                  href={link("cta.href2", "/pricing")}
                  className="rounded-full border border-accent text-mint px-7 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-dark-green transition-colors"
                >
                  {text("cta.button2", "مشاهده تعرفه‌ها")}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
