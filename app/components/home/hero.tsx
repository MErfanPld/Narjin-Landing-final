import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

export default function Hero({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const st = site.settings;
  return (
    <>
      <section id="hero" className="nr-hero" aria-labelledby="hero-title">
        <div className="nr-wrap nr-hero-inner">
          <div>
            {show("badge") && <span className="nr-eyebrow">{st.hero_badge}</span>}
            <h1 id="hero-title">{st.hero_title}</h1>
            {show("description") && <p className="nr-lead">{st.hero_subtitle}</p>}
            <div className="nr-actions">
              {show("primary") && st.hero_cta_url && (
                <a className="nr-button" href={st.hero_cta_url}>{st.hero_cta_text}</a>
              )}
              {show("hero.href") && (
                <a className="nr-button nr-button-outline" href={link("hero.href", "/#product-video")}>
                  {st.hero_secondary_text || text("hero.button", "دیدن ویدیوی معرفی")}
                </a>
              )}
            </div>
            {show("hero.caption3") && (
              <p className="mt-4 text-sm text-[#69766d]">
                {text("hero.caption3", "بدون نیاز به کارت بانکی برای شروع دوره آزمایشی")}
              </p>
            )}
          </div>
          {show("hero.src") && (
            <div className="nr-hero-photo">
              <PageImage
                eager
                src={link("hero.src", "/images/redesign/editorial-0.jpg")}
                alt={text("hero.alt", "مدیر سالن در محیط کاری")}
                className="w-full h-auto object-contain"
              />
              <div className="nr-hero-caption">
                <strong>{text("hero.caption2", "تمام برنامه سالن در یک پنل")}</strong>
                <span>{text("hero.caption4", "رزرو آنلاین، خدمات و برنامه کاری")}</span>
              </div>
            </div>
          )}
        </div>
      </section>
      {show("hero.chips") && site.chips.length > 0 && (
        <div className="nr-band">
          <div className="nr-wrap nr-band-inner">
            {site.chips.slice(0, 4).map((chip, index) => (
              <div className="nr-band-item" key={`${chip.title}-${index}`}>
                <span aria-hidden="true">✓</span>
                <span>{chip.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
