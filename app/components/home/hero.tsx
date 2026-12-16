import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";
import PhoneBooking from "./phone-mockup";

export default function Hero({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const st = site.settings;
  const chips = site.chips.slice(0, 3);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {show("background") && (
        <PageImage
          eager
          src={link("hero.src", "/images/slider-1.avif")}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105 pointer-events-none"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/85 via-deep-forest/90 to-deep-forest pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-4 sm:left-12 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-primary/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-1/4 w-56 sm:w-72 h-56 sm:h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-7 min-w-0">
          {show("badge") && (
            <div className="inline-flex items-center gap-2 rounded-full bg-dark-green border border-accent/40 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-mint shrink-0" />
              <span className="font-label text-label-sm sm:text-label-md text-mint">{st.hero_badge}</span>
            </div>
          )}

          <h1 className="font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
            {st.hero_title}
          </h1>

          {show("description") && (
            <p className="font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose text-pretty">
              {st.hero_subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 w-full">
            {show("primary") && (
              <a
                href={st.hero_cta_url || "/pricing"}
                target={st.hero_cta_url?.startsWith("http") ? "_blank" : undefined}
                rel={st.hero_cta_url?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mint text-on-mint px-5 sm:px-7 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg transition-transform hover:-translate-y-0.5 hover:bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
              >
                <span>{st.hero_cta_text}</span>
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  arrow_back
                </span>
              </a>
            )}

            {show("hero.href") && show("video") && (
              <a
                href={link("hero.href", "#product-video")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent px-4 sm:px-6 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg text-mint transition-colors hover:bg-dark-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  play_circle
                </span>
                <span>{st.hero_secondary_text || "تماشای معرفی محصول"}</span>
              </a>
            )}
          </div>

          {show("trust") && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-mint/80">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent text-headline-sm" aria-hidden="true">
                  verified
                </span>
                <span className="font-body text-body-sm">{text("hero.caption", "راه‌اندازی در ۵ دقیقه")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent text-headline-sm" aria-hidden="true">
                  credit_card_off
                </span>
                <span className="font-body text-body-sm">{text("hero.caption2", "بدون نیاز به کارت بانکی")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent text-headline-sm" aria-hidden="true">
                  support_agent
                </span>
                <span className="font-body text-body-sm">{text("hero.caption3", "پشتیبانی ۲۴ ساعته")}</span>
              </div>
            </div>
          )}

          {show("chips") && chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {chips.map((chip) => (
                <span
                  key={chip.title}
                  className="rounded-full bg-dark-green/90 border border-accent/30 px-3 sm:px-4 py-1.5 font-label text-label-sm text-soft-mint"
                >
                  {chip.title}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 min-w-0">{show("phone") && <PhoneBooking copy={copy} />}</div>
      </div>
    </section>
  );
}
