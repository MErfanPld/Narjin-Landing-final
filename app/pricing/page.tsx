import type { Metadata } from "next";
import { getSite } from "@/lib/site";
import { getPlans } from "@/lib/plans";
import { getPageContent, pageMetadata, t } from "@/lib/content";
import PricingClient from "./pricing-client";
import { JsonLd, faqPage } from "@/lib/jsonld";
import { pricingFaqs } from "./faqs";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("pricing");
  return pageMetadata(page, {
    canonical: "/pricing",
    keywords: [
      "تعرفه نرم‌افزار سالن زیبایی",
      "قیمت نوبت‌دهی آنلاین",
      "پلن نارژین",
      "تست رایگان نرم‌افزار آرایشگاه",
    ],
  });
}

export default async function PricingPage() {
  const [site, plans, page] = await Promise.all([
    getSite(),
    getPlans(),
    getPageContent("pricing"),
  ]);
  const trialText =
    t(page.map, "trial_text") ||
    site.settings.pricing_trial_text ||
    "۱۴ روز اول کاملاً رایگان است؛ با تمامی ویژگی‌ها و بدون نیاز به کارت بانکی.";
  const faqs = pricingFaqs(trialText);
  return (
    <>
      <JsonLd data={faqPage(faqs)} />
      <PricingClient trialText={trialText} initialPlans={plans} faqs={faqs} />
    </>
  );
}
