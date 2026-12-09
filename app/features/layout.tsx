import type { ReactNode } from "react";
import { JsonLd, breadcrumb, faqPage } from "@/lib/jsonld";
import { FEATURE_FAQS } from "./faqs";

export default function FeaturesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "خانه", path: "/" },
            { name: "امکانات", path: "/features" },
          ]),
          faqPage(FEATURE_FAQS),
        ]}
      />
      {children}
    </>
  );
}
