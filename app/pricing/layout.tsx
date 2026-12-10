import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd, breadcrumb } from "@/lib/jsonld";
import { getPage, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "pricing"));
}

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "تعرفه", path: "/pricing" }])} />
      {children}
    </>
  );
}
