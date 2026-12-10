import { type ContentMap, arr, num, txt } from "@/lib/content";
import PhoneBooking from "./phone-mockup";

type TrustItem = { icon: string; text: string };
type Chip = { icon?: string; title: string };

export default function Hero({ c }: { c: ContentMap }) {
  const badge = txt(c, "hero.badge");
  const title = txt(c, "hero.title");
  const subtitle = txt(c, "hero.subtitle");
  const ctaText = txt(c, "hero.cta_text");
  const ctaUrl = txt(c, "hero.cta_url", "/pricing");
  const secondaryText = txt(c, "hero.secondary_text");
  const secondaryAnchor = txt(c, "hero.secondary_anchor", "#product-video");
  const bgImage = txt(c, "hero.bg_image");
  const bgOpacity = Math.min(100, Math.max(0, num(c, "hero.bg_opacity", 20))) / 100;
  const trust = arr<TrustItem>(c, "hero.trust_items");
  const chips = arr<Chip>(c, "hero.chips");

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {bgImage && (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/85 via-deep-forest/90 to-deep-forest pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-4 sm:left-12 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-primary/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-1/4 w-56 sm:w-72 h-56 sm:h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-7 min-w-0">
          {badge && (
            <div className="inline-flex items-center gap-2 rounded-full bg-dark-green border border-accent/40 px-3.5 sm:px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-mint shrink-0" />
              <span className="font-label text-label-sm sm:text-label-md text-mint">{badge}</span>
            </div>
          )}

          <h1 className="font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
            {title}
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose text-pretty">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 w-full">
            {ctaText && (
              <a
                href={ctaUrl}
                target={ctaUrl.startsWith("http") ? "_blank" : undefined}
                rel={ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mint text-on-mint px-5 sm:px-7 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg transition-transform hover:-translate-y-0.5 hover:bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
              >
                <span>{ctaText}</span>
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  arrow_back
                </span>
              </a>
            )}

            {secondaryText && (
              <a
                href={secondaryAnchor}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent px-4 sm:px-6 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg text-mint transition-colors hover:bg-dark-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  play_circle
                </span>
                <span>{secondaryText}</span>
              </a>
            )}
          </div>

          {trust.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-mint/80">
              {trust.map((item) => (
                <div key={`${item.icon}-${item.text}`} className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-accent text-headline-sm"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-body text-body-sm">{item.text}</span>
                </div>
              ))}
            </div>
          )}

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {chips.map((chip) => (
                <span
                  key={chip.title}
                  className="inline-flex items-center gap-1.5 rounded-full bg-dark-green/90 border border-accent/30 px-3 sm:px-4 py-1.5 font-label text-label-sm text-soft-mint"
                >
                  {chip.icon && (
                    <span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">
                      {chip.icon}
                    </span>
                  )}
                  {chip.title}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 min-w-0">
          <PhoneBooking c={c} />
        </div>
      </div>
    </section>
  );
}
