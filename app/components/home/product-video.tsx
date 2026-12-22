"use client";
import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";

import { useState } from "react";
import Link from "next/link";
import type { SiteContent } from "@/lib/site";

export function aparatEmbedUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || !["aparat.com", "www.aparat.com"].includes(url.hostname) || url.port || url.username || url.password) return null;
    const match = url.pathname.match(/^\/(?:v|video\/video\/embed\/videohash)\/([a-zA-Z0-9]+)(?:\/vt\/frame)?\/?$/);
    if (!match || url.search || url.hash) return null;
    return `https://www.aparat.com/video/video/embed/videohash/${match[1]}/vt/frame`;
  } catch {
    return null;
  }
}

export default function ProductVideo({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const [open, setOpen] = useState(false);
  const heroVideo = site.hero_video;
  const st = site.settings;
  const source = typeof copy["video.embed_url"] === "string" ? copy["video.embed_url"] : st.video_embed_url;
  const embedUrl = aparatEmbedUrl(source);
  const mp4Url = typeof copy["video.mp4_url"] === "string" && copy["video.mp4_url"]
    ? copy["video.mp4_url"] : heroVideo.video || "/video/narjin-introduce.mp4";
  const duration = typeof copy["video.duration"] === "string" ? copy["video.duration"] : text("video.caption4", "");

  return (
    <section
      id="product-video"
      className="relative bg-warm-ivory text-on-warm-ivory py-16 sm:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-label-md text-primary">
              {text("video.caption", "تجربه واقعی در ۲ دقیقه")}
            </span>
            <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
              {st.video_title || "ببینید نارژین چگونه روز کاری سالن و آرایشگاه شما را متحول می‌کند"}
            </h2>
            {copy["video.description"] && <p className="nr-lead">{String(copy["video.description"])}</p>}
          </div>
          {show("video.href") && (
            <Link
              href={link("video.href", "/#contact")}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 sm:px-6 py-3 font-label text-label-lg self-start lg:self-auto hover:bg-dark-green transition-colors"
            >
              <span>{text("video.caption2", "درخواست دموی اختصاصی")}</span>
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                arrow_back
              </span>
            </Link>
          )}
        </div>

        {show("video.src") && (
          <div className="relative rounded-[32px] overflow-hidden border border-outline-variant shadow-2xl aspect-video bg-deep-forest group">
            {open ? (
              embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={text("video.aria_label2", "ویدیوی معرفی نارژین")}
                  allow="fullscreen; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <video
                  src={mp4Url}
                  poster={heroVideo.poster || "/images/slider-2.jpg"}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain"
                />
              )
            ) : <><PageImage
              src={link("video.src", "/images/slider-2.jpg")}
              alt={text("video.alt", "نمای سالن زیبایی و آرایشگاه مدرن با مدیریت دیجیتال نارژین")}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/90 via-deep-forest/40 to-deep-forest/20" />

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={text("video.aria_label", "پخش ویدیوی معرفی نارژین")}
              className="absolute inset-0 m-auto w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-mint text-on-mint flex items-center justify-center shadow-2xl transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint"
            >
              <span className="material-symbols-outlined text-[36px] sm:text-display-md" aria-hidden="true">
                play_arrow
              </span>
            </button>

            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 text-on-deep-forest">
              <div>
                <span className="inline-block rounded-full bg-dark-green/90 border border-accent/40 px-3 py-1 font-label text-label-sm text-mint mb-2">
                  {text("video.caption3", "ویدیوی معرفی پلتفرم")}
                </span>
                <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-deep-forest">
                  {text("video.subheading", "از ثبت نوبت تا تسویه حساب و گزارش ماهانه")}
                </h3>
              </div>
              {duration && <span className="font-mono text-mono-md text-mint tabular-nums">{duration}</span>}
            </div>
            </>}
          </div>
        )}
      </div>
    </section>
  );
}
