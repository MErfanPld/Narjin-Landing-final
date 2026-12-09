import type { Metadata } from "next";
import { getPageContent, pageMetadata, t } from "@/lib/content";
import FeaturesClient from "./features-client";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("features");
  return pageMetadata(page, {
    canonical: "/features",
    keywords: [
      "امکانات نرم‌افزار سالن زیبایی",
      "نوبت‌دهی آنلاین",
      "مدیریت آرایشگاه",
      "پیامک یادآور نوبت",
      "گزارش مالی سالن",
      "نارژین",
    ],
  });
}

export default async function FeaturesPage() {
  const page = await getPageContent("features");
  const m = page.map;
  return (
    <FeaturesClient
      heroBadge={t(m, "hero.badge", "۱۵ قابلیت تخصصی مدیریت سالن و آرایشگاه")}
      heroTitle={t(m, "hero.title", "امکانات نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین")}
      heroSubtitle={t(
        m,
        "hero.subtitle",
        "از نوبت‌دهی آنلاین ۲۴ ساعته تا محاسبه خودکار پورسانت پرسنل و باشگاه وفاداری مشتریان؛ همه ابزارهایی که یک سالن و آرایشگاه مدرن نیاز دارد در یک پلتفرم یکپارچه.",
      )}
      primaryCtaText={t(m, "hero.primary_cta_text", "شروع ۱۴ روز تست رایگان")}
      primaryCtaUrl={t(m, "hero.primary_cta_url", "https://panel.narjin.ir")}
      secondaryCtaText={t(m, "hero.secondary_cta_text", "بررسی ۱۵ قابلیت")}
      secondaryCtaUrl={t(m, "hero.secondary_anchor", "#capabilities")}
    />
  );
}
