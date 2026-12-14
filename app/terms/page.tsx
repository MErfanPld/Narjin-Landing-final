<<<<<<< HEAD
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "قوانین و مقررات | نارژین",
  description:
    "شرایط استفاده از خدمات نارژین، حساب کاربری، پلن‌ها، پرداخت، تعهدات کاربران و مسئولیت‌های طرفین.",
};

const LAST_UPDATED = "۱۰ آذر ۱۴۰۵";

const toc = [
  { id: "t1", label: "مقدمه" },
  { id: "t2", label: "۱. تعاریف" },
  { id: "t3", label: "۲. پذیرش شرایط" },
  { id: "t4", label: "۳. حساب کاربری" },
  { id: "t5", label: "۴. خدمات و پلن‌ها" },
  { id: "t6", label: "۵. پرداخت و بازگشت وجه" },
  { id: "t7", label: "۶. تعهدات کاربر" },
  { id: "t8", label: "۷. تعهدات نارژین" },
  { id: "t9", label: "۸. پیامک و ارتباطات" },
  { id: "t10", label: "۹. مالکیت معنوی" },
  { id: "t11", label: "۱۰. محدودیت مسئولیت" },
  { id: "t12", label: "۱۱. تعلیق و پایان حساب" },
  { id: "t13", label: "۱۲. تغییر قوانین" },
  { id: "t14", label: "۱۳. قانون حاکم و حل اختلاف" },
  { id: "t15", label: "۱۴. تماس" },
];

const pClass = "font-body text-body-md text-on-surface-variant leading-relaxed";
const ulClass =
  "list-disc pr-6 flex flex-col gap-2 font-body text-body-md text-on-surface-variant leading-relaxed";
const sectionClass = "flex flex-col gap-3 pt-6 border-t border-outline-variant scroll-mt-28";

