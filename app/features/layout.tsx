import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd, breadcrumb, faqPage } from "@/lib/jsonld";
<<<<<<< HEAD
import { FEATURE_FAQS } from "./faqs";

const title = "امکانات نرم‌افزار مدیریت سالن زیبایی و آرایشگاه | نارژین";
const description =
  "رزرو آنلاین با لینک اختصاصی، تقویم نوبت‌ها، پرونده مشتری، مدیریت کارکنان و گزارش درآمد سالن زیبایی و آرایشگاه در یک پنل فارسی. ۱۴ روز رایگان شروع کنید.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/features" },
  openGraph: { type: "website", locale: "fa_IR", siteName: "نارژین", url: "/features", title, description, images: [{ url: "/images/logo-main.png", width: 1280, height: 1280, alt: "لوگوی نارژین" }] },
};

export default function FeaturesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumb([{ name: "امکانات", path: "/features" }]), faqPage(FEATURE_FAQS)]} />
=======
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
>>>>>>> origin/main
      {children}
    </>
  );
}
