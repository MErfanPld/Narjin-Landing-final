import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { getPage, arr, txt, seoFor } from "@/lib/content";
import { JsonLd, SITE_URL, intlPhone } from "@/lib/jsonld";
import { brandIcons, metadataFrom } from "@/lib/seo-meta";

// فونت اصلی سایت: Vazirmatn (طراحی جدید نارژین) — از Google Fonts با swap و preload خودکار.
const mainFont = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-main",
});

export async function generateMetadata(): Promise<Metadata> {
  const [global, seo] = await Promise.all([getPage("global"), getPage("seo")]);
  const data = seoFor(seo, "home");
  const base: Metadata = {
    metadataBase: new URL(txt(global, "brand.site_url", "https://narjin.ir")),
    applicationName: txt(global, "brand.name", "نارژین"),
    icons: brandIcons(global),
  };
  return metadataFrom(data, base);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [global, seo] = await Promise.all([getPage("global"), getPage("seo")]);
  const brandName = txt(global, "brand.name", "نارژین");
  const logo = txt(global, "brand.logo", "/images/logo-main.png");
  const favicon = txt(global, "brand.favicon", "/images/favicon-32.png");
  const appleIcon = txt(global, "brand.apple_touch_icon", "/images/apple-touch-icon.png");
  const navLinks = arr<{ label: string; link_url: string; is_visible?: boolean }>(global, "nav.links");
  const orgName = txt(seo, "organization.name", brandName);

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="icon" href={favicon} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href={appleIcon} />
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
      <body className={`${mainFont.variable} antialiased`}>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: orgName,
              url: txt(global, "brand.site_url", SITE_URL),
              logo: `${SITE_URL}${logo.startsWith("/") ? logo : `/${logo}`}`,
              sameAs: arr<{ url: string }>(seo, "organization.same_as").map((s) => s.url).filter(Boolean),
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  telephone: intlPhone(txt(global, "contact.phone")),
                  email: txt(global, "contact.email") || undefined,
                  availableLanguage: "fa",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: orgName,
              inLanguage: "fa-IR",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]}
        />
        <Navbar
          links={navLinks}
          ctaText={txt(global, "nav.cta_text", "شروع رایگان")}
          ctaUrl={txt(global, "nav.cta_url", "/pricing")}
          brandName={brandName}
          tagline={txt(global, "brand.tagline")}
          logo={logo}
        />
        {children}
        <Footer global={global} />
      </body>
    </html>
  );
}
