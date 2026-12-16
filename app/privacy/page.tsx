import { editor } from "@/lib/editor";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { Metadata } from "next";
import Link from "next/link";

const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "سیاست حریم خصوصی | نارژین",
  description:
    "سیاست حریم خصوصی نارژین درباره جمع‌آوری، استفاده، نگهداری و حفاظت از اطلاعات کاربران و مشتریان سالن‌ها و آرایشگاه‌های زیبایی.",
};

const pClass = "font-body text-body-md text-on-surface-variant leading-relaxed";
const ulClass = "list-disc pr-6 flex flex-col gap-2 font-body text-body-md text-on-surface-variant leading-relaxed";
const sectionClass = "flex flex-col gap-3 pt-6 border-t border-outline-variant scroll-mt-28";

export function generateMetadata() {
  return pageMetadata("privacy", metadata);
}

export default async function PrivacyPage() {
  const copy = await pageCopy("privacy");
  const { text, link, show } = editor(copy);
  const LAST_UPDATED = text("hero.label", "۱۰ آذر ۱۴۰۵");
  const toc = [
    { id: "p1", label: text("toc.label", "مقدمه") },
    { id: "p2", label: text("toc.label2", "۱. اطلاعاتی که جمع‌آوری می‌کنیم") },
    { id: "p3", label: text("toc.label3", "۲. نحوه استفاده از اطلاعات") },
    { id: "p4", label: text("toc.label4", "۳. اطلاعات مشتریان سالن و آرایشگاه") },
    { id: "p5", label: text("toc.label5", "۴. پیامک‌ها و ارتباطات") },
    { id: "p6", label: text("toc.label6", "۵. کوکی‌ها و اطلاعات فنی") },
    { id: "p7", label: text("toc.label7", "۶. ارائه اطلاعات به اشخاص ثالث") },
    { id: "p8", label: text("toc.label8", "۷. نگهداری و حذف اطلاعات") },
    { id: "p9", label: text("toc.label9", "۸. امنیت اطلاعات") },
    { id: "p10", label: text("toc.label10", "۹. حقوق کاربران") },
    { id: "p11", label: text("toc.label11", "۱۰. حریم خصوصی کودکان") },
    { id: "p12", label: text("toc.label12", "۱۱. تغییرات سیاست") },
    { id: "p13", label: text("toc.label13", "۱۲. تماس") },
  ];
  return (
    <main className="min-h-screen bg-warm-ivory pt-20 pb-20 sm:pb-24">
      {/* Document header banner */}
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">{text("hero.title", "سیاست حفظ حریم خصوصی نارژین")}</h1>
        </div>
      )}
      {show("hero") && (
        <section className="bg-deep-forest text-on-deep-forest py-12 sm:py-14 mb-10 sm:mb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-3">
            <nav
              aria-label={text("hero.aria_label", "مسیر صفحه")}
              className="flex flex-wrap items-center gap-2 font-label text-label-sm text-mint/80"
            >
              {show("hero.href") && (
                <Link href={link("hero.href", "/")} className="hover:text-mint">
                  {text("hero.button", "خانه")}
                </Link>
              )}
              <span aria-hidden="true">/</span>
              <span className="text-mint">{text("hero.caption", "حریم خصوصی")}</span>
            </nav>
            <h1 className="mt-1 font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest">
              {text("hero.title", "سیاست حفظ حریم خصوصی نارژین")}
            </h1>
            <span className="font-body text-body-sm text-accent tabular-nums">
              {text("hero.caption2", "آخرین به‌روزرسانی:")} {LAST_UPDATED}
            </span>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky TOC */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-surface-container border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-on-surface">{text("toc.heading", "فهرست بخش‌ها")}</h2>
            <nav aria-label={text("toc.aria_label", "فهرست بخش‌ها")} className="flex flex-col gap-2.5">
              {toc
                .filter((item) => show(item.id))
                .map((item, i) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={
                      i === 0
                        ? "font-label text-label-md text-primary border-r-2 border-primary pr-3 py-0.5"
                        : "font-body text-body-sm text-on-surface-variant hover:text-primary pr-3 py-0.5 transition-colors"
                    }
                  >
                    {item.label}
                  </a>
                ))}
            </nav>
          </div>
        </aside>

        {/* Privacy content */}
        <article className="lg:col-span-8 max-w-prose w-full rounded-2xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 lg:p-12 flex flex-col gap-8">
          {show("p1") && (
            <section id="p1" className="flex flex-col gap-3 scroll-mt-28">
              <h2 className="font-headline text-headline-md text-on-surface">{text("p1.heading", "مقدمه")}</h2>
              <p className={pClass}>
                {text(
                  "p1.body",
                  "در نارژین، حفاظت از اطلاعات کاربران و مشتریان سالن‌ها و آرایشگاه‌ها اهمیت دارد. این صفحه توضیح می‌دهد چه اطلاعاتی ممکن است پردازش شوند و برای چه اهدافی استفاده می‌شوند.",
                )}
              </p>
            </section>
          )}

          {show("p2") && (
            <section id="p2" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p2.heading", "۱. اطلاعاتی که جمع‌آوری می‌کنیم")}
              </h2>
              <ul className={ulClass}>
                <li>{text("p2.item", "اطلاعات حساب کاربری و تماس (نام، تلفن، ایمیل در صورت ثبت)")}</li>
                <li>{text("p2.item2", "اطلاعات سالن و آرایشگاه، کارکنان و خدمات تعریف‌شده در پنل")}</li>
                <li>{text("p2.item3", "اطلاعات نوبت و مشتریان سالن و آرایشگاه که کاربر ثبت می‌کند")}</li>
                <li>{text("p2.item4", "اطلاعات مرتبط با اشتراک و پرداخت، در حد لازم برای ارائه خدمت")}</li>
                <li>{text("p2.item5", "اطلاعات فنی ضروری برای امنیت و رفع خطا")}</li>
              </ul>
              <p className={pClass}>
                {text("p2.body", "داده‌های فرم تماس لندینگ برای پاسخ‌گویی به درخواست شما استفاده می‌شود.")}
              </p>
            </section>
          )}

          {show("p3") && (
            <section id="p3" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p3.heading", "۲. نحوه استفاده از اطلاعات")}
              </h2>
              <ul className={ulClass}>
                <li>{text("p3.item", "ارائه رزرو آنلاین و مدیریت نوبت‌ها")}</li>
                <li>{text("p3.item2", "مدیریت مشتریان و کارکنان در پنل")}</li>
                <li>{text("p3.item3", "نمایش گزارش‌های مرتبط با عملکرد سالن و آرایشگاه")}</li>
                <li>{text("p3.item4", "پشتیبانی و پاسخ به درخواست‌ها")}</li>
                <li>{text("p3.item5", "حفظ امنیت و پایداری سامانه")}</li>
              </ul>
            </section>
          )}

          {show("p4") && (
            <section id="p4" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p4.heading", "۳. اطلاعات مشتریان سالن و آرایشگاه")}
              </h2>
              <p className={pClass}>
                {text(
                  "p4.body",
                  "اطلاعات مشتریان ممکن است توسط مدیر سالن و آرایشگاه برای نوبت‌دهی ثبت شود. دسترسی تابع نقش‌های پنل است. سالن و آرایشگاه مسئول رعایت قوانین مربوط به داده‌های مشتریان خود است.",
                )}
              </p>
            </section>
          )}

          {show("p5") && (
            <section id="p5" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p5.heading", "۴. پیامک‌ها و ارتباطات")}
              </h2>
              <p className={pClass}>
                {text(
                  "p5.body",
                  "در پلن‌هایی که پیامک فعال است، پیام‌هایی مانند تأیید یا یادآوری نوبت ممکن است ارسال شود. برای پرسش درباره تنظیمات، از پشتیبانی استفاده کنید. روش‌هایی که در پنل پیاده‌سازی نشده‌اند وعده داده نمی‌شوند.",
                )}
              </p>
            </section>
          )}

          {show("p6") && (
            <section id="p6" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p6.heading", "۵. کوکی‌ها و اطلاعات فنی")}
              </h2>
              <p className={pClass}>
                {text(
                  "p6.body",
                  "برای کارکرد سایت و پنل ممکن است از کوکی یا فضای ذخیره مرورگر و نشست استفاده شود. اگر ابزار تحلیل یا تبلیغات شخص ثالث به‌طور مشخص فعال نباشد، به‌عنوان خدمت قطعی اعلام نمی‌شود.",
                )}
              </p>
            </section>
          )}

          {show("p7") && (
            <section id="p7" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p7.heading", "۶. ارائه اطلاعات به اشخاص ثالث")}
              </h2>
              <p className={pClass}>
                {text(
                  "p7.body",
                  "ممکن است برای میزبانی، پرداخت یا پیامک به ارائه‌دهندگان فنی نیاز باشد. انتقال محدود به هدف ارائه همان خدمت است. نام دقیق ارائه‌دهندگان باید بر اساس معماری واقعی مستند شود.",
                )}
              </p>
            </section>
          )}

          {show("p8") && (
            <section id="p8" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p8.heading", "۷. نگهداری و حذف اطلاعات")}
              </h2>
              <p className={pClass}>
                {text(
                  "p8.body",
                  "اطلاعات تا زمان لازم برای ارائه خدمت، پشتیبانی یا الزامات قانونی نگهداری می‌شوند. درخواست اصلاح یا حذف از طریق تماس پیگیری می‌شود. حذف فوری از همه نسخه‌های پشتیبان تضمین نمی‌شود مگر فرآیند رسمی تعریف شده باشد.",
                )}
              </p>
            </section>
          )}

          {show("p9") && (
            <section id="p9" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p9.heading", "۸. امنیت اطلاعات")}
              </h2>
              <p className={pClass}>
                {text(
                  "p9.body",
                  "اقدامات متعارف فنی و سازمانی در حد امکانات زیرساخت به کار گرفته می‌شود. امنیت مطلق تضمین نمی‌شود.",
                )}
              </p>
            </section>
          )}

          {show("p10") && (
            <section id="p10" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p10.heading", "۹. حقوق و درخواست‌های کاربران")}
              </h2>
              <p className={pClass}>
                {text(
                  "p10.body",
                  "برای دسترسی، اصلاح یا حذف اطلاعات حساب، از ایمیل یا فرم تماس استفاده کنید. رسیدگی در حد امکانات عملیاتی و الزامات قانونی انجام می‌شود.",
                )}
              </p>
            </section>
          )}

          {show("p11") && (
            <section id="p11" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p11.heading", "۱۰. حریم خصوصی کودکان")}
              </h2>
              <p className={pClass}>
                {text(
                  "p11.body",
                  "مخاطب اصلی خدمات، مدیران و کارکنان سالن و آرایشگاه هستند. پردازش داده‌های افراد زیر سن قانونی در صورت طرح، باید مطابق مقررات و با مسئولیت کاربر سالن و آرایشگاه باشد.",
                )}
              </p>
            </section>
          )}

          {show("p12") && (
            <section id="p12" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("p12.heading", "۱۱. تغییرات سیاست")}
              </h2>
              <p className={pClass}>
                {text(
                  "p12.body",
                  "این سیاست ممکن است به‌روزرسانی شود. تاریخ آخرین به‌روزرسانی در بالای صفحه درج می‌شود.",
                )}
              </p>
            </section>
          )}

          {show("p13") && (
            <section id="p13" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">{text("p13.heading", "۱۲. تماس")}</h2>
              <ul className={ulClass}>
                <li>
                  {text("p13.item", "ایمیل:")}{" "}
                  <a href="mailto:info@narjin.ir" className="font-semibold text-primary hover:underline" dir="ltr">
                    info@narjin.ir
                  </a>
                </li>
                <li>
                  {text("p13.item2", "تلفن:")}{" "}
                  <a href="tel:09912146083" className="font-semibold text-primary hover:underline tabular-nums">
                    ۰۹۹۱۲۱۴۶۰۸۳
                  </a>
                </li>
                <li>
                  {show("p13.href") && (
                    <Link
                      href={link("p13.href", "/#contact")}
                      className="font-semibold text-primary underline-offset-2 hover:underline"
                    >
                      {text("p13.button", "فرم تماس")}
                    </Link>
                  )}
                </li>
              </ul>
              <p className={pClass}>
                {text("p13.body", "همچنین")}{" "}
                {show("p13.href2") && (
                  <Link
                    href={link("p13.href2", "/terms")}
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {text("p13.button2", "قوانین و مقررات")}
                  </Link>
                )}{" "}
                {text("p13.body2", "را مطالعه کنید.")}
              </p>
            </section>
          )}

          {show("toc.href") && (
            <a
              href={link("toc.href", "#p1")}
              className="font-label text-label-md text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
            >
              {text("toc.button", "بازگشت به بالا")}
            </a>
          )}
        </article>
      </div>
    </main>
  );
}
