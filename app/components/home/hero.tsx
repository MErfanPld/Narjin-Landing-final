import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

export default function Hero({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { show } = editor(copy);
  const st = site.settings;

  return (
    <section id="hero" className="landing-hero site-section">
      <div className="site-container">
        <div className="site-content-width flex flex-col items-start gap-6">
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
            {show("hero.href") && <a className="site-text-link" href="/features">دیدن امکانات</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
