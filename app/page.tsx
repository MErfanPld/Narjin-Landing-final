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
import { getSite } from "@/lib/site";
import { JsonLd, SITE_URL, faqPage } from "@/lib/jsonld";

const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "نرم‌افزار مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی | نارژین",
  description:
    "با نرم‌افزار مدیریت سالن زیبایی و آرایشگاه نارژین، نوبت‌ها، مشتریان، کارکنان و گزارش‌های مالی سالن و آرایشگاه خود را مدیریت کنید و رزرو آنلاین را ساده‌تر کنید.",
  keywords: [
    "نرم‌افزار مدیریت سالن زیبایی و آرایشگاه",
    "نرم‌افزار نوبت‌دهی سالن زیبایی و آرایشگاه",
    "مدیریت آرایشگاه",
    "رزرو آنلاین سالن زیبایی و آرایشگاه",
    "گزارش‌گیری مالی سالن زیبایی و آرایشگاه",
    "نارژین",
  ],
  robots: "index, follow",
  openGraph: {
    title: "نرم‌افزار مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی | نارژین",
    description:
      "نوبت‌دهی آنلاین، مدیریت مشتریان و کارکنان و گزارش‌های مالی سالن زیبایی و آرایشگاه با نارژین.",
    type: "website",
    locale: "fa_IR",
    url: "https://narjin.ir/",
    siteName: "نارژین",
  },
};

// محتوا از API (پنل مدیریت) می‌آید و هر ۶۰ ثانیه تازه می‌شود
export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const [{ settings }, page] = await Promise.all([
    getSite(),
    import("@/lib/content").then((m) => m.getPageContent("home")),
  ]);
  const title = page.seo.title || settings.meta_title || metadata.title;
  const description = page.seo.description || settings.meta_description || metadata.description;
  return {
    ...metadata,
    title,
    description,
    openGraph: {
      ...metadata.openGraph,
      title: typeof title === "string" ? title : settings.meta_title,
      description: typeof description === "string" ? description : settings.meta_description,
      images: [{ url: "/images/logo-main.png", width: 1280, height: 1280, alt: "لوگوی نارژین" }],
    },
  };
}

export default async function Home() {
  const site = await getSite();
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
            description: site.settings.meta_description,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          ...(site.faqs.length ? [faqPage(site.faqs)] : []),
        ]}
      />
      <Hero site={site} />
      <ProductVideo site={site} />
      <Features site={site} />
      <Comparison site={site} />
      <Testimonials site={site} />
      <PricingTeaser site={site} />
      <TrialBanner settings={site.settings} />
      <Faq site={site} />
      <ContactForm site={site} />
    </main>
  );
}
