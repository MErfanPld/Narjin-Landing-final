import type { Metadata } from "next";
import { getPage, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";
import LegalDocument from "@/app/components/LegalDocument";

export const revalidate = 10;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "terms"));
}

export default async function TermsPage() {
  const [legal, global] = await Promise.all([getPage("legal"), getPage("global")]);
  return (
    <LegalDocument
      prefix="terms"
      c={legal}
      global={global}
      other={{ href: "/privacy", label: "مشاهده سیاست حریم خصوصی" }}
    />
  );
}
