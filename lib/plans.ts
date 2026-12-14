import type { Plan } from "./api";

/** لیست پلن‌ها از API نارژین (سمت سرور، با revalidate). */
const PLANS_URL = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/plans/`;

export async function getPlans(): Promise<Plan[] | null> {
  try {
    const res = await fetch(PLANS_URL, {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? (data as Plan[]) : null;
  } catch {
    return null;
  }
}
