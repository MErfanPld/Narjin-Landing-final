<<<<<<< HEAD
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "سیاست حریم خصوصی | نارژین",
  description:
    "سیاست حریم خصوصی نارژین درباره جمع‌آوری، استفاده، نگهداری و حفاظت از اطلاعات کاربران و مشتریان سالن‌ها و آرایشگاه‌های زیبایی.",
};

const LAST_UPDATED = "۱۰ آذر ۱۴۰۵";

const toc = [
  { id: "p1", label: "مقدمه" },
  { id: "p2", label: "۱. اطلاعاتی که جمع‌آوری می‌کنیم" },
  { id: "p3", label: "۲. نحوه استفاده از اطلاعات" },
  { id: "p4", label: "۳. اطلاعات مشتریان سالن و آرایشگاه" },
  { id: "p5", label: "۴. پیامک‌ها و ارتباطات" },
  { id: "p6", label: "۵. کوکی‌ها و اطلاعات فنی" },
  { id: "p7", label: "۶. ارائه اطلاعات به اشخاص ثالث" },
  { id: "p8", label: "۷. نگهداری و حذف اطلاعات" },
  { id: "p9", label: "۸. امنیت اطلاعات" },
  { id: "p10", label: "۹. حقوق کاربران" },
  { id: "p11", label: "۱۰. حریم خصوصی کودکان" },
  { id: "p12", label: "۱۱. تغییرات سیاست" },
  { id: "p13", label: "۱۲. تماس" },
];

const pClass = "font-body text-body-md text-on-surface-variant leading-relaxed";
const ulClass =
  "list-disc pr-6 flex flex-col gap-2 font-body text-body-md text-on-surface-variant leading-relaxed";