export default function TermsPage() {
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
            <span className="text-mint">قوانین استفاده</span>
          </nav>
          <h1 className="mt-1 font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest">
            قوانین و شرایط استفاده از پلتفرم نارژین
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

        {/* Legal content */}
        <article className="lg:col-span-8 max-w-prose w-full rounded-2xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 lg:p-12 flex flex-col gap-8">
          <section id="t1" className="flex flex-col gap-3 scroll-mt-28">
            <h2 className="font-headline text-headline-md text-on-surface">مقدمه</h2>
            <p className={pClass}>
              استفاده از خدمات نارژین به معنای پذیرش این قوانین است. لطفاً پیش از ثبت‌نام، آن‌ها را
              به‌دقت بخوانید. نسخهٔ قابل اتکا همان نسخه‌ای است که در زمان استفاده شما در این صفحه
              منتشر شده است.
            </p>
          </section>

          <section id="t2" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱. تعاریف</h2>
            <ul className={ulClass}>
              <li>
                <strong className="text-on-surface">«نارژین» یا «ما»</strong>: ارائه‌دهنده پلتفرم
                مدیریت و نوبت‌دهی آنلاین سالن‌ها و آرایشگاه‌های زیبایی در نشانی narjin.ir.
              </li>
              <li>
                <strong className="text-on-surface">«کاربر»</strong>: صاحب یا مدیر سالن و آرایشگاهی که در
                نارژین حساب ایجاد می‌کند.
              </li>
              <li>
                <strong className="text-on-surface">«مشتری»</strong>: فردی که از طریق لینک رزرو
                سالن و آرایشگاه کاربر نوبت ثبت می‌کند.
              </li>
              <li>
                <strong className="text-on-surface">«خدمات»</strong>: امکاناتی که در محصول فعال‌اند؛
                از جمله رزرو آنلاین، مدیریت مشتریان و کارکنان، یادآوری پیامکی (بسته به پلن) و
                گزارش‌های مالی.
              </li>
            </ul>
          </section>

          <section id="t3" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۲. پذیرش شرایط</h2>
            <p className={pClass}>
              با ثبت‌نام یا استفاده از خدمات، اعلام می‌کنید که قوانین و سیاست حریم خصوصی را مطالعه
              کرده‌اید. ادامه استفاده از خدمات باید مطابق شرایط معتبر و قابل اجرای این توافق باشد.
            </p>
            <p className={pClass}>
              سیاست حریم خصوصی در صفحه{" "}
              <Link href="/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
                حریم خصوصی
              </Link>{" "}
              در دسترس است.
            </p>
          </section>

          <section id="t4" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۳. حساب کاربری</h2>
            <ul className={ulClass}>
              <li>کاربر باید اطلاعات صحیح و به‌روز ارائه کند.</li>
              <li>کاربر مسئول حفاظت از اطلاعات ورود و دسترسی‌های حساب خود است.</li>
              <li>
                در صورت مشاهده دسترسی غیرمجاز، در اسرع وقت از طریق مسیرهای تماس اعلام‌شده در سایت
                اطلاع دهید.
              </li>
              <li>مدیریت نقش‌ها و دسترسی‌ها در حد امکانات موجود پنل بر عهده کاربر است.</li>
            </ul>
          </section>

          <section id="t5" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۴. خدمات و پلن‌ها</h2>
            <p className={pClass}>
              امکانات، محدودیت‌ها و هزینه‌های هر پلن در صفحه{" "}
              <Link href="/pricing" className="font-semibold text-primary underline-offset-2 hover:underline">
                تعرفه‌ها
              </Link>{" "}
              اعلام می‌شود. در حال حاضر پلن‌های «شروع» (رایگان)، «حرفه‌ای» و «سازمانی» در سایت
              معرفی شده‌اند.
            </p>
          </section>

          <section id="t6" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۵. پرداخت و بازگشت وجه
            </h2>
            <p className={pClass}>
              برای پلن‌های غیررایگان، هزینه اشتراک طبق تعرفه اعلام‌شده در زمان خرید محاسبه می‌شود.
              جزئیات دوره پرداخت، درگاه، رسید، تمدید، لغو و سیاست بازگشت وجه باید مطابق فرآیند
              واقعی محصول باشد.
            </p>
            <p className={pClass}>
              تا زمان انتشار سیاست رسمی بازگشت وجه، ادعای خاصی درباره مهلت یا درصد بازگشت در اینجا
              مطرح نمی‌شود. برای پرسش از بخش تماس استفاده کنید.
            </p>
          </section>

          <section id="t7" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۶. تعهدات کاربر</h2>
            <ul className={ulClass}>
              <li>استفاده از خدمات در چارچوب قوانین قابل اجرا</li>
              <li>رعایت حقوق مشتریان سالن و آرایشگاه و صحت اطلاعات ثبت‌شده</li>
              <li>
                دریافت مجوز یا رضایت لازم برای جمع‌آوری و استفاده از اطلاعات مشتریان، در موارد مقتضی
              </li>
              <li>رعایت الزامات قانونی مربوط به ارسال پیامک و محتوای ارتباطی</li>
              <li>خودداری از تلاش برای نفوذ، ایجاد اختلال یا دور زدن محدودیت‌های سامانه</li>
            </ul>
          </section>

          <section id="t8" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۷. تعهدات نارژین</h2>
            <p className={pClass}>
              نارژین برای ارائه پایدار خدمات و رسیدگی به درخواست‌های پشتیبانی تلاش می‌کند. ممکن است
              در نگهداری یا به‌روزرسانی، اختلال موقت رخ دهد. تعهدات قطعی دسترس‌پذیری یا جبران
              خسارت فقط در صورت سیاست رسمی اعلام می‌شوند.
            </p>
          </section>

          <section id="t9" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۸. پیامک و ارتباطات</h2>
            <p className={pClass}>
              در پلن‌هایی که پیامک یادآوری یا تأیید نوبت فعال است، پیام‌ها در چارچوب امکانات همان
              پلن ارسال می‌شوند. هزینه و سقف ارسال ممکن است بخشی از پلن یا جداگانه باشد؛ جزئیات در
              تعرفه و پنل اعلام می‌شود.
            </p>
            <p className={pClass}>
              کاربر مسئول محتوای پیام‌های مرتبط با سالن و آرایشگاه خود است. برای پرسش درباره تنظیمات پیام، از
              پشتیبانی استفاده کنید.
            </p>
          </section>

          <section id="t10" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۹. مالکیت معنوی</h2>
            <p className={pClass}>
              حقوق نرم‌افزار، طراحی و نشان نارژین محفوظ است. داده‌هایی که کاربران وارد می‌کنند
              متعلق به کاربر است و طبق سیاست حریم خصوصی پردازش می‌شود.
            </p>
          </section>

          <section id="t11" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱۰. محدودیت مسئولیت</h2>
            <p className={pClass}>
              نارژین خدمات را در حد امکانات موجود ارائه می‌دهد و برای تداوم سرویس تلاش می‌کند. هر
              سقف مسئولیت مالی باید توسط مسئول حقوقی تنظیم شود؛ در این پیش‌نویس عدد مشخصی درج نشده
              است.
            </p>
          </section>

          <section id="t12" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۱۱. تعلیق و پایان حساب
            </h2>
            <p className={pClass}>
              در صورت نقض جدی قوانین یا سوءاستفاده، ممکن است دسترسی محدود یا تعلیق شود. درباره خروجی
              داده و حذف، از طریق پشتیبانی و در حد امکانات سیستم اقدام می‌شود.
            </p>
          </section>

          <section id="t13" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱۲. تغییر قوانین</h2>
            <p className={pClass}>
              این صفحه ممکن است به‌روزرسانی شود. تاریخ آخرین به‌روزرسانی در بالای صفحه درج می‌شود.
            </p>
          </section>

          <section id="t14" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۱۳. قانون حاکم و حل اختلاف
            </h2>
            <p className={pClass}>
              هر اشاره به قانون حاکم یا مرجع قضایی باید توسط مشاور حقوقی بررسی شود. در این پیش‌نویس
              مرجع رسیدگی خاصی تعیین نشده است.
            </p>
          </section>

          <section id="t15" className={sectionClass}>
            <h2 className="font-headline text-headline-md text-on-surface">۱۴. تماس</h2>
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
                  فرم تماس در صفحه اصلی
                </Link>
              </li>
            </ul>
          </section>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/privacy"
              className="font-label text-label-md text-primary underline-offset-2 hover:underline"
            >
              مشاهده سیاست حریم خصوصی
            </Link>
            <a
              href="#t1"
              className="font-label text-label-md text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
            >
              بازگشت به بالا
            </a>
          </div>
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
  return metadataFrom(seoFor(seo, "terms"));
}

export default async function TermsPage() {
  const [legal, global] = await Promise.all([getPage("legal"), getPage("global")]);
  return (
    <LegalDocument
      prefix="terms"
      c={legal}
      global={global}
      other={{ href: "/privacy", label: "مشاهده سیاست حریم خصوصی" }}
    />
>>>>>>> origin/main
  );
}
