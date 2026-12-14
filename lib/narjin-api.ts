// نقطهٔ اتصال یکپارچه به API نارژین.
// مسیرهای عمومی لندینگ (بدون توکن) در این ماژول پوشش داده شده‌اند.
// مسیرهای مدیریتی (business, employees, services, slots, reservations, payments,
// packages, sliders, working_hours, comments, notifications, reports, dashboard, acl, accounts)
// نیازمند Authorization: Bearer <access_token> (JWT) و معمولاً business_code/random_code هستند؛
// برای پنل مدیریت/اپ سالن استفاده می‌شوند و روی لندینگ عمومی مصرف نمی‌شوند.

export const API_BASE = process.env.NARJIN_API_URL ?? "https://api.narjin.ir";

export function authHeaders(token?: string): HeadersInit {
  const h: Record<string, string> = { accept: "application/json" };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** fetch عمومی با timeout و revalidate (سمت سرور) */
export async function apiFetch<T = unknown>(
  path: string,
  init: { method?: HttpMethod; body?: unknown; token?: string; revalidate?: number; timeoutMs?: number } = {},
): Promise<T | null> {
  const { method = "GET", body, token, revalidate = 60, timeoutMs = 8000 } = init;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        ...authHeaders(token),
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      next: { revalidate },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ---- endpointهای عمومی لندینگ ----
export const LandingEndpoints = {
  site: "/landing/site/",
  content: (page: string) => `/landing/content/${encodeURIComponent(page)}/`,
  plans: "/landing/plans/",
  articles: "/landing/article/",
  article: (slug: string) => `/landing/article/${encodeURIComponent(slug)}/`,
  contact: "/landing/contact/",
  heroVideo: "/landing/hero-video/",
  subscription: "/landing/subscription/",
} as const;
