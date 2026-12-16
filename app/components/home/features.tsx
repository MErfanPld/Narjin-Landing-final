import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

export default function Features({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const st = site.settings;
  const items = site.features.slice(0, 3);

  return (
    <section id="features" className="relative bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-14 flex flex-col gap-3 sm:gap-4">
          <span className="font-label text-label-md text-primary">
            {text("features.caption", "چرا سالن‌ها و آرایشگاه‌های حرفه‌ای نارژین را انتخاب می‌کنند؟")}
          </span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {st.features_title || "پایان سه چالش همیشگی در مدیریت سالن‌ها و آرایشگاه‌های زیبایی"}
          </h2>
        </div>

        <div className="flex flex-col gap-8 sm:gap-12">
          {/* چالش ۱ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-warm-ivory border border-outline-variant p-5 sm:p-8 lg:p-12">
            <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
              <span className="inline-flex self-start items-center gap-2 rounded-full bg-mint text-on-mint px-4 py-1 font-label text-label-sm">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  notifications_active
                </span>
                <span>{text("features.caption2", "راهکار یادآوری هوشمند")}</span>
              </span>
              <h3 className="font-headline text-headline-lg text-on-surface">
                {items[0]?.title || "نوبت‌های فراموش‌شده"}
              </h3>
              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty">
                {items[0]?.description ||
                  "کنسلی‌های لحظه آخری و فراموشی قرارها، زمان طلایی متخصصان شما را هدر می‌دهد. نارژین ۲۴ ساعت و ۲ ساعت قبل از هر نوبت، پیامک یادآور خودکار با نام سالن و آرایشگاه شما ارسال می‌کند."}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="font-display text-headline-lg text-primary tabular-nums">
                  {text("features.caption3", "٪۷۸−")}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {text("features.caption4", "کاهش نوبت‌های سوخت‌شده در ماه اول")}
                </span>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
              <div className="rounded-xl bg-deep-forest text-on-deep-forest p-5 sm:p-6 border border-accent/30 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-green pb-3">
                  <span className="font-label text-label-md text-mint">
                    {text("features.caption5", "پیش‌نمایش پیامک خودکار نارژین")}
                  </span>
                  <span className="font-mono text-label-sm text-accent tabular-nums">
                    {text("features.caption6", "ارسال خودکار • ۲ ساعت قبل")}
                  </span>
                </div>
                <p className="font-body text-body-md text-soft-mint leading-relaxed">
                  {text(
                    "features.body",
                    "«سارا عزیز، یادآوری نوبت رنگ و لایت شما در سالن زیبایی و آرایشگاه نارژین، امروز ساعت ۱۶:۰۰ با خانم نیلوفر رضایی. منتظر دیدار شما هستیم.»",
                  )}
                </p>
                <div className="flex items-center gap-2 text-mint">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    done_all
                  </span>
                  <span className="font-label text-label-sm tabular-nums">
                    {text("features.caption7", "تحویل داده شد به ۰۹۱۲***۴۸۲۱")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* چالش ۲ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-surface-container-low border border-outline-variant p-5 sm:p-8 lg:p-12">
            <div className="lg:col-span-6 order-2 lg:order-1 min-w-0">
              {show("features.src") && (
                <div className="relative rounded-xl overflow-hidden border border-outline-variant aspect-[4/3]">
                  <PageImage
                    src={link("features.src", "/images/slider-3.jpg")}
                    alt={text("features.alt", "متخصص سالن زیبایی و آرایشگاه در حال خدمات‌رسانی بدون مزاحمت تلفنی")}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 rounded-lg bg-warm-ivory/95 text-on-warm-ivory p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 border border-outline-variant">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary" aria-hidden="true">
                        link
                      </span>
                      <span className="font-mono text-mono-md text-primary" dir="ltr">
                        narjin.ir/rozha-salon
                      </span>
                    </div>
                    <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm">
                      {text("features.caption8", "رزرو ۲۴ ساعته فعال")}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-4 min-w-0">
              <span className="inline-flex self-start items-center gap-2 rounded-full bg-mint text-on-mint px-4 py-1 font-label text-label-sm">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  phone_disabled
                </span>
                <span>{text("features.caption9", "پذیرش آنلاین شبانه‌روزی")}</span>
              </span>
              <h3 className="font-headline text-headline-lg text-on-surface">
                {items[1]?.title || "تماس‌های تلفنی بی‌پایان"}
              </h3>
              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty">
                {items[1]?.description ||
                  "به جای پاسخ‌گویی مداوم به تماس‌های «ساعت چند وقت دارید؟»، لینک اختصاصی رزرو آنلاین سالن و آرایشگاه خود را در بیو اینستاگرام و واتساپ قرار دهید تا مشتریان خودشان نوبت بگیرند."}
              </p>
            </div>
          </div>

          {/* چالش ۳ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-dark-green text-on-dark-green p-5 sm:p-8 lg:p-12 border border-accent/30">
            <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
              <span className="inline-flex self-start items-center gap-2 rounded-full bg-mint text-on-mint px-4 py-1 font-label text-label-sm">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  insights
                </span>
                <span>{text("features.caption10", "گزارش‌گیری مالی شفاف")}</span>
              </span>
              <h3 className="font-headline text-headline-lg text-on-deep-forest">
                {items[2]?.title || "مدیریت درآمد و زمان"}
              </h3>
              <p className="font-body text-body-md sm:text-body-lg text-mint/90 text-pretty">
                {items[2]?.description ||
                  "دیگر نیازی به دفتر کاغذی و ماشین‌حساب در پایان شب نیست. سهم هر پرسنل، پرفروش‌ترین خدمات و درآمد خالص روزانه و ماهانه را در یک نگاه ببینید."}
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <div className="rounded-xl bg-deep-forest p-5 border border-accent/30 flex flex-col gap-2">
                <span className="font-label text-label-sm text-accent">
                  {text("features.caption11", "درآمد ماه جاری")}
                </span>
                <span className="font-display text-headline-md text-on-deep-forest tabular-nums">
                  {text("features.caption12", "۱۴۸,۵۰۰,۰۰۰ ت")}
                </span>
                <span className="font-label text-label-sm text-mint">
                  {text("features.caption13", "۲۴٪ رشد نسبت به ماه قبل")}
                </span>
              </div>
              <div className="rounded-xl bg-deep-forest p-5 border border-accent/30 flex flex-col gap-2">
                <span className="font-label text-label-sm text-accent">
                  {text("features.caption14", "نوبت‌های تکمیل‌شده")}
                </span>
                <span className="font-display text-headline-md text-on-deep-forest tabular-nums">
                  {text("features.caption15", "۳۱۲ نوبت")}
                </span>
                <span className="font-label text-label-sm text-mint">
                  {text("features.caption16", "میانگین رضایت ۴.۹ از ۵")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
