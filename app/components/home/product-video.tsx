"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { type ContentMap, txt } from "@/lib/content";

export default function ProductVideo({ c }: { c: ContentMap }) {
  const [open, setOpen] = useState(false);

  const eyebrow = txt(c, "video.eyebrow");
  const title = txt(c, "video.title");
  const ctaText = txt(c, "video.cta_text");
  const ctaUrl = txt(c, "video.cta_url", "/#contact");
  const cover = txt(c, "video.cover_image");
  const posterAlt = txt(c, "video.poster_alt");
  const videoSrc = txt(c, "video.video_src");
  const embedUrl = txt(c, "video.embed_url");
  const badge = txt(c, "video.badge");
  const cardTitle = txt(c, "video.card_title");
  const duration = txt(c, "video.duration_label");
  const modalTitle = txt(c, "video.modal_title", title);
  const playAria = txt(c, "video.play_aria", "پخش ویدیوی معرفی");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section
      id="product-video"
      className="relative bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl flex flex-col gap-3">
            {eyebrow && <span className="font-label text-label-md text-primary">{eyebrow}</span>}
            <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
              {title}
            </h2>
          </div>
          {ctaText && (
            <Link
              href={ctaUrl}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 sm:px-6 py-3 font-label text-label-lg self-start lg:self-auto hover:bg-dark-green transition-colors"
            >
              <span>{ctaText}</span>
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                arrow_back
              </span>
            </Link>
          )}
        </div>

        <div className="relative rounded-[32px] overflow-hidden border border-outline-variant shadow-2xl aspect-video bg-deep-forest group">
          {cover && (
            <img
              src={cover}
              alt={posterAlt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/90 via-deep-forest/40 to-deep-forest/20" />

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={playAria}
            className="absolute inset-0 m-auto w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-mint text-on-mint flex items-center justify-center shadow-2xl transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint"
          >
            <span className="material-symbols-outlined text-[36px] sm:text-display-md" aria-hidden="true">
              play_arrow
            </span>
          </button>

          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 text-on-deep-forest">
            <div>
              {badge && (
                <span className="inline-block rounded-full bg-dark-green/90 border border-accent/40 px-3 py-1 font-label text-label-sm text-mint mb-2">
                  {badge}
                </span>
              )}
              {cardTitle && (
                <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-deep-forest">
                  {cardTitle}
                </h3>
              )}
            </div>
            {duration && (
              <span className="font-mono text-mono-md text-mint tabular-nums">{duration}</span>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-deep-forest/90 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={modalTitle}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-[24px] bg-charcoal border border-accent/40 p-4 sm:p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-headline text-headline-sm text-mint">{modalTitle}</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن ویدیو"
                className="w-10 h-10 rounded-full bg-dark-green text-mint flex items-center justify-center hover:bg-primary transition-colors shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-deep-forest">
              {videoSrc ? (
                <video
                  src={videoSrc}
                  poster={cover || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={modalTitle}
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
