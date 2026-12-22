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

  const pillars = [
    { icon: "calendar_today", title: text("pillars.subheading", "تقویم هوشمند"), body: text("pillars.body", "نمای روزانه و هفتگی تمام متخصصان با نمایش لحظه‌ای نوبت‌های آنلاین و حضوری.") },
    { icon: "people", title: text("pillars.subheading2", "باشگاه مشتریان"), body: text("pillars.body2", "پرونده کامل سوابق، فرمول‌های تخصصی و ارسال پیامک‌های مناسبتی و یادآور.") },
    { icon: "bar_chart", title: text("pillars.subheading3", "گزارش‌های دقیق"), body: text("pillars.body3", "محاسبه شفاف درآمد روزانه، خدمات پرفروش و پورسانت دقیق هر پرسنل.") },
  ];

  return (
    <main className="nr-about-v2">
      {cms_preview && <meta name="robots" content="noindex,nofollow" />}
      {!show("hero") && <h1 className="sr-only">{text("hero.title", "نارژین متولد شد تا آرامش را به سالن‌ها و آرایشگاه‌های زیبایی برگرداند")}</h1>}
      {show("hero") && (
        <section className="nr-about-hero">
          <div className={"nr-wrap nr-about-intro" + (show("hero.src") ? "" : " nr-about-text-only")}>
            <div className="nr-about-copy">
              <nav className="nr-crumb" aria-label="مسیر صفحه"><Link href="/">خانه</Link><span aria-hidden="true">/</span><span aria-current="page">درباره ما</span></nav>
              {show("badge") && <span className="nr-eyebrow">{text("hero.caption", "همراه دیجیتال صنعت زیبایی ایران")}</span>}
              <h1>{text("hero.title", "نارژین متولد شد تا آرامش را به سالن‌ها و آرایشگاه‌های زیبایی برگرداند")}</h1>
              {show("description") && <p className="nr-lead">{text("hero.body", "ما باور داریم مدیران و متخصصان زیبایی باید زمان خود را صرف هنر و رضایت مشتریان کنند، نه درگیر دفترهای کاغذی، تماس‌های تکراری و محاسبات دستی.")}</p>}
              {show("hero.href") && <Link href={link("hero.href", "/pricing")} className="nr-button">{text("hero.button", "ساخت سالن و آرایشگاه من (رایگان)")}</Link>}
            </div>
            {show("hero.src") && (
              <div className="nr-about-picture">
                <PageImage eager src={link("hero.src", "/images/about.png")} alt={text("hero.alt", "تیم و بنیان‌گذاران سالن زیبایی و آرایشگاه همکار نارژین")} className="nr-about-photo" />
              </div>
            )}
          </div>
        </section>
      )}
      {show("story") && (
        <section className="nr-section">
          <div className="nr-wrap nr-about-story">
            <div><span className="nr-eyebrow">{text("story.caption", "شروع یک تحول")}</span><h2 className="nr-heading">{text("story.heading", "داستان نارژین")}</h2></div>
            <div>
              <p>{text("story.body", "نارژین از دل گفت‌وگو با ده‌ها مدیر سالن زیبایی و آرایشگاه در تهران، شیراز، اصفهان و مشهد شکل گرفت؛ سالن‌ها و آرایشگاه‌هایی که با وجود کیفیت بالای خدمات، به دلیل روش‌های سنتی ثبت نوبت در دفتر و پیام‌رسان‌ها، روزانه ده‌ها تماس بی‌پاسخ و نوبت فراموش‌شده داشتند.")}</p>
              <p>{text("story.body2", "تیم مهندسی و طراحی ما با ترکیب سادگی کاربری و دقت نرم‌افزارهای مدرن، پلتفرمی بومی و کاملاً راست‌به‌چپ ساخت تا هر سالن و آرایشگاه در کمتر از ۵ دقیقه صاحب سیستم رزرواسیون و مدیریت حرفه‌ای شود.")}</p>
            </div>
          </div>
        </section>
      )}
      {show("pillars") && (
        <section className="nr-section nr-section-cream">
          <div className="nr-wrap">
            <div className="nr-section-head"><h2 className="nr-heading">{text("pillars.heading", "سه ستون اصلی پلتفرم نارژین")}</h2></div>
            <div className="nr-three nr-about-pillar-grid">
              {pillars.map((pillar) => (
                <div key={pillar.icon} className="nr-about-pillar">
                  <span className="material-symbols-outlined" aria-hidden="true">{pillar.icon}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {show("values") && (
        <section className="nr-section nr-about-values-section">
          <div className="nr-wrap">
            <div className="nr-section-head"><h2 className="nr-heading">{text("values.heading", "ارزش‌های بنیادین ما")}</h2></div>
            <div className="nr-about-values">
              {values.map((v) => (
                <div key={v.n} className="nr-about-value">
                  <span aria-hidden="true">{v.n.padStart(2, "۰")}</span><h3>{v.title}</h3><p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {show("steps") && (
        <section className="nr-section nr-section-cream">
          <div className="nr-wrap">
            <div className="nr-section-head"><h2 className="nr-heading">{text("steps.heading", "نارژین چگونه در ۳ گام راه‌اندازی می‌شود؟")}</h2></div>
            <ol className="nr-three nr-about-steps">
              {steps.map((step) => <li key={step.n}><span className="nr-step-number" aria-hidden="true">{step.n}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
            </ol>
          </div>
        </section>
      )}
      {show("cta") && (
        <section className="nr-cta nr-about-cta">
          <div className="nr-wrap">
            <div><h2>{text("cta.heading", "آماده شروع یک فصل منظم در سالن و آرایشگاه خود هستید؟")}</h2>
              <div className="nr-about-contact">
                <a href={`mailto:${email}`} dir="ltr">{email}</a>
                <a href={`tel:${settings.phone}`} dir="ltr">{phone}</a>
              </div>
            </div>
            {show("cta.href") && <Link href={link("cta.href", "/pricing")} className="nr-button">{text("cta.button", "ساخت سالن و آرایشگاه من (رایگان)")}</Link>}
          </div>
        </section>
      )}
    </main>
  );
}
