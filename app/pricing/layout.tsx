import type { ReactNode } from "react";
import { JsonLd, breadcrumb } from "@/lib/jsonld";

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "خانه", path: "/" },
            { name: "تعرفه‌ها", path: "/pricing" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
