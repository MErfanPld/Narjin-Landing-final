import { pageCopy } from "@/lib/pages";
import { editor, questions } from "@/lib/editor";
import { JsonLd, faqPage } from "@/lib/jsonld";
import { FEATURE_FAQS } from "./faqs";
import FeaturesClient from "./features-client";

export default async function FeaturesPage() {
  const copy = await pageCopy("features");
  const faqs = editor(copy).show("faq") ? questions(copy, FEATURE_FAQS) : [];
  return (
    <>
      {faqs.length > 0 && <JsonLd data={faqPage(faqs)} />}
      <FeaturesClient copy={copy} faqs={faqs} />
    </>
  );
}
