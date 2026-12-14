import type { Metadata } from "next";
import { type ContentMap, type SeoData, txt } from "./content";

export const SITE_URL = "https://narjin.ir";

/** ساخت Metadata از صفحهٔ seo پنل ادمین + مقادیر پایهٔ اختیاری. */
export function metadataFrom(seo: SeoData, base: Metadata = {}): Metadata {
  const canonical = seo.canonical || "/";
  const title = seo.title || (base.title as string | undefined);
  const description = seo.description || (base.description as string | undefined);
  const ogTitle = seo.ogTitle || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage = seo.ogImage || "/images/logo-main.png";
  return {
    ...base,
    title,
    description,
    keywords: seo.keywords.length ? seo.keywords : base.keywords,
    alternates: { canonical },
    robots: seo.robots || "index, follow",
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: "نارژین",
      url: canonical,
      title: ogTitle,
      description: ogDescription,
      images: [{ url: ogImage, width: 1280, height: 1280, alt: "لوگوی نارژین" }],
    },
    twitter: {
      card: "summary",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

/** آیکون‌ها و تصویر OG از برند پنل ادمین (صفحهٔ global). */
export function brandIcons(global: ContentMap): NonNullable<Metadata["icons"]> {
  const favicon = txt(global, "brand.favicon", "/images/favicon-32.png");
  const logo = txt(global, "brand.logo", "/images/logo-main.png");
  const apple = txt(global, "brand.apple_touch_icon", "/images/apple-touch-icon.png");
  return {
    icon: [
      { url: favicon, type: "image/png", sizes: "32x32" },
      { url: logo, type: "image/png", sizes: "1280x1280" },
    ],
    apple: [{ url: apple, type: "image/png" }],
    shortcut: favicon,
  };
}
