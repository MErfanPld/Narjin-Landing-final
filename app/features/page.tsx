<<<<<<< HEAD
"use client";

import { useState } from "react";
import Link from "next/link";
import { type ContentMap, arr, txt } from "@/lib/content";

type Feature = {
  icon?: string;
  badge?: string;
  title?: string;
  description?: string;
  number?: number;
  category?: string;
  wide?: boolean;
  tone?: "deep" | "green" | "surface" | "surfaceLow";
  is_visible?: boolean;
};

type MockSlot = { time?: string; service?: string; customer?: string };
type MockCard = { label?: string; value?: string };
type Stat = { label?: string; value?: string };
type FaqItem = { question: string; answer: string; is_visible?: boolean };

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

export default function FeaturesClient({ c }: { c: ContentMap }) {
  const [active, setActive] = useState("all");
  const features = arr<Feature>(c, "capabilities.items").filter((f) => f.is_visible !== false);
  const tabs = arr<{ key: string; label: string }>(c, "capabilities.categories");
  const visible = active === "all" ? features : features.filter((f) => f.category === active);
  const slots = arr<MockSlot>(c, "hero.mock_calendar.slots");
  const showcaseStats = arr<Stat>(c, "showcase.stats");
  const panelCards = arr<MockCard>(c, "showcase.panel_cards");
  const faqs = arr<FaqItem>(c, "faq.items").filter((f) => f.is_visible !== false);
  const heroBg = txt(c, "hero.bg_image");

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* HERO */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
        {heroBg && (
          <img
            src={heroBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/85 via-deep-forest/90 to-deep-forest pointer-events-none" />
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6 min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
              {txt(c, "hero.badge")}
            </span>
            <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest text-balance">
              {txt(c, "hero.title")}
            </h1>
            <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-prose">
              {txt(c, "hero.subtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={txt(c, "hero.primary_cta_url", "/pricing")}
                className="rounded-full bg-mint text-on-mint px-6 sm:px-7 py-3.5 font-label text-label-lg hover:bg-soft-mint transition-colors"
              >
                {txt(c, "hero.primary_cta_text")}
              </Link>
              <a
                href={txt(c, "hero.secondary_anchor", "#capabilities")}
                className="rounded-full border border-accent px-5 sm:px-6 py-3.5 font-label text-label-lg text-mint hover:bg-dark-green transition-colors"
              >
                {txt(c, "hero.secondary_cta_text")}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            <div className="rounded-[24px] bg-warm-ivory text-on-warm-ivory p-5 sm:p-6 border border-outline-variant shadow-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-label-lg text-primary">
                  {txt(c, "hero.mock_calendar.title")}
                </span>
                <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm tabular-nums">
                  {txt(c, "hero.mock_calendar.count_label")}
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {slots.map((slot, i) => (
                  <div
                    key={`${slot.time}-${i}`}
                    className={
                      "rounded-lg p-3 flex items-center justify-between gap-2 " +
                      (i === 0
                        ? "bg-surface-container border-r-4 border-primary"
                        : "bg-surface-container-low")
                    }
                  >
                    <span className="font-label text-label-md text-on-surface">
                      {slot.service}
                      {slot.customer ? ` • ${slot.customer}` : ""}
                    </span>
                    <span
                      className={
                        "font-mono text-label-sm tabular-nums " +
                        (i === 0 ? "text-primary" : "text-on-surface-variant")
                      }
                      dir="ltr"
                    >
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-dark-green text-on-dark-green p-5 sm:p-6 border border-accent/40 shadow-2xl flex flex-col justify-between gap-5 sm:gap-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-accent">
                  {txt(c, "hero.mock_revenue.label")}
                </span>
                <span className="material-symbols-outlined text-mint" aria-hidden="true">
                  trending_up
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-lg text-on-deep-forest tabular-nums">
                  {txt(c, "hero.mock_revenue.value")}
                </span>
                <span className="font-body text-body-sm text-mint">
                  {txt(c, "hero.mock_revenue.note")}
                </span>
              </div>
              <div className="rounded-lg bg-deep-forest p-3 flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-mint">
                  {txt(c, "hero.mock_revenue.online_label")}
                </span>
                <span className="font-label text-label-md text-on-deep-forest tabular-nums">
                  {txt(c, "hero.mock_revenue.online_value")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
            <div>
              <span className="font-label text-label-md text-primary">
                {txt(c, "capabilities.eyebrow")}
              </span>
              <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface mt-2">
                {txt(c, "capabilities.title")}
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-outline-variant pb-2"
              role="tablist"
              aria-label="دسته‌بندی امکانات"
            >
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active === t.key}
                  onClick={() => setActive(t.key)}
                  className={
                    "relative px-3 sm:px-4 py-2 font-label text-label-md sm:text-label-lg rounded-t-md transition-colors " +
                    (active === t.key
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
                  key={`${f.number}-${f.title}`}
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
                          {f.number ? `${f.number}. ${f.title}` : f.title}
                        </h3>
                        <p
                          className={
                            "font-body text-body-md " +
                            (dark ? "text-mint/90" : "text-on-surface-variant")
                          }
                        >
                          {f.description}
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
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {f.number ? `${f.number}. ${f.title}` : f.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{f.description}</p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DASHBOARD SHOWCASE */}
      <section className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
            <span className="font-label text-label-md text-primary">
              {txt(c, "showcase.eyebrow")}
            </span>
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface">
              {txt(c, "showcase.title")}
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
              {txt(c, "showcase.description")}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {showcaseStats.map((s, i) => (
                <div
                  key={`${s.label}-${i}`}
                  className="rounded-xl bg-warm-ivory border border-outline-variant p-4"
                >
                  <span className="block font-display text-headline-md text-primary tabular-nums">{s.value}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[24px] bg-deep-forest text-on-deep-forest p-5 sm:p-8 border border-accent/40 shadow-2xl flex flex-col gap-5 sm:gap-6 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-green pb-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-mint" />
                <span className="font-headline text-headline-sm text-on-deep-forest">
                  {txt(c, "showcase.panel_title")}
                </span>
              </div>
              <span className="font-mono text-label-sm text-accent">{txt(c, "showcase.panel_date")}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {panelCards.map((card, i) => (
                <div key={`${card.label}-${i}`} className="rounded-xl bg-dark-green p-4 border border-accent/25">
                  <span className="block font-label text-label-sm text-accent">{card.label}</span>
                  <span className="font-headline text-headline-md text-mint tabular-nums">{card.value}</span>
                </div>
              ))}
            </div>
            {txt(c, "showcase.image") && (
              <img
                src={txt(c, "showcase.image")}
                alt={txt(c, "showcase.image_alt")}
                className="w-full h-48 sm:h-56 object-cover rounded-xl border border-accent/30"
              />
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-off-white text-on-off-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-8 sm:mb-12">
            {txt(c, "faq.title")}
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

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest py-16 sm:py-24 text-center">
        <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 sm:gap-6">
          <h2 className="font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest text-balance">
            {txt(c, "cta.title")}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href={txt(c, "cta.primary_url", "/pricing")}
              className="rounded-full bg-mint text-on-mint px-7 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-soft-mint transition-colors"
            >
              {txt(c, "cta.primary_text")}
            </Link>
            <Link
              href={txt(c, "cta.secondary_url", "/pricing")}
              className="rounded-full border border-accent text-mint px-7 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg hover:bg-dark-green transition-colors"
            >
              {txt(c, "cta.secondary_text")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
=======
import { getPage } from "@/lib/content";
import FeaturesClient from "./features-client";

// محتوای صفحه از API v2 (پنل ادمین) می‌آید و هر ۱۰ ثانیه تازه می‌شود.
export const revalidate = 10;

export default async function FeaturesPage() {
  const c = await getPage("features");
  return <FeaturesClient c={c} />;
>>>>>>> origin/main
}
