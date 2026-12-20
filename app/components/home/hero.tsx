import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

const days = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export default function Hero({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { show } = editor(copy);
  const st = site.settings;

  return (
    <section id="hero" className="landing-hero pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          {show("badge") && <span className="site-eyebrow">{st.hero_badge}</span>}
          <h1 id="hero-title" className="max-w-[20ch] text-4xl font-bold leading-[1.55] text-[#004532] sm:text-5xl">
            {st.hero_title}
          </h1>
          {show("description") && <p className="max-w-[54ch] text-base leading-8 text-[#41554a] sm:text-lg">{st.hero_subtitle}</p>}
          <div className="flex flex-wrap items-center gap-4">
            {show("primary") && st.hero_cta_url && (
              <a className="site-button site-button-primary" href={st.hero_cta_url} target={st.hero_cta_url.startsWith("http") ? "_blank" : undefined} rel={st.hero_cta_url.startsWith("http") ? "noopener noreferrer" : undefined}>
                شروع آزمایش رایگان
              </a>
            )}
            {show("hero.href") && show("phone") && <a className="site-text-link" href="#software-preview">دیدن محیط نرم‌افزار</a>}
          </div>
        </div>

        {show("phone") && (
          <div id="software-preview" className="software-preview scroll-mt-28" aria-label="نمونه محیط نرم‌افزار">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6e0d7] px-5 py-4 sm:px-7">
              <div>
                <span className="site-eyebrow">نمونه محیط نرم‌افزار</span>
                <h2 className="mt-1 text-lg font-bold text-[#004532]">تقویم نوبت‌های تیم</h2>
              </div>
              <span className="text-sm text-[#52655b]">نمای هفتگی</span>
            </div>
            <div className="grid grid-cols-7 border-b border-[#d6e0d7] bg-[#f3f5ef] text-center text-sm text-[#52655b]">
              {days.map((day) => <span className="py-3" key={day}>{day}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-1 p-4 sm:gap-2 sm:p-6" aria-hidden="true">
              {days.map((day, index) => (
                <div key={day} className="flex min-h-40 flex-col gap-2 border-l border-[#e1e7df] px-1 last:border-0 sm:min-h-52 sm:px-2">
                  <span className="text-center text-xs text-[#738278]">{(index + 1).toLocaleString("fa-IR")}</span>
                  {index === 0 && <span className="preview-slot">۱۰:۰۰<br />خدمت</span>}
                  {index === 1 && <span className="preview-slot">۱۲:۳۰<br />خدمت</span>}
                  {index === 3 && <span className="preview-slot">۱۵:۰۰<br />خدمت</span>}
                  {index === 5 && <span className="preview-slot">۱۷:۰۰<br />خدمت</span>}
                </div>
              ))}
            </div>
            <p className="border-t border-[#d6e0d7] px-5 py-3 text-xs text-[#52655b]">این تصویر دادهٔ واقعی مشتریان را نمایش نمی‌دهد.</p>
          </div>
        )}
      </div>
    </section>
  );
}
