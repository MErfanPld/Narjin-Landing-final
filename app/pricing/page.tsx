import { getSite, pageCopy } from "@/lib/pages";
import { questions, editor } from "@/lib/editor";
import { getPlans } from "@/lib/plans";
import PricingClient from "./pricing-client";
import { JsonLd, faqPage } from "@/lib/jsonld";
import { pricingFaqs } from "./faqs";

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ cms_preview?: string }> }) {
  const { cms_preview } = await searchParams;
  const [{ settings }, plans, copy] = await Promise.all([getSite(), getPlans(), pageCopy("pricing", cms_preview)]);
  const { text, show } = editor(copy);
  const trial = text("trial_text", settings.pricing_trial_text);
  const faqs = show("faq") ? questions(copy, pricingFaqs(trial)) : [];
  return (
    <>
      {cms_preview && <meta name="robots" content="noindex,nofollow" />}
      {faqs.length > 0 && <JsonLd data={faqPage(faqs)} />}
      <PricingClient copy={copy} trialText={trial} initialPlans={plans} faqs={faqs} />
    </>
  );
}
