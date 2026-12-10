"use client";

import { useState } from "react";
import { type ContentMap, arr, txt } from "@/lib/content";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  avatar?: string;
  rating?: number;
  is_visible?: boolean;
};

export default function Testimonials({ c }: { c: ContentMap }) {
  const [active, setActive] = useState(0);
  const list = arr<Testimonial>(c, "testimonials.items").filter((t) => t.is_visible !== false);
  const eyebrow = txt(c, "testimonials.eyebrow");
  const title = txt(c, "testimonials.title");
  const total = list.length;

  const move = (dir: number) => {
    if (!total) return;
    setActive((i) => (i + dir + total) % total);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-charcoal text-on-charcoal py-16 sm:py-24"
    >
      <img
        src="/images/slider-3.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/90 via-charcoal/85 to-deep-forest/95 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="flex flex-col gap-3 sm:gap-4">
            {eyebrow && <span className="font-label text-label-md text-accent">{eyebrow}</span>}
            <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-deep-forest text-balance">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="نظر قبلی"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-green border border-accent/40 text-mint hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="نظر بعدی"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-mint text-on-mint hover:bg-soft-mint transition-colors"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {list.map((t, i) => {
            const isActive = i === active;
            return (
              <article
                key={`${t.name}-${i}`}
                onMouseEnter={() => setActive(i)}
                className={
                  "rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6 transition-all duration-500 " +
                  (isActive
                    ? "bg-dark-green/90 border border-mint -translate-y-1"
                    : "bg-deep-forest/90 border border-accent/25")
                }
              >
                <p className="font-body text-body-sm sm:text-body-md text-on-deep-forest leading-relaxed">
                  «{t.text}»
                </p>
                <div className="flex items-center gap-3 border-t border-accent/20 pt-4">
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-mint/40"
                    />
                  ) : (
                    <span className="w-11 h-11 rounded-full bg-mint text-on-mint flex items-center justify-center font-headline text-label-lg shrink-0">
                      {t.name.trim().charAt(0)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-headline text-label-lg text-mint truncate">{t.name}</h3>
                    <span className="font-body text-body-sm text-accent">{t.role}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {total > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {list.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`نظر ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={
                  "h-2 rounded-full transition-all " +
                  (i === active ? "w-6 bg-mint" : "w-2 bg-accent/40")
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
