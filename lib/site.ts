// تنظیمات کلی سایت از API جدید (v2) ساخته می‌شود:
// getSite() = محتوای صفحهٔ home + محتوای صفحهٔ global.
// دیگر هیچ وابستگی‌ای به /landing/site/ وجود ندارد.

import { getPage, type ContentMap } from "./content";

/** نگاشت تخت کلیدهای home و global؛ کلیدهای home اولویت دارند. */
export async function getSite(): Promise<ContentMap> {
  const [global, home] = await Promise.all([getPage("global"), getPage("home")]);
  return { ...global, ...home };
}

/** شمارهٔ موبایل را به نمایش فارسی (اعداد فارسی) تبدیل می‌کند. */
export function toFaDigits(s: string): string {
  return String(s ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
