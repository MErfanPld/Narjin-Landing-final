import { pageMetadata } from "@/lib/pages";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd, breadcrumb } from "@/lib/jsonld";

const title = "امکانات نرم‌افزار مدیریت سالن زیبایی و آرایشگاه | نارژین";
const description =
  "رزرو آنلاین با لینک اختصاصی، تقویم نوبت‌ها، پرونده مشتری، مدیریت کارکنان و گزارش درآمد سالن زیبایی و آرایشگاه در یک پنل فارسی. ۱۴ روز رایگان شروع کنید.";

const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/features" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "نارژین",
    url: "/features",
    title,
    description,
    images: [{ url: "/images/logo-main.png", width: 1280, height: 1280, alt: "لوگوی نارژین" }],
  },
};

export function generateMetadata() {
  return pageMetadata("features", metadata);
}

export default function FeaturesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumb([{ name: "امکانات", path: "/features" }])]} />
      {children}
    </>
  );
}
