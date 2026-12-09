import type { ReactNode } from "react";
import { JsonLd, breadcrumb } from "@/lib/jsonld";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "خانه", path: "/" },
            { name: "آموزش‌ها", path: "/blog" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
