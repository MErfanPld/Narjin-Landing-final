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

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* ABOUT HERO */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
            <span className="rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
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
            </Link>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-[32px] overflow-hidden border border-accent/40 shadow-2xl aspect-[16/10]">
              {heroImage && (
                <img
                  src={heroImage}
                  alt={txt(about, "hero.image_alt")}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-md text-primary">{txt(about, "story.eyebrow")}</span>
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
              {txt(about, "story.title")}
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5 font-body text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>{p.text}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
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
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-off-white text-on-off-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-10 sm:mb-14">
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
            {txt(about, "steps.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((s, i) => (
              <div key={`${s.title}-${i}`} className="flex flex-col gap-3">
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-headline-sm flex items-center justify-center tabular-nums">
                  {faNums[i] || i + 1}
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
          </div>
        </div>
      </section>
    </main>
  );
}

export async function generateMetadata() {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "about"));
}
