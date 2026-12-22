import { getSite, pageCopy } from "@/lib/pages";
import { editor, questions } from "@/lib/editor";
import { JsonLd, faqPage } from "@/lib/jsonld";
import { FEATURE_FAQS } from "./faqs";
import FeaturesClient from "./features-client";

export default async function FeaturesPage({ searchParams }: { searchParams: Promise<{ cms_preview?: string }> }) {
  const { cms_preview } = await searchParams;
  const [copy, site] = await Promise.all([pageCopy("features", cms_preview), getSite()]);
  const faqs = editor(copy).show("faq") ? questions(copy, FEATURE_FAQS) : [];
  return (
    <>
      {cms_preview && <meta name="robots" content="noindex,nofollow" />}
      {faqs.length > 0 && <JsonLd data={faqPage(faqs)} />}
      <FeaturesClient copy={copy} faqs={faqs} features={site.features} />
    </>
  );
}
