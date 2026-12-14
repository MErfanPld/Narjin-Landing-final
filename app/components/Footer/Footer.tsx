import Link from "next/link";
import type { SiteSettings } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "خانه" },
  { href: "/features", label: "امکانات" },
  { href: "/pricing", label: "تعرفه‌ها" },
  { href: "/blog", label: "آموزش‌ها" },
  { href: "/about", label: "درباره ما" },
];

const productLinks = [
  { href: "/features", label: "دموی آنلاین نوبت‌دهی" },
  { href: "/#faq", label: "سوالات متداول" },
  { href: "/#contact", label: "پشتیبانی ۲۴ ساعته" },
  { href: "/blog", label: "مجله مدیریت سالن و آرایشگاه" },
];

const linkClass =
  "block font-body text-body-sm text-soft-mint/80 transition-colors hover:text-mint";
const columnTitleClass = "font-headline text-label-lg text-mint mb-3 sm:mb-4";

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative overflow-hidden bg-deep-forest text-on-deep-forest border-t border-dark-green pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:grid-cols-12 lg:gap-x-10 border-b border-dark-green pb-10 sm:pb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4 flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-3 self-start">
              <img
                src="/images/logo-main.png"
                alt="لوگوی نارژین"
                className="logo-white w-10 h-10 object-contain shrink-0"
              />
              <span className="font-headline text-headline-md text-white leading-none">
                نارژین
              </span>
            </Link>
            <p className="font-body text-body-sm text-soft-mint/80 w-full max-w-[28rem] leading-7 text-pretty">
              {settings.footer_description ||
                "پلتفرم جامع مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی آنلاین در ایران؛ طراحی‌شده برای آرامش مدیران، نظم پرسنل و تجربه لوکس مشتریان."}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اینستاگرام نارژین"
                  className="w-10 h-10 rounded-full bg-dark-green border border-accent/40 flex items-center justify-center text-mint hover:bg-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    photo_camera
                  </span>
                </a>
              )}
              {settings.telegram && (
                <a
                  href={settings.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تلگرام نارژین"
                  className="w-10 h-10 rounded-full bg-dark-green border border-accent/40 flex items-center justify-center text-mint hover:bg-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    send
                  </span>
                </a>
              )}
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="واتساپ نارژین"
                  className="w-10 h-10 rounded-full bg-dark-green border border-accent/40 flex items-center justify-center text-mint hover:bg-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    chat
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="دسترسی سریع" className="flex flex-col lg:col-span-2">
            <h3 className={columnTitleClass}>دسترسی سریع</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Product & support */}
          <nav aria-label="محصول و پشتیبانی" className="flex flex-col lg:col-span-3">
            <h3 className={columnTitleClass}>محصول و پشتیبانی</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {productLinks.map((link) => (
                <Link key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3 flex flex-col min-w-0">
            <h3 className={columnTitleClass}>ارتباط با ما</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2 font-body text-body-sm text-soft-mint/80 hover:text-mint tabular-nums text-start"
                >
                  <span
                    className="material-symbols-outlined text-label-lg text-accent shrink-0"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span dir="ltr">{settings.phone}</span>
                </a>
              )}
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2 font-mono text-body-sm text-soft-mint/80 hover:text-mint text-start break-all"
                >
                  <span
                    className="material-symbols-outlined text-label-lg text-accent shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span dir="ltr">{settings.email}</span>
                </a>
              )}
              <p className="flex items-start gap-2 font-body text-body-sm text-soft-mint/80 leading-6">
                <span
                  className="material-symbols-outlined text-label-lg text-accent shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>پاسخ‌گویی پشتیبانی: شنبه تا پنجشنبه، ۹ تا ۲۰</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-mint/70 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <span className="font-body text-body-sm">© ۱۴۰۵ نارژین — تمامی حقوق محفوظ است.</span>
            <span className="hidden sm:inline text-accent/40" aria-hidden="true">
              |
            </span>
            <Link href="/terms" className="font-body text-body-sm hover:text-mint transition-colors">
              قوانین و مقررات
            </Link>
            <Link href="/privacy" className="font-body text-body-sm hover:text-mint transition-colors">
              حریم خصوصی
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
