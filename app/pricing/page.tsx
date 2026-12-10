import { getSite } from "@/lib/site";
import { getPlans } from "@/lib/plans";
import PricingClient from "./pricing-client";
import { JsonLd, faqPage } from "@/lib/jsonld";
import { pricingFaqs } from "./faqs";

// متن هشدار دورهٔ آزمایشی و پلن‌ها از API می‌آیند و هر ۱۰ ثانیه تازه می‌شوند
export const revalidate = 10;

export default async function PricingPage() {
  const [{ settings }, plans] = await Promise.all([getSite(), getPlans()]);
  const faqs = pricingFaqs(settings.pricing_trial_text);
  return (
    <>
      <JsonLd data={faqPage(faqs)} />
      <PricingClient trialText={settings.pricing_trial_text} initialPlans={plans} faqs={faqs} />
    </>
  );
}
