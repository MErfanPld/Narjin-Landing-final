import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn/index.css";
import { getSite, getSiteError, pageCopy } from "@/lib/pages";
import { editor } from "@/lib/editor";
import type { CSSProperties } from "react";
import { headers } from "next/headers";
import "./globals.css";
import "./redesign.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { JsonLd, SITE_URL, intlPhone } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "نارژین | نرم‌افزار نوبت‌دهی و مدیریت سالن زیبایی و آرایشگاه",
  metadataBase: new URL("https://narjin.ir"),
  description:
    "نارژین نرم‌افزار تخصصی مدیریت سالن‌ها و آرایشگاه‌های زیبایی — رزرو آنلاین، مدیریت مشتریان، گزارش مالی و کارکنان",
  applicationName: "نارژین",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "نارژین",
    images: [{ url: "/images/logo-main.png", width: 1280, height: 1280, alt: "لوگوی نارژین" }],
  },
  twitter: { card: "summary", images: ["/images/logo-main.png"] },
  icons: {
    icon: [
      { url: "/images/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/images/logo-main.png", type: "image/png", sizes: "1280x1280" },
    ],
    apple: [{ url: "/images/apple-touch-icon.png", type: "image/png" }],
    shortcut: "/images/favicon-32.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const previewToken = (await headers()).get("x-narjin-global-preview") ?? undefined;
  const [site, copy, apiError] = await Promise.all([getSite(), pageCopy("global", previewToken), getSiteError()]);
  const { show, text, link } = editor(copy);
  const settings = { ...site.settings };
  for (const name of ["phone", "whatsapp", "email", "instagram", "telegram", "footer_description"] as const) {
    settings[name] = text("setting." + name, settings[name]);
  }
  const primary = text("brand.primary_color", "#004532");
  const gold = text("brand.gold_color", "#ab8754");
  const cream = text("brand.cream_color", "#f7f5ef");
  const colors: CSSProperties = {
    ...( /^#[0-9a-fA-F]{6}$/.test(primary) ? { "--nr-green": primary } : {} ),
    ...( /^#[0-9a-fA-F]{6}$/.test(gold) ? { "--nr-gold": gold } : {} ),
    ...( /^#[0-9a-fA-F]{6}$/.test(cream) ? { "--nr-cream": cream } : {} ),
  } as CSSProperties;
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="icon" href={link("brand.favicon", "/images/favicon-32.png")} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
      </head>
      <body className="site-shell antialiased" style={colors}>
        {previewToken && <meta name="robots" content="noindex,nofollow" />}
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "نارژین",
              url: SITE_URL,
              logo: `${SITE_URL}/images/logo-main.png`,
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  telephone: intlPhone(settings.phone),
                  email: settings.email || undefined,
                  availableLanguage: "fa",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "نارژین",
              inLanguage: "fa-IR",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]}
        />
        {show("nav") && <Navbar copy={copy} />}
        {apiError && <div role="alert" className="bg-amber-50 border-b border-amber-300 px-4 py-2 text-center text-sm text-amber-900">اطلاعات به‌روز سایت موقتاً در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.</div>}
        {children}
        {show("footer") && <Footer settings={settings} copy={copy} />}
      </body>
    </html>
  );
}
