// محتوای پویای لندینگ v2: از /landing/content/{page}/ خوانده می‌شود.
// پاسخ سه شکل دارد: نگاشت تخت `content`، ساختار `sections`، و فهرست `fields`.
<<<<<<< HEAD
// اگر endpoint در دسترس نبود یا خالی بود، fallback به /landing/site/ (برای home) یا مقادیر پیش‌فرض.

export type ContentValue = string | number | boolean | null | undefined;
=======
// خروجی همیشه به یک نگاشت تخت key -> value تبدیل می‌شود (مثلاً "hero.title").

export type ContentValue = string | number | boolean | null | undefined;
export type ContentArray = Record<string, ContentValue>[];

/** نگاشت تخت کلیدهای صفحه؛ کلیدها نقطه‌دار هستند: "hero.title"، "nav.links". */
export type ContentMap = Record<string, ContentValue>;
>>>>>>> origin/main

export interface ContentField {
  key: string;
  label?: string;
  type?: string;
  section?: string;
  value?: ContentValue;
}

export interface ContentSection {
  key?: string;
  title?: string;
  fields?: ContentField[];
  content?: Record<string, ContentValue>;
}

export interface PageContent {
  page: string;
<<<<<<< HEAD
  // نگاشت تخت (اختیاری)
  content?: Record<string, ContentValue>;
  // ساختار بخش‌بندی‌شده (اختیاری)
  sections?: ContentSection[];
  // فهرست فیلدها (اختیاری)
  fields?: ContentField[];
=======
  content?: Record<string, ContentValue>;
  sections?: ContentSection[] | Record<string, unknown>;
  fields?: ContentField[];
  seo?: Record<string, ContentValue>;
>>>>>>> origin/main
}

const BASE = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/content`;

/** نرمال‌سازی هر سه شکل پاسخ به یک نگاشت تخت key -> value */
<<<<<<< HEAD
export function normalizeContent(pc: PageContent | null | undefined): Record<string, ContentValue> {
  const out: Record<string, ContentValue> = {};
=======
export function normalizeContent(pc: PageContent | null | undefined): ContentMap {
  const out: ContentMap = {};
>>>>>>> origin/main
  if (!pc) return out;
  if (pc.content && typeof pc.content === "object") {
    for (const [k, v] of Object.entries(pc.content)) out[k] = v as ContentValue;
  }
  if (Array.isArray(pc.fields)) {
    for (const f of pc.fields) {
      if (f && typeof f.key === "string") out[f.key] = f.value;
    }
  }
  if (Array.isArray(pc.sections)) {
    for (const s of pc.sections) {
      const prefix = s?.key ? `${s.key}.` : "";
      if (s?.content && typeof s.content === "object") {
        for (const [k, v] of Object.entries(s.content)) out[`${prefix}${k}`] = v as ContentValue;
      }
      if (Array.isArray(s?.fields)) {
        for (const f of s.fields) {
          if (f && typeof f.key === "string") out[`${prefix}${f.key}`] = f.value;
        }
      }
    }
  }
  return out;
}

<<<<<<< HEAD
/** خواندن یک صفحه از v2؛ null در صورت خطا/عدم دسترسی. */
=======
/** خواندن خام یک صفحه از v2؛ null در صورت خطا/عدم دسترسی. */
>>>>>>> origin/main
export async function fetchContent(page: string): Promise<PageContent | null> {
  try {
    const res = await fetch(`${BASE}/${encodeURIComponent(page)}/`, {
      headers: { accept: "application/json" },
<<<<<<< HEAD
      next: { revalidate: 60 },
=======
      next: { revalidate: 10 },
>>>>>>> origin/main
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const d = (await res.json()) as PageContent;
    if (!d || typeof d !== "object") return null;
<<<<<<< HEAD
    const { page: _p, ...rest } = d;
    void _p;
    return { page, ...rest } as PageContent;
=======
    return { ...d, page };
>>>>>>> origin/main
  } catch {
    return null;
  }
}

<<<<<<< HEAD
/** helper: مقدار یک کلید را با fallback برمی‌گرداند. */
export function getField(
  map: Record<string, ContentValue>,
  key: string,
  fallback: ContentValue = "",
): ContentValue {
  const v = map[key];
  if (v === undefined || v === null || v === "") return fallback;
  return v;
}

/** helper: تبدیل مقدار به رشتهٔ قابل نمایش. */
export function asText(v: ContentValue, fallback = ""): string {
  if (v === undefined || v === null) return fallback;
  return String(v);
}
=======
/**
 * محتوای یک صفحه به شکل نگاشت تخت.
 * تغییرات پنل ادمین با حداکثر ۱۰ ثانیه تأخیر روی سایت دیده می‌شوند.
 */
export async function getPage(page: string, fallback: ContentMap = {}): Promise<ContentMap> {
  const map = normalizeContent(await fetchContent(page));
  return { ...fallback, ...map };
}

/* ---------- خواندن امن مقدارها با fallback ---------- */

export function txt(map: ContentMap, key: string, fallback = ""): string {
  const v = map[key];
  if (v === undefined || v === null || v === "") return fallback;
  return String(v);
}

export function num(map: ContentMap, key: string, fallback = 0): number {
  const v = map[key];
  if (v === undefined || v === null || v === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function bool(map: ContentMap, key: string, fallback = false): boolean {
  const v = map[key];
  if (typeof v === "boolean") return v;
  if (v === "true" || v === "1") return true;
  if (v === "false" || v === "0") return false;
  return fallback;
}

/** آرایهٔ اشیام؛ برای آیتم‌های ساده مثل [{ "text": "..." }] */
export function arr<T = Record<string, ContentValue>>(
  map: ContentMap,
  key: string,
  fallback: T[] = [],
): T[] {
  const v = map[key];
  return Array.isArray(v) ? (v as unknown as T[]) : fallback;
}

/** آرایهٔ رشته‌ها؛ هم ["الف"] و هم [{"text":"الف"}] را می‌پذیرد. */
export function strList(map: ContentMap, key: string, fallback: string[] = []): string[] {
  const v = map[key];
  if (!Array.isArray(v)) return fallback;
  return v
    .map((x) => (typeof x === "string" ? x : (x as { text?: string })?.text))
    .filter((x): x is string => typeof x === "string" && x.trim() !== "");
}

/* ---------- سئو ---------- */

export interface SeoData {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
}

/** خواندن سئوی یک صفحه از صفحهٔ `seo` (کلیدها: pages.<page>.*). */
export function seoFor(seo: ContentMap, page: string): SeoData {
  const p = `pages.${page}.`;
  const title = txt(seo, `${p}title`);
  const description = txt(seo, `${p}description`);
  return {
    title,
    description,
    keywords: strList(seo, `${p}keywords`),
    canonical: txt(seo, `${p}canonical`),
    ogTitle: txt(seo, `${p}og_title`, title),
    ogDescription: txt(seo, `${p}og_description`, description),
    ogImage: txt(seo, `${p}og_image`, "/images/logo-main.png"),
    robots: txt(seo, `${p}robots`, "index, follow"),
  };
}
>>>>>>> origin/main
