// محتوای پویای لندینگ v2: از /landing/content/{page}/ خوانده می‌شود.
// پاسخ سه شکل دارد: نگاشت تخت `content`، ساختار `sections`، و فهرست `fields`.
// اگر endpoint در دسترس نبود یا خالی بود، fallback به /landing/site/ (برای home) یا مقادیر پیش‌فرض.

export type ContentValue = string | number | boolean | null | undefined;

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
  // نگاشت تخت (اختیاری)
  content?: Record<string, ContentValue>;
  // ساختار بخش‌بندی‌شده (اختیاری)
  sections?: ContentSection[];
  // فهرست فیلدها (اختیاری)
  fields?: ContentField[];
}

const BASE = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/content`;

/** نرمال‌سازی هر سه شکل پاسخ به یک نگاشت تخت key -> value */
export function normalizeContent(pc: PageContent | null | undefined): Record<string, ContentValue> {
  const out: Record<string, ContentValue> = {};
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

/** خواندن یک صفحه از v2؛ null در صورت خطا/عدم دسترسی. */
export async function fetchContent(page: string): Promise<PageContent | null> {
  try {
    const res = await fetch(`${BASE}/${encodeURIComponent(page)}/?compact=1`, {
      headers: { accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;
    const d = (await res.json()) as PageContent;
    if (!d || typeof d !== "object") return null;
    const { page: _p, ...rest } = d;
    void _p;
    return { page, ...rest } as PageContent;
  } catch {
    return null;
  }
}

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
