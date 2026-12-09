import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { getSite } from "@/lib/site";
import { JsonLd, SITE_URL, intlPhone } from "@/lib/jsonld";

// فونت اصلی سایت: Vazirmatn (طراحی جدید نارژین) — از Google Fonts با swap و preload خودکار.
const mainFont = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-main",
});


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
  const site = await getSite();
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          rel="icon"
          href="/images/favicon-32.png"
          type="image/png"
          sizes="32x32"
        />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';l.media='print';l.onload=function(){l.media='all';};document.head.appendChild(l);})();",
          }}
        />
        <noscript>
          <link
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
            rel="stylesheet"
          />
        </noscript>
      </head>
      <body
        className={`${mainFont.variable} antialiased`}
      >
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
                  telephone: intlPhone(site.settings.phone),
                  email: site.settings.email || undefined,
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
        <Navbar />
        {children}
        <Footer settings={site.settings} />
      </body>
    </html>
  );
}
