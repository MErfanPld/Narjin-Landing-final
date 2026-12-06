"use client";

import { useEffect, useRef, useState } from "react";

type Stage = 1 | 2 | 3;

const stageTitles: Record<Stage, string> = {
  1: "انتخاب خدمات",
  2: "انتخاب تاریخ و ساعت",
  3: "تأیید نوبت",
};

const stageNums: Record<Stage, string> = { 1: "۱", 2: "۲", 3: "۳" };

/**
 * مرکزpiece نوبت‌دهی: موبایل واقع‌گرایانه با ۳ مرحله رزرو آنلاین.
 * در حالت کاهش حرکت، چرخش خودکار انجام نمی‌شود.
 */
export default function PhoneBooking() {
  const [stage, setStage] = useState<Stage>(1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    timer.current = setInterval(() => {
      setStage((s) => (s === 3 ? 1 : ((s + 1) as Stage)));
    }, 8000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const pick = (s: Stage) => {
    setStage(s);
    if (timer.current) clearInterval(timer.current);
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full">
      {/* Stage switcher */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 bg-dark-green/90 border border-accent/30 p-1.5 rounded-full mb-6 z-20 max-w-full"
        role="tablist"
        aria-label="مراحل رزرو آنلاین"
      >
        {([1, 2, 3] as Stage[]).map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={stage === s}
            onClick={() => pick(s)}
            className={
              stage === s
                ? "px-3 sm:px-4 py-1.5 rounded-full font-label text-label-sm bg-mint text-on-mint transition-colors"
                : "px-3 sm:px-4 py-1.5 rounded-full font-label text-label-sm text-mint/80 hover:text-mint transition-colors"
            }
          >
            {stageNums[s]}. {stageTitles[s]}
          </button>
        ))}
      </div>

      {/* Floating cards (large screens) */}
      <div className="hidden xl:flex animate-float-slow absolute -right-10 top-32 z-20 items-center gap-3 rounded-xl bg-warm-ivory text-on-warm-ivory px-4 py-3 border border-outline-variant shadow-xl max-w-xs">
        <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            notifications_active
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-label text-label-md text-on-surface">یادآور خودکار پیامکی</span>
          <span className="font-body text-body-sm text-on-surface-variant">فردا ساعت ۱۱:۳۰</span>
        </div>
      </div>

      <div className="hidden xl:flex animate-float-delayed absolute -left-10 bottom-16 z-20 items-center gap-3 rounded-xl bg-dark-green text-on-dark-green px-4 py-3 border border-accent/50 shadow-xl">
        <div className="w-9 h-9 rounded-full bg-mint text-on-mint flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            event_available
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-label text-label-md text-mint">تأیید آنی بدون تماس</span>
          <span className="font-body text-body-sm text-soft-mint/80 tabular-nums">
            ۳ ظرفیت خالی امروز
          </span>
        </div>
      </div>

      {/* Phone frame */}
      <div className="relative w-[18rem] sm:w-96 max-w-full rounded-[32px] bg-charcoal p-3 border-2 border-accent/40 shadow-2xl">
        <div className="w-28 h-6 bg-charcoal rounded-full mx-auto mb-2 flex items-center justify-center gap-2 border border-muted-gray/30">
          <span className="w-2 h-2 rounded-full bg-dark-green" />
          <span className="w-10 h-1.5 rounded-full bg-muted-gray/40" />
        </div>

        <div className="rounded-[24px] bg-warm-ivory text-on-warm-ivory overflow-hidden border border-outline-variant min-h-[520px] sm:min-h-[540px] flex flex-col justify-between">
          {/* App header */}
          <div className="bg-primary text-on-primary px-4 sm:px-5 py-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-mint text-on-mint flex items-center justify-center shrink-0 font-headline text-label-lg">
                ن
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-label-lg truncate">سالن زیبایی و آرایشگاه نارژین</span>
                <span className="font-body text-label-sm text-mint/90">تهران • زعفرانیه</span>
              </div>
            </div>
            <span className="rounded-full bg-dark-green px-2.5 py-1 font-label text-label-sm text-mint tabular-nums shrink-0">
              ★ ۴.۹
            </span>
          </div>

          {/* Progress */}
          <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between gap-2 border-b border-outline-variant/60 bg-off-white">
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm tabular-nums">
                {stageNums[stage]}
              </span>
              <span className="font-label text-label-md text-on-surface">{stageTitles[stage]}</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={
                    "h-1.5 rounded-full transition-all " +
                    (n === stage ? "w-5 bg-primary" : "w-2 bg-outline-variant")
                  }
                />
              ))}
            </div>
          </div>

          {/* Stage 1 */}
          <div
            className={
              "phone-stage p-4 sm:p-5 flex-1 flex-col justify-between gap-4 " +
              (stage === 1 ? "flex" : "hidden")
            }
          >
            <div className="flex flex-col gap-3">
              <div className="rounded-lg bg-surface-container border-2 border-primary p-3.5 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-label-lg text-on-surface">رنگ و لایت تخصصی</span>
                  <span className="font-body text-label-sm text-on-surface-variant tabular-nums">
                    ۹۰ دقیقه • همراه با ویتامینه
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-label text-label-md text-primary tabular-nums">۱,۸۵۰,۰۰۰ ت</span>
                  <span className="material-symbols-outlined text-primary text-headline-sm" aria-hidden="true">
                    check_circle
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3.5 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-label-lg text-on-surface">کوتاهی و استایل ژورنالی</span>
                  <span className="font-body text-label-sm text-on-surface-variant tabular-nums">
                    ۴۵ دقیقه • براشینگ رایگان
                  </span>
                </div>
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">۶۸۰,۰۰۰ ت</span>
              </div>

              <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3.5 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-label-lg text-on-surface">فیشال و پاکسازی پوست</span>
                  <span className="font-body text-label-sm text-on-surface-variant tabular-nums">
                    ۶۰ دقیقه • برند تخصصی
                  </span>
                </div>
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">۹۵۰,۰۰۰ ت</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => pick(2)}
              className="w-full rounded-full bg-primary text-on-primary py-3 font-label text-label-lg flex items-center justify-center gap-2 hover:bg-dark-green transition-colors"
            >
              <span>ادامه به انتخاب زمان</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </div>

          {/* Stage 2 */}
          <div
            className={
              "phone-stage p-4 sm:p-5 flex-1 flex-col justify-between gap-4 " +
              (stage === 2 ? "flex" : "hidden")
            }
          >
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-label text-label-sm text-on-surface-variant block mb-2">
                  متخصص مورد نظر
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-surface-container border-2 border-primary p-2.5 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-mint text-on-mint flex items-center justify-center text-label-sm font-label shrink-0">
                      ن
                    </span>
                    <span className="font-label text-label-sm text-on-surface">نیلوفر رضایی</span>
                  </div>
                  <div className="rounded-lg bg-surface-container-low border border-outline-variant p-2.5 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-outline-variant/50 text-on-surface flex items-center justify-center text-label-sm font-label shrink-0">
                      س
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">سارا کریمی</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-label text-label-sm text-on-surface-variant block mb-2">
                  تاریخ مراجعه
                </span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-primary text-on-primary py-2 px-1">
                    <span className="block font-label text-label-sm">شنبه</span>
                    <span className="block font-label text-label-md tabular-nums">۱۴ آذر</span>
                  </div>
                  <div className="rounded-lg bg-surface-container-low border border-outline-variant py-2 px-1">
                    <span className="block font-label text-label-sm text-on-surface-variant">یکشنبه</span>
                    <span className="block font-label text-label-md text-on-surface tabular-nums">۱۵ آذر</span>
                  </div>
                  <div className="rounded-lg bg-surface-container-low border border-outline-variant py-2 px-1">
                    <span className="block font-label text-label-sm text-on-surface-variant">دوشنبه</span>
                    <span className="block font-label text-label-md text-on-surface tabular-nums">۱۶ آذر</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-label text-label-sm text-on-surface-variant block mb-2">
                  ساعت‌های آزاد
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <span className="rounded-md bg-surface-container-low border border-outline-variant py-2 text-center font-label text-label-md text-on-surface-variant tabular-nums">
                    ۱۰:۳۰
                  </span>
                  <span className="rounded-md bg-primary text-on-primary py-2 text-center font-label text-label-md tabular-nums">
                    ۱۱:۳۰
                  </span>
                  <span className="rounded-md bg-surface-container-low border border-outline-variant py-2 text-center font-label text-label-md text-on-surface tabular-nums">
                    ۱۴:۱۵
                  </span>
                  <span className="rounded-md bg-surface-container-low border border-outline-variant py-2 text-center font-label text-label-md text-on-surface tabular-nums">
                    ۱۶:۰۰
                  </span>
                  <span className="rounded-md bg-surface-container-low border border-outline-variant py-2 text-center font-label text-label-md text-on-surface tabular-nums">
                    ۱۷:۳۰
                  </span>
                  <span className="rounded-md bg-surface-container-low border border-outline-variant py-2 text-center font-label text-label-md text-on-surface tabular-nums">
                    ۱۹:۰۰
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => pick(3)}
              className="w-full rounded-full bg-primary text-on-primary py-3 font-label text-label-lg flex items-center justify-center gap-2 hover:bg-dark-green transition-colors"
            >
              <span>تأیید و ثبت نوبت</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                check
              </span>
            </button>
          </div>

          {/* Stage 3 */}
          <div
            className={
              "phone-stage p-4 sm:p-5 flex-1 flex-col justify-between gap-4 " +
              (stage === 3 ? "flex" : "hidden")
            }
          >
            <div className="flex flex-col items-center text-center gap-3 pt-2">
              <div className="w-14 h-14 rounded-full bg-mint text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  verified
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                نوبت شما با موفقیت ثبت شد!
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                پیامک تأیید و یادآور برای شما ارسال گردید.
              </p>
            </div>

            <div className="rounded-xl bg-surface-container border border-outline-variant p-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-on-surface-variant">خدمت:</span>
                <span className="font-label text-label-md text-on-surface">رنگ و لایت تخصصی</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-on-surface-variant">متخصص:</span>
                <span className="font-label text-label-md text-on-surface">نیلوفر رضایی</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-on-surface-variant">زمان مراجعه:</span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  شنبه ۱۴ آذر • ۱۱:۳۰
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-outline-variant pt-2 mt-1 gap-2">
                <span className="font-body text-body-sm text-on-surface-variant">کد پیگیری:</span>
                <span className="font-mono text-mono-md text-primary" dir="ltr">
                  NRJ-4829
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => pick(1)}
              className="w-full rounded-full border border-primary text-primary py-2.5 font-label text-label-md hover:bg-surface-container transition-colors"
            >
              شروع مجدد نمایش مراحل
            </button>
          </div>

          <div className="px-4 sm:px-5 py-2.5 bg-off-white border-t border-outline-variant flex items-center justify-between text-on-surface-variant">
            <span className="font-label text-label-sm">قدرت‌گرفته از نارژین</span>
            <span className="font-mono text-label-sm" dir="ltr">
              narjin.ir
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
