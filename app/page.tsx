import { getSite, pageCopy, pageMetadata } from "@/lib/pages";
import { editor } from "@/lib/editor";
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
    description: "نوبت‌دهی آنلاین، مدیریت مشتریان و کارکنان و گزارش‌های مالی سالن زیبایی و آرایشگاه با نارژین.",
    type: "website",
    locale: "fa_IR",
    url: "https://narjin.ir/",
    siteName: "نارژین",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSite();
  return pageMetadata("home", { ...metadata, title: settings.meta_title, description: settings.meta_description });
}

export default async function Home() {
  const [base, copy] = await Promise.all([getSite(), pageCopy("home")]);
  const { show, text, link } = editor(copy);
  const settings = { ...base.settings };
  for (const name of Object.keys(settings) as (keyof typeof settings)[]) {
    const read = name === "hero_cta_url" ? link : text;
    settings[name] = read("setting." + name, settings[name]);
  }
  const site = { ...base, settings };
  return (
    <main>
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">{site.settings.hero_title}</h1>
        </div>
      )}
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
            description: text("seo.description", site.settings.meta_description),
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          ...(show("faq") && site.faqs.length ? [faqPage(site.faqs)] : []),
        ]}
      />
      {show("hero") && <Hero copy={copy} site={site} />}
      {show("video") && <ProductVideo copy={copy} site={site} />}
      {show("features") && <Features copy={copy} site={site} />}
      {show("comparison") && <Comparison copy={copy} site={site} />}
      {show("testimonials") && <Testimonials copy={copy} site={site} />}
      {show("pricing") && <PricingTeaser copy={copy} site={site} />}
      {show("trial") && <TrialBanner copy={copy} settings={site.settings} />}
      {show("faq") && <Faq copy={copy} site={site} />}
      {show("contact") && <ContactForm copy={copy} site={site} />}
    </main>
  );
}
