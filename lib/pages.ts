import { cache } from "react";
import type { Metadata } from "next";
import { editor, type Copy } from "./editor";
import { DEFAULT_SITE, type SiteContent } from "./site";

const UPSTREAM = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/site/?editor=1`;
const API_BASE = process.env.NARJIN_API_URL ?? "https://api.narjin.ir";

/** فقط روی سرور استفاده شود. در صورت خطا، مقادیر پیش‌فرض برمی‌گردد. */
const snapshot = cache(async () => {
  try {
    const res = await fetch(UPSTREAM, {
      headers: { accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return { site: DEFAULT_SITE, pages: {} as Record<string, Copy>, error: `API ${res.status}` };
    const d = (await res.json()) as Partial<SiteContent> & { pages?: Record<string, Copy> };
    const site: SiteContent = {
      settings: { ...DEFAULT_SITE.settings, ...(d.settings ?? {}) },
      chips: d.chips ?? DEFAULT_SITE.chips,
      features: d.features ?? DEFAULT_SITE.features,
      comparison: d.comparison ?? DEFAULT_SITE.comparison,
      testimonials: d.testimonials ?? DEFAULT_SITE.testimonials,
      faqs: d.faqs ?? DEFAULT_SITE.faqs,
      hero_video: d.hero_video ?? DEFAULT_SITE.hero_video,
    };
    return { site, pages: d.pages ?? ({} as Record<string, Copy>), error: null };
  } catch {
    return { site: DEFAULT_SITE, pages: {} as Record<string, Copy>, error: "API unavailable" };
  }
});

export async function getSite() {
  return (await snapshot()).site;
}

export async function getSiteError(): Promise<string | null> {
  return (await snapshot()).error;
}

export async function pageCopy(page: string, previewToken?: string): Promise<Copy> {
  if (previewToken) {
    const response = await fetch(`${API_BASE}/landing/preview/${encodeURIComponent(previewToken)}/`, {
      cache: "no-store",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) throw new Error(`CMS preview unavailable: ${response.status}`);
    const data = await response.json() as { page?: string; content?: Copy };
    if (data.page !== page || !data.content || typeof data.content !== "object") {
      throw new Error("CMS preview page mismatch");
    }
    return data.content;
  }
  return (await snapshot()).pages[page] ?? {};
}

export async function pageMetadata(page: string, base: Metadata): Promise<Metadata> {
  const { text, show } = editor(await pageCopy(page));
  const title = text("seo.title", String(base.title));
  const description = text("seo.description", base.description || "");
  const url = page === "home" ? "/" : "/" + page;
  const images = ["/images/logo-main.png"];
  return {
    ...base,
    title,
    description,
    alternates: { canonical: url },
    robots: { index: show("index"), follow: true },
    openGraph: { type: "website", locale: "fa_IR", siteName: "نارژین", url, title, description, images },
    twitter: { card: "summary", title, description, images },
  };
}
