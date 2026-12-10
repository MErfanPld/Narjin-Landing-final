import { Metadata } from "next";
import Hero from "./components/home/hero";
import ProductVideo from "./components/home/product-video";
import Features from "./components/home/features";
import Comparison from "./components/home/comparison";
import Testimonials from "./components/home/testimonials";
import PricingTeaser from "./components/home/pricing-teaser";
import TrialBanner from "./components/home/trial-banner";
import Faq from "./components/home/faq";
import ContactForm from "./components/home/contact-form";
import { getPage, arr, seoFor } from "@/lib/content";
import { JsonLd, SITE_URL, faqPage } from "@/lib/jsonld";
import { metadataFrom } from "@/lib/seo-meta";

// محتوا از API v2 می‌آید و هر ۱۰ ثانیه تازه می‌شود تا تغییرات پنل سریع دیده شود.
export const revalidate = 10;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "home"));
}

export default async function Home() {
  const [home, global, seo] = await Promise.all([
    getPage("home"),
    getPage("global"),
    getPage("seo"),
  ]);
  const c = { ...global, ...home };
  const faqs = arr<{ question: string; answer: string; is_visible?: boolean }>(home, "faq.items").filter(
    (f) => f.is_visible !== false,
  );

  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "نارژین",
            url: SITE_URL,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "fa-IR",
            description: seoFor(seo, "home").description,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          ...(faqs.length ? [faqPage(faqs)] : []),
        ]}
      />
      <Hero c={c} />
      <ProductVideo c={c} />
      <Features c={c} />
      <Comparison c={c} />
      <Testimonials c={c} />
      <PricingTeaser c={c} />
      <TrialBanner c={c} />
      <Faq c={c} />
      <ContactForm c={c} />
    </main>
  );
}
