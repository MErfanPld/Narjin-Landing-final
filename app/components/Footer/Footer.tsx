import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import Link from "next/link";
import type { SiteSettings } from "@/lib/site";

const linkClass = "block font-body text-body-sm text-soft-mint/80 transition-colors hover:text-mint";
const columnTitleClass = "font-headline text-label-lg text-mint mb-3 sm:mb-4";

export default function Footer({ copy, settings }: { copy: Copy; settings: SiteSettings }) {
  const { text, link, show } = editor(copy);
  const quickLinks = [
    { href: link("footer.href", "/"), label: text("footer.label", "خانه"), visible: show("footer.href") },
    { href: link("footer.href2", "/features"), label: text("footer.label2", "امکانات"), visible: show("footer.href2") },
    { href: link("footer.href3", "/pricing"), label: text("footer.label3", "تعرفه‌ها"), visible: show("footer.href3") },
    { href: link("footer.href4", "/blog"), label: text("footer.label4", "آموزش‌ها"), visible: show("footer.href4") },
    { href: link("footer.href5", "/about"), label: text("footer.label5", "درباره ما"), visible: show("footer.href5") },
  ];
  const productLinks = [
    {
      href: link("footer.href6", "/features"),
      label: text("footer.label6", "دموی آنلاین نوبت‌دهی"),
      visible: show("footer.href6"),
    },
    {
      href: link("footer.href7", "/#faq"),
      label: text("footer.label7", "سوالات متداول"),
      visible: show("footer.href7"),
    },
    {
      href: link("footer.href8", "/#contact"),
      label: text("footer.label8", "پشتیبانی ۲۴ ساعته"),
      visible: show("footer.href8"),
    },
    {
      href: link("footer.href9", "/blog"),
      label: text("footer.label9", "مجله مدیریت سالن و آرایشگاه"),
      visible: show("footer.href9"),
    },
  ];
  return (
    <footer className="relative overflow-hidden bg-deep-forest text-on-deep-forest border-t border-dark-green pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:grid-cols-12 lg:gap-x-10 border-b border-dark-green pb-10 sm:pb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4 flex flex-col items-start gap-4">
            {show("footer.href10") && (
              <Link href={link("footer.href10", "/")} className="flex items-center gap-3 self-start">
                {show("footer.src") && (
                  <PageImage
                    logo
                    src={link("footer.src", "/images/logo-main.png")}
                    alt={text("footer.alt", "لوگوی نارژین")}
                    className="logo-white w-10 h-10 object-contain shrink-0"
                  />
                )}
                <span className="font-headline text-headline-md text-white leading-none">
                  {text("footer.caption", "نارژین")}
                </span>
              </Link>
            )}
            <p className="font-body text-body-sm text-soft-mint/80 w-full max-w-[28rem] leading-7 text-pretty">
              {text("footer.description", settings.footer_description) ||
                "پلتفرم جامع مدیریت سالن زیبایی و آرایشگاه و نوبت‌دهی آنلاین در ایران؛ طراحی‌شده برای آرامش مدیران، نظم پرسنل و تجربه لوکس مشتریان."}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={text("footer.aria_label", "اینستاگرام نارژین")}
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
                  aria-label={text("footer.aria_label2", "تلگرام نارژین")}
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
                  aria-label={text("footer.aria_label3", "واتساپ نارژین")}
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
          <nav aria-label={text("footer.aria_label4", "دسترسی سریع")} className="flex flex-col lg:col-span-2">
            <h3 className={columnTitleClass}>{text("footer.subheading", "دسترسی سریع")}</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {quickLinks
                .filter((item) => item.visible)
                .map((link) => (
                  <Link key={link.href} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ))}
            </div>
          </nav>

          {/* Product & support */}
          <nav aria-label={text("footer.aria_label5", "محصول و پشتیبانی")} className="flex flex-col lg:col-span-3">
            <h3 className={columnTitleClass}>{text("footer.subheading2", "محصول و پشتیبانی")}</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {productLinks
                .filter((item) => item.visible)
                .map((link) => (
                  <Link key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ))}
            </div>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3 flex flex-col min-w-0">
            <h3 className={columnTitleClass}>{text("footer.subheading3", "ارتباط با ما")}</h3>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2 font-body text-body-sm text-soft-mint/80 hover:text-mint tabular-nums text-start"
                >
                  <span className="material-symbols-outlined text-label-lg text-accent shrink-0" aria-hidden="true">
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
                  <span className="material-symbols-outlined text-label-lg text-accent shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <span dir="ltr">{settings.email}</span>
                </a>
              )}
              <p className="flex items-start gap-2 font-body text-body-sm text-soft-mint/80 leading-6">
                <span className="material-symbols-outlined text-label-lg text-accent shrink-0" aria-hidden="true">
                  schedule
                </span>
                <span>{text("footer.caption2", "پاسخ‌گویی پشتیبانی: شنبه تا پنجشنبه، ۹ تا ۲۰")}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-mint/70 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <span className="font-body text-body-sm">
              {text("footer.caption3", "© ۱۴۰۵ نارژین — تمامی حقوق محفوظ است.")}
            </span>
            <span className="hidden sm:inline text-accent/40" aria-hidden="true">
              |
            </span>
            {show("footer.href11") && (
              <Link
                href={link("footer.href11", "/terms")}
                className="font-body text-body-sm hover:text-mint transition-colors"
              >
                {text("footer.button", "قوانین و مقررات")}
              </Link>
            )}
            {show("footer.href12") && (
              <Link
                href={link("footer.href12", "/privacy")}
                className="font-body text-body-sm hover:text-mint transition-colors"
              >
                {text("footer.button2", "حریم خصوصی")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
