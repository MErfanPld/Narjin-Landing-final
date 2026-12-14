import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd, breadcrumb } from "@/lib/jsonld";
<<<<<<< HEAD

const title = "قیمت نرم‌افزار مدیریت سالن زیبایی و آرایشگاه | تعرفه پلن‌های نارژین";
const description =
  "تعرفه و مقایسهٔ پلن‌های نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین: امکانات هر پلن، دورهٔ آزمایشی ۱۴ روزه و روش پرداخت. سالن و آرایشگاه خود را رایگان بسازید.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { type: "website", locale: "fa_IR", siteName: "نارژین", url: "/pricing", title, description, images: [{ url: "/images/logo-main.png", width: 1280, height: 1280, alt: "لوگوی نارژین" }] },
};
=======
import { getPage, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "pricing"));
}
>>>>>>> origin/main

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "تعرفه", path: "/pricing" }])} />
      {children}
    </>
  );
}