const sectionClass = "flex flex-col gap-3 pt-6 border-t border-outline-variant scroll-mt-28";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-warm-ivory pt-20 pb-20 sm:pb-24">
      {/* Document header banner */}
      <section className="bg-deep-forest text-on-deep-forest py-12 sm:py-14 mb-10 sm:mb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-3">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 font-label text-label-sm text-mint/80"
          >
            <Link href="/" className="hover:text-mint">
              خانه
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-mint">حریم خصوصی</span>
          </nav>
          <h1 className="mt-1 font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest">
            سیاست حفظ حریم خصوصی نارژین
          </h1>
          <span className="font-body text-body-sm text-accent tabular-nums">
            آخرین به‌روزرسانی: {LAST_UPDATED}
          </span>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky TOC */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-surface-container border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-on-surface">فهرست بخش‌ها</h2>
            <nav aria-label="فهرست بخش‌ها" className="flex flex-col gap-2.5">
              {toc.map((item, i) => (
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
          <section id="p1" className="flex flex-col gap-3 scroll-mt-28">
            <h2 className="font-headline text-headline-md text-on-surface">مقدمه</h2>
            <p className={pClass}>
              در نارژین، حفاظت از اطلاعات کاربران و مشتریان سالن‌ها و آرایشگاه‌ها اهمیت دارد. این صفحه توضیح
              می‌دهد چه اطلاعاتی ممکن است پردازش شوند و برای چه اهدافی استفاده می‌شوند.
            </p>
          </section>

          <section id="p2" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۱. اطلاعاتی که جمع‌آوری می‌کنیم
            </h2>
            <ul className={ulClass}>
              <li>اطلاعات حساب کاربری و تماس (نام، تلفن، ایمیل در صورت ثبت)</li>
              <li>اطلاعات سالن و آرایشگاه، کارکنان و خدمات تعریف‌شده در پنل</li>
              <li>اطلاعات نوبت و مشتریان سالن و آرایشگاه که کاربر ثبت می‌کند</li>
              <li>اطلاعات مرتبط با اشتراک و پرداخت، در حد لازم برای ارائه خدمت</li>
              <li>اطلاعات فنی ضروری برای امنیت و رفع خطا</li>
            </ul>
            <p className={pClass}>
              داده‌های فرم تماس لندینگ برای پاسخ‌گویی به درخواست شما استفاده می‌شود.
            </p>
          </section>

          <section id="p3" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۲. نحوه استفاده از اطلاعات
            </h2>
            <ul className={ulClass}>
              <li>ارائه رزرو آنلاین و مدیریت نوبت‌ها</li>
              <li>مدیریت مشتریان و کارکنان در پنل</li>
              <li>نمایش گزارش‌های مرتبط با عملکرد سالن و آرایشگاه</li>
              <li>پشتیبانی و پاسخ به درخواست‌ها</li>
              <li>حفظ امنیت و پایداری سامانه</li>
            </ul>
          </section>

          <section id="p4" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۳. اطلاعات مشتریان سالن و آرایشگاه
            </h2>
            <p className={pClass}>
              اطلاعات مشتریان ممکن است توسط مدیر سالن و آرایشگاه برای نوبت‌دهی ثبت شود. دسترسی تابع نقش‌های
              پنل است. سالن و آرایشگاه مسئول رعایت قوانین مربوط به داده‌های مشتریان خود است.
            </p>
          </section>

          <section id="p5" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۴. پیامک‌ها و ارتباطات</h2>
            <p className={pClass}>
              در پلن‌هایی که پیامک فعال است، پیام‌هایی مانند تأیید یا یادآوری نوبت ممکن است ارسال
              شود. برای پرسش درباره تنظیمات، از پشتیبانی استفاده کنید. روش‌هایی که در پنل
              پیاده‌سازی نشده‌اند وعده داده نمی‌شوند.
            </p>
          </section>

          <section id="p6" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۵. کوکی‌ها و اطلاعات فنی
            </h2>
            <p className={pClass}>
              برای کارکرد سایت و پنل ممکن است از کوکی یا فضای ذخیره مرورگر و نشست استفاده شود. اگر
              ابزار تحلیل یا تبلیغات شخص ثالث به‌طور مشخص فعال نباشد، به‌عنوان خدمت قطعی اعلام
              نمی‌شود.
            </p>
          </section>

          <section id="p7" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۶. ارائه اطلاعات به اشخاص ثالث
            </h2>
            <p className={pClass}>
              ممکن است برای میزبانی، پرداخت یا پیامک به ارائه‌دهندگان فنی نیاز باشد. انتقال محدود
              به هدف ارائه همان خدمت است. نام دقیق ارائه‌دهندگان باید بر اساس معماری واقعی مستند
              شود.
            </p>
          </section>

          <section id="p8" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۷. نگهداری و حذف اطلاعات
            </h2>
            <p className={pClass}>
              اطلاعات تا زمان لازم برای ارائه خدمت، پشتیبانی یا الزامات قانونی نگهداری می‌شوند.
              درخواست اصلاح یا حذف از طریق تماس پیگیری می‌شود. حذف فوری از همه نسخه‌های پشتیبان
              تضمین نمی‌شود مگر فرآیند رسمی تعریف شده باشد.
            </p>
          </section>

          <section id="p9" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۸. امنیت اطلاعات</h2>
            <p className={pClass}>
              اقدامات متعارف فنی و سازمانی در حد امکانات زیرساخت به کار گرفته می‌شود. امنیت مطلق
              تضمین نمی‌شود.
            </p>
          </section>

          <section id="p10" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۹. حقوق و درخواست‌های کاربران
            </h2>
            <p className={pClass}>
              برای دسترسی، اصلاح یا حذف اطلاعات حساب، از ایمیل یا فرم تماس استفاده کنید. رسیدگی در
              حد امکانات عملیاتی و الزامات قانونی انجام می‌شود.
            </p>
          </section>

          <section id="p11" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۱۰. حریم خصوصی کودکان
            </h2>
            <p className={pClass}>
              مخاطب اصلی خدمات، مدیران و کارکنان سالن و آرایشگاه هستند. پردازش داده‌های افراد زیر سن قانونی
              در صورت طرح، باید مطابق مقررات و با مسئولیت کاربر سالن و آرایشگاه باشد.
            </p>
          </section>

          <section id="p12" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱۱. تغییرات سیاست</h2>
            <p className={pClass}>
              این سیاست ممکن است به‌روزرسانی شود. تاریخ آخرین به‌روزرسانی در بالای صفحه درج
              می‌شود.
            </p>
          </section>

          <section id="p13" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱۲. تماس</h2>
            <ul className={ulClass}>
              <li>
                ایمیل:{" "}
                <a href="mailto:info@narjin.ir" className="font-semibold text-primary hover:underline" dir="ltr">
                  info@narjin.ir
                </a>
              </li>
              <li>
                تلفن:{" "}
                <a href="tel:09912146083" className="font-semibold text-primary hover:underline tabular-nums">
                  ۰۹۹۱۲۱۴۶۰۸۳
                </a>
              </li>
              <li>
                <Link href="/#contact" className="font-semibold text-primary underline-offset-2 hover:underline">
                  فرم تماس
                </Link>
              </li>
            </ul>
            <p className={pClass}>
              همچنین{" "}
              <Link href="/terms" className="font-semibold text-primary underline-offset-2 hover:underline">
                قوانین و مقررات
              </Link>{" "}
              را مطالعه کنید.
            </p>
          </section>

          <a
            href="#p1"
            className="font-label text-label-md text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
          >
            بازگشت به بالا
          </a>
        </article>
      </div>
    </main>
=======
import type { Metadata } from "next";
import { getPage, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";
import LegalDocument from "@/app/components/LegalDocument";

export const revalidate = 10;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "privacy"));
}

export default async function PrivacyPage() {
  const [legal, global] = await Promise.all([getPage("legal"), getPage("global")]);
  return (
    <LegalDocument
      prefix="privacy"
      c={legal}
      global={global}
      other={{ href: "/terms", label: "مشاهده قوانین و مقررات" }}
    />
>>>>>>> origin/main
  );
}
