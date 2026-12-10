import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd, breadcrumb, faqPage } from "@/lib/jsonld";
import { getPage, arr, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "features"));
}

export default async function FeaturesLayout({ children }: { children: ReactNode }) {
  const c = await getPage("features");
  const faqs = arr<{ question: string; answer: string; is_visible?: boolean }>(c, "faq.items").filter(
    (f) => f.is_visible !== false,
  );
  return (
    <>
      <JsonLd data={[breadcrumb([{ name: "امکانات", path: "/features" }]), ...(faqs.length ? [faqPage(faqs)] : [])]} />
      {children}
    </>
  );
}
