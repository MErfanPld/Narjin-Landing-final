import { getPage, arr } from "@/lib/content";
import { getPlans } from "@/lib/plans";
import PricingClient from "./pricing-client";
import { JsonLd, faqPage } from "@/lib/jsonld";

// متن‌ها و پلن‌ها از API می‌آیند و هر ۱۰ ثانیه تازه می‌شوند.
export const revalidate = 10;

export default async function PricingPage() {
  const [c, plans] = await Promise.all([getPage("pricing"), getPlans()]);
  const faqs = arr<{ question: string; answer: string; is_visible?: boolean }>(c, "faq.items").filter(
    (f) => f.is_visible !== false,
  );
  return (
    <>
      {faqs.length > 0 && <JsonLd data={faqPage(faqs)} />}
      <PricingClient c={c} initialPlans={plans} />
    </>
  );
}
