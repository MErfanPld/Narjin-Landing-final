import { editor } from "@/lib/editor";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { Metadata } from "next";
import Link from "next/link";
import DocumentToc from "@/app/components/DocumentToc";

const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "قوانین و مقررات | نارژین",
  description: "شرایط استفاده از خدمات نارژین، حساب کاربری، پلن‌ها، پرداخت، تعهدات کاربران و مسئولیت‌های طرفین.",
};

const pClass = "nr-legal-paragraph";
const ulClass = "nr-legal-list";
const sectionClass = "nr-legal-section";

export function generateMetadata() {
  return pageMetadata("terms", metadata);
}

export default async function TermsPage() {
  const copy = await pageCopy("terms");
  const { text, link, show } = editor(copy);
  const LAST_UPDATED = text("hero.label", "۱۰ آذر ۱۴۰۵");
  const toc = [
    { id: "t1", label: text("toc.label", "مقدمه") },
    { id: "t2", label: text("toc.label2", "۱. تعاریف") },
    { id: "t3", label: text("toc.label3", "۲. پذیرش شرایط") },
    { id: "t4", label: text("toc.label4", "۳. حساب کاربری") },
    { id: "t5", label: text("toc.label5", "۴. خدمات و پلن‌ها") },
    { id: "t6", label: text("toc.label6", "۵. پرداخت و بازگشت وجه") },
    { id: "t7", label: text("toc.label7", "۶. تعهدات کاربر") },
    { id: "t8", label: text("toc.label8", "۷. تعهدات نارژین") },
    { id: "t9", label: text("toc.label9", "۸. پیامک و ارتباطات") },
    { id: "t10", label: text("toc.label10", "۹. مالکیت معنوی") },
    { id: "t11", label: text("toc.label11", "۱۰. محدودیت مسئولیت") },
    { id: "t12", label: text("toc.label12", "۱۱. تعلیق و پایان حساب") },
    { id: "t13", label: text("toc.label13", "۱۲. تغییر قوانین") },
    { id: "t14", label: text("toc.label14", "۱۳. قانون حاکم و حل اختلاف") },
    { id: "t15", label: text("toc.label15", "۱۴. تماس") },
  ];
  const visibleToc = toc.filter((item) => show(item.id));
  return (
    <main className="nr-document">
      {/* Document header banner */}
      {!show("hero") && (
        <div>
          <h1 className="sr-only">{text("hero.title", "قوانین و شرایط استفاده از پلتفرم نارژین")}</h1>
        </div>
      )}
      {show("hero") && (
        <section className="nr-document-hero">
          <div className="nr-wrap nr-document-hero-inner">
            <nav
              aria-label={text("hero.aria_label", "مسیر صفحه")}
              className="nr-crumb"
            >
              {show("hero.href") && (
                <Link href={link("hero.href", "/")} className="nr-document-home">
                  {text("hero.button", "خانه")}
                </Link>
              )}
              <span aria-hidden="true">/</span>
              <span aria-current="page">{text("hero.caption", "قوانین استفاده")}</span>
            </nav>
            <h1 className="nr-document-title">
              {text("hero.title", "قوانین و شرایط استفاده از پلتفرم نارژین")}
            </h1>
            <span className="nr-document-date">
              {text("hero.caption2", "آخرین به‌روزرسانی:")} {LAST_UPDATED}
            </span>
          </div>
        </section>
      )}

      <div className={"nr-wrap nr-document-grid nr-legal-grid" + (visibleToc.length ? "" : " nr-document-single")}>
        <DocumentToc title={text("toc.heading", "فهرست بخش‌ها")} ariaLabel={text("toc.aria_label", "فهرست بخش‌ها")} items={visibleToc} />

        {/* Legal content */}
        <article className="nr-legal-content">
          {show("t1") && (
            <section id="t1" className="nr-legal-section">
              <h2 className="font-headline text-headline-md text-on-surface">{text("t1.heading", "مقدمه")}</h2>
              <p className={pClass}>
                {text(
                  "t1.body",
                  "استفاده از خدمات نارژین به معنای پذیرش این قوانین است. لطفاً پیش از ثبت‌نام، آن‌ها را به‌دقت بخوانید. نسخهٔ قابل اتکا همان نسخه‌ای است که در زمان استفاده شما در این صفحه منتشر شده است.",
                )}
              </p>
            </section>
          )}

          {show("t2") && (
            <section id="t2" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">{text("t2.heading", "۱. تعاریف")}</h2>
              <ul className={ulClass}>
                <li>
                  <strong className="text-on-surface">{text("t2.caption", "«نارژین» یا «ما»")}</strong>
                  {text(
                    "t2.item",
                    ": ارائه‌دهنده پلتفرم مدیریت و نوبت‌دهی آنلاین سالن‌ها و آرایشگاه‌های زیبایی در نشانی narjin.ir.",
                  )}
                </li>
                <li>
                  <strong className="text-on-surface">{text("t2.caption2", "«کاربر»")}</strong>
                  {text("t2.item2", ": صاحب یا مدیر سالن و آرایشگاهی که در نارژین حساب ایجاد می‌کند.")}
                </li>
                <li>
                  <strong className="text-on-surface">{text("t2.caption3", "«مشتری»")}</strong>
                  {text("t2.item3", ": فردی که از طریق لینک رزرو سالن و آرایشگاه کاربر نوبت ثبت می‌کند.")}
                </li>
                <li>
                  <strong className="text-on-surface">{text("t2.caption4", "«خدمات»")}</strong>
                  {text(
                    "t2.item4",
                    ": امکاناتی که در محصول فعال‌اند؛ از جمله رزرو آنلاین، مدیریت مشتریان و کارکنان، یادآوری پیامکی (بسته به پلن) و گزارش‌های مالی.",
                  )}
                </li>
              </ul>
            </section>
          )}

          {show("t3") && (
            <section id="t3" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">{text("t3.heading", "۲. پذیرش شرایط")}</h2>
              <p className={pClass}>
                {text(
                  "t3.body",
                  "با ثبت‌نام یا استفاده از خدمات، اعلام می‌کنید که قوانین و سیاست حریم خصوصی را مطالعه کرده‌اید. ادامه استفاده از خدمات باید مطابق شرایط معتبر و قابل اجرای این توافق باشد.",
                )}
              </p>
              <p className={pClass}>
                {text("t3.body2", "سیاست حریم خصوصی در صفحه")}{" "}
                {show("t3.href") && (
                  <Link
                    href={link("t3.href", "/privacy")}
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {text("t3.button", "حریم خصوصی")}
                  </Link>
                )}{" "}
                {text("t3.body3", "در دسترس است.")}
              </p>
            </section>
          )}

          {show("t4") && (
            <section id="t4" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">{text("t4.heading", "۳. حساب کاربری")}</h2>
              <ul className={ulClass}>
                <li>{text("t4.item", "کاربر باید اطلاعات صحیح و به‌روز ارائه کند.")}</li>
                <li>{text("t4.item2", "کاربر مسئول حفاظت از اطلاعات ورود و دسترسی‌های حساب خود است.")}</li>
                <li>
                  {text(
                    "t4.item3",
                    "در صورت مشاهده دسترسی غیرمجاز، در اسرع وقت از طریق مسیرهای تماس اعلام‌شده در سایت اطلاع دهید.",
                  )}
                </li>
                <li>{text("t4.item4", "مدیریت نقش‌ها و دسترسی‌ها در حد امکانات موجود پنل بر عهده کاربر است.")}</li>
              </ul>
            </section>
          )}

          {show("t5") && (
            <section id="t5" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t5.heading", "۴. خدمات و پلن‌ها")}
              </h2>
              <p className={pClass}>
                {text("t5.body", "امکانات، محدودیت‌ها و هزینه‌های هر پلن در صفحه")}{" "}
                {show("t5.href") && (
                  <Link
                    href={link("t5.href", "/pricing")}
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {text("t5.button", "تعرفه‌ها")}
                  </Link>
                )}{" "}
                {text(
                  "t5.body2",
                  "اعلام می‌شود. در حال حاضر پلن‌های «شروع» (رایگان)، «حرفه‌ای» و «سازمانی» در سایت معرفی شده‌اند.",
                )}
              </p>
            </section>
          )}

          {show("t6") && (
            <section id="t6" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t6.heading", "۵. پرداخت و بازگشت وجه")}
              </h2>
              <p className={pClass}>
                {text(
                  "t6.body",
                  "برای پلن‌های غیررایگان، هزینه اشتراک طبق تعرفه اعلام‌شده در زمان خرید محاسبه می‌شود. جزئیات دوره پرداخت، درگاه، رسید، تمدید، لغو و سیاست بازگشت وجه باید مطابق فرآیند واقعی محصول باشد.",
                )}
              </p>
              <p className={pClass}>
                {text(
                  "t6.body2",
                  "تا زمان انتشار سیاست رسمی بازگشت وجه، ادعای خاصی درباره مهلت یا درصد بازگشت در اینجا مطرح نمی‌شود. برای پرسش از بخش تماس استفاده کنید.",
                )}
              </p>
            </section>
          )}

          {show("t7") && (
            <section id="t7" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t7.heading", "۶. تعهدات کاربر")}
              </h2>
              <ul className={ulClass}>
                <li>{text("t7.item", "استفاده از خدمات در چارچوب قوانین قابل اجرا")}</li>
                <li>{text("t7.item2", "رعایت حقوق مشتریان سالن و آرایشگاه و صحت اطلاعات ثبت‌شده")}</li>
                <li>
                  {text(
                    "t7.item3",
                    "دریافت مجوز یا رضایت لازم برای جمع‌آوری و استفاده از اطلاعات مشتریان، در موارد مقتضی",
                  )}
                </li>
                <li>{text("t7.item4", "رعایت الزامات قانونی مربوط به ارسال پیامک و محتوای ارتباطی")}</li>
                <li>{text("t7.item5", "خودداری از تلاش برای نفوذ، ایجاد اختلال یا دور زدن محدودیت‌های سامانه")}</li>
              </ul>
            </section>
          )}

          {show("t8") && (
            <section id="t8" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t8.heading", "۷. تعهدات نارژین")}
              </h2>
              <p className={pClass}>
                {text(
                  "t8.body",
                  "نارژین برای ارائه پایدار خدمات و رسیدگی به درخواست‌های پشتیبانی تلاش می‌کند. ممکن است در نگهداری یا به‌روزرسانی، اختلال موقت رخ دهد. تعهدات قطعی دسترس‌پذیری یا جبران خسارت فقط در صورت سیاست رسمی اعلام می‌شوند.",
                )}
              </p>
            </section>
          )}

          {show("t9") && (
            <section id="t9" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t9.heading", "۸. پیامک و ارتباطات")}
              </h2>
              <p className={pClass}>
                {text(
                  "t9.body",
                  "در پلن‌هایی که پیامک یادآوری یا تأیید نوبت فعال است، پیام‌ها در چارچوب امکانات همان پلن ارسال می‌شوند. هزینه و سقف ارسال ممکن است بخشی از پلن یا جداگانه باشد؛ جزئیات در تعرفه و پنل اعلام می‌شود.",
                )}
              </p>
              <p className={pClass}>
                {text(
                  "t9.body2",
                  "کاربر مسئول محتوای پیام‌های مرتبط با سالن و آرایشگاه خود است. برای پرسش درباره تنظیمات پیام، از پشتیبانی استفاده کنید.",
                )}
              </p>
            </section>
          )}

          {show("t10") && (
            <section id="t10" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t10.heading", "۹. مالکیت معنوی")}
              </h2>
              <p className={pClass}>
                {text(
                  "t10.body",
                  "حقوق نرم‌افزار، طراحی و نشان نارژین محفوظ است. داده‌هایی که کاربران وارد می‌کنند متعلق به کاربر است و طبق سیاست حریم خصوصی پردازش می‌شود.",
                )}
              </p>
            </section>
          )}

          {show("t11") && (
            <section id="t11" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t11.heading", "۱۰. محدودیت مسئولیت")}
              </h2>
              <p className={pClass}>
                {text(
                  "t11.body",
                  "نارژین خدمات را در حد امکانات موجود ارائه می‌دهد و برای تداوم سرویس تلاش می‌کند. هر سقف مسئولیت مالی باید توسط مسئول حقوقی تنظیم شود؛ در این پیش‌نویس عدد مشخصی درج نشده است.",
                )}
              </p>
            </section>
          )}

          {show("t12") && (
            <section id="t12" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t12.heading", "۱۱. تعلیق و پایان حساب")}
              </h2>
              <p className={pClass}>
                {text(
                  "t12.body",
                  "در صورت نقض جدی قوانین یا سوءاستفاده، ممکن است دسترسی محدود یا تعلیق شود. درباره خروجی داده و حذف، از طریق پشتیبانی و در حد امکانات سیستم اقدام می‌شود.",
                )}
              </p>
            </section>
          )}

          {show("t13") && (
            <section id="t13" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t13.heading", "۱۲. تغییر قوانین")}
              </h2>
              <p className={pClass}>
                {text(
                  "t13.body",
                  "این صفحه ممکن است به‌روزرسانی شود. تاریخ آخرین به‌روزرسانی در بالای صفحه درج می‌شود.",
                )}
              </p>
            </section>
          )}

          {show("t14") && (
            <section id="t14" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">
                {text("t14.heading", "۱۳. قانون حاکم و حل اختلاف")}
              </h2>
              <p className={pClass}>
                {text(
                  "t14.body",
                  "هر اشاره به قانون حاکم یا مرجع قضایی باید توسط مشاور حقوقی بررسی شود. در این پیش‌نویس مرجع رسیدگی خاصی تعیین نشده است.",
                )}
              </p>
            </section>
          )}

          {show("t15") && (
            <section id="t15" className={sectionClass}>
              <h2 className="font-headline text-headline-md text-on-surface">{text("t15.heading", "۱۴. تماس")}</h2>
              <ul className={ulClass}>
                <li>
                  {text("t15.item", "ایمیل:")}{" "}
                  <a href="mailto:info@narjin.ir" className="font-semibold text-primary hover:underline" dir="ltr">
                    info@narjin.ir
                  </a>
                </li>
                <li>
                  {text("t15.item2", "تلفن:")}{" "}
                  <a href="tel:09912146083" className="font-semibold text-primary hover:underline tabular-nums">
                    ۰۹۹۱۲۱۴۶۰۸۳
                  </a>
                </li>
                <li>
                  {show("t15.href") && (
                    <Link
                      href={link("t15.href", "/#contact")}
                      className="font-semibold text-primary underline-offset-2 hover:underline"
                    >
                      {text("t15.button", "فرم تماس در صفحه اصلی")}
                    </Link>
                  )}
                </li>
              </ul>
            </section>
          )}

          <div className="flex flex-wrap gap-5">
            {show("toc.href") && (
              <Link
                href={link("toc.href", "/privacy")}
                className="font-label text-label-md text-primary underline-offset-2 hover:underline"
              >
                {text("toc.button", "مشاهده سیاست حریم خصوصی")}
              </Link>
            )}
            {show("toc.href2") && (
              <a
                href={link("toc.href2", "#t1")}
                className="font-label text-label-md text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
              >
                {text("toc.button2", "بازگشت به بالا")}
              </a>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
