"use client";
import { editor, type Copy } from "@/lib/editor";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  type Plan,
  allPlanFeatures,
  durationLabel,
  featureLine,
  featuredPlanId,
  isFeatureIncluded,
  orderPlansForDisplay,
  planGridClass,
} from "@/lib/api";

type ViewState = "ready" | "loading" | "error" | "empty";

export default function PricingClient({
  copy,
  trialText,
  initialPlans,
  faqs,
}: {
  copy: Copy;
  trialText: string;
  initialPlans: Plan[] | null;
  faqs: { question: string; answer: string }[];
}) {
  const { text, link, show } = useMemo(() => editor(copy), [copy]);
  const [plans, setPlans] = useState<Plan[]>(initialPlans ?? []);
  const [fetching, setFetching] = useState(initialPlans === null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (!show("plans") || initialPlans !== null) return;
    let cancelled = false;
    (async () => {
      setFetching(true);
      setFetchError(null);
      try {
        const res = await fetch("/api/plans/");
        if (!res.ok) throw new Error(`خطا ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error(text("plans.label", "داده پلن‌ها معتبر نیست"));
        if (!cancelled) setPlans(data as Plan[]);
      } catch (e) {
        if (!cancelled) {
          setFetchError(e instanceof Error ? e.message : text("plans.label2", "مشکلی در دریافت تعرفه‌ها پیش آمد"));
        }
      } finally {
        if (!cancelled) setFetching(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [initialPlans, show, text]);

  const state: ViewState = fetching ? "loading" : fetchError ? "error" : plans.length === 0 ? "empty" : "ready";

  const view: ViewState = state;

  const featuredId = featuredPlanId(plans);
  const globalFeatures = allPlanFeatures(plans);

  const ctaFor = (plan: Plan) => {
    const title = plan.title || "";
    if (!plan.price || plan.price <= 0) {
      return {
        href: link("plans.href", "https://panel.narjin.ir"),
        external: true,
        label: text("plans.label3", "رایگان شروع کنید"),
      };
    }
    if (/سازمان|enterprise|business|چندشعبه/i.test(title)) {
      return { href: link("plans.href2", "/#contact"), external: false, label: text("plans.label4", "تماس با فروش") };
    }
    return {
      href: link("plans.href3", "https://panel.narjin.ir"),
      external: true,
      label: text("plans.label5", "شروع این پلن"),
    };
  };

  return (
    <main className="bg-surface text-on-surface font-body antialiased">
      {/* HERO + TRIAL BANNER */}
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">{text("hero.title", "تعرفه‌های نارژین")}</h1>
        </div>
      )}
      {show("hero") && (
        <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-14 sm:pb-20">
          <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5 sm:gap-6">
            {show("badge") && (
              <span className="rounded-full bg-dark-green border border-accent/40 px-4 py-1.5 font-label text-label-sm sm:text-label-md text-mint">
                {text("hero.caption", "شفاف، بدون هزینه پنهان")}
              </span>
            )}
            <h1 className="mt-1 sm:mt-2 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest">
              {text("hero.title", "تعرفه‌های نارژین")}
            </h1>
            {show("description") && (
              <p className="mt-1 font-body text-body-md sm:text-body-lg text-mint/90 max-w-2xl">
                {text(
                  "hero.body",
                  "متناسب با اندازه سالن زیبایی و آرایشگاه خود انتخاب کنید. هر زمان که سالن و آرایشگاه شما رشد کرد، می‌توانید پلن خود را به سادگی ارتقا دهید.",
                )}
              </p>
            )}

            {show("trial") && trialText && (
              <div className="w-full max-w-3xl rounded-[24px] bg-dark-green border border-accent/40 px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                <div className="flex items-center gap-3 text-center sm:text-right">
                  <span className="material-symbols-outlined text-mint text-headline-md shrink-0" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-headline text-label-md sm:text-label-lg text-on-deep-forest">{trialText}</span>
                </div>
                {show("hero.href") && (
                  <Link
                    href={link("hero.href", "/features")}
                    className="font-label text-label-md text-mint underline hover:text-soft-mint shrink-0"
                  >
                    {text("hero.button", "مشاهده تمام امکانات")}
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PLANS */}
      {show("plans") && (
        <section id="plans-grid" className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {view === "loading" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-[24px] bg-surface-container-low border border-outline-variant p-8 h-72 animate-pulse"
                  />
                ))}
              </div>
            )}

            {view === "error" && (
              <div className="rounded-[24px] bg-error-container text-on-error-container p-6 sm:p-8 text-center flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-display-md" aria-hidden="true">
                  error_outline
                </span>
                <h2 className="font-headline text-headline-md">
                  {text("plans.heading", "خطا در دریافت لیست تعرفه‌ها")}
                </h2>
                <p className="font-body text-body-md">
                  {fetchError || "لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید."}
                </p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md"
                >
                  {text("plans.button", "تلاش مجدد")}
                </button>
              </div>
            )}

            {view === "empty" && (
              <div className="rounded-[24px] bg-surface-container border border-outline-variant p-8 sm:p-12 text-center flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-display-md text-primary" aria-hidden="true">
                  inventory_2
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {text("plans.heading2", "در حال حاضر پلنی برای نمایش وجود ندارد")}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {text("plans.body", "برای دریافت تعرفه‌های به‌روز با تیم فروش نارژین تماس بگیرید.")}
                </p>
                {show("plans.href4") && (
                  <Link
                    href={link("plans.href4", "/#contact")}
                    className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md"
                  >
                    {text("plans.button2", "تماس با تیم فروش")}
                  </Link>
                )}
              </div>
            )}

            {view === "ready" && (
              <div className={`grid items-stretch gap-5 sm:gap-6 ${planGridClass(plans.length)}`}>
                {orderPlansForDisplay(plans).map((plan) => {
                  const featured = plan.id === featuredId;
                  const cta = ctaFor(plan);
                  const included = (plan.features || []).filter((pf) => isFeatureIncluded(pf)).slice(0, 3);
                  const shownIds = new Set(included.map((pf) => pf.feature?.id));
                  const missing = globalFeatures.find((f) => !shownIds.has(f.id));
                  const period =
                    plan.price > 0
                      ? `/ ${durationLabel(plan.duration_days) || "ماه"}`
                      : text("plans.label6", "/ ۱۴ روز");

                  return (
                    <article
                      key={plan.id}
                      className={
                        featured
                          ? "rounded-[24px] bg-deep-forest text-on-deep-forest border-2 border-accent p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-2xl"
                          : plan.price <= 0
                            ? "rounded-[24px] bg-surface-container-low border border-outline-variant p-6 sm:p-7 flex flex-col justify-between gap-6"
                            : "rounded-[24px] bg-surface-container border border-outline-variant p-6 sm:p-7 flex flex-col justify-between gap-6"
                      }
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                          <h2
                            className={
                              "font-headline text-headline-md " + (featured ? "text-on-deep-forest" : "text-on-surface")
                            }
                          >
                            {plan.title}
                          </h2>
                          {featured && (
                            <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm shrink-0">
                              {text("plans.caption", "پیشنهاد ویژه")}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center flex-wrap gap-2">
                          <span
                            className={
                              "font-display text-headline-lg tabular-nums " + (featured ? "text-mint" : "text-primary")
                            }
                          >
                            {plan.price > 0 ? plan.price.toLocaleString("fa-IR") : text("plans.label7", "رایگان")}
                          </span>
                          <span
                            className={
                              "font-body text-body-sm " + (featured ? "text-accent" : "text-on-surface-variant")
                            }
                          >
                            {period}
                          </span>
                        </div>
                        <ul
                          className={
                            "flex flex-col gap-2.5 pt-4 border-t " +
                            (featured ? "border-dark-green" : "border-outline-variant")
                          }
                        >
                          {included.map((pf, idx) => (
                            <li
                              key={`${plan.id}-${idx}`}
                              className={
                                "flex items-start gap-2 font-body text-body-sm " +
                                (featured ? "text-on-deep-forest" : "text-on-surface")
                              }
                            >
                              <span
                                className={
                                  "material-symbols-outlined text-headline-sm shrink-0 " +
                                  (featured ? "text-mint" : "text-primary")
                                }
                                aria-hidden="true"
                              >
                                {featured ? "check_circle" : "check"}
                              </span>
                              <span>{featureLine(pf)}</span>
                            </li>
                          ))}
                          {missing && (
                            <li className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                              <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">
                                close
                              </span>
                              <span className="line-through">{missing.title}</span>
                            </li>
                          )}
                        </ul>
                      </div>

                      {show("planButtons") &&
                        (cta.external ? (
                          <a
                            href={cta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              "w-full rounded-full py-3 text-center font-label text-label-lg transition-colors " +
                              (featured
                                ? "bg-mint text-on-mint hover:bg-soft-mint"
                                : plan.price <= 0
                                  ? "border border-primary text-primary hover:bg-surface-container"
                                  : "bg-primary text-on-primary hover:bg-dark-green")
                            }
                          >
                            {cta.label}
                          </a>
                        ) : (
                          <Link
                            href={cta.href}
                            className={
                              "w-full rounded-full py-3 text-center font-label text-label-lg transition-colors " +
                              (featured
                                ? "bg-mint text-on-mint hover:bg-soft-mint"
                                : "border border-primary text-primary hover:bg-surface-container")
                            }
                          >
                            {cta.label}
                          </Link>
                        ))}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section id="pricing-faq" className="bg-soft-mint text-on-soft-mint py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-surface text-center mb-8 sm:mb-12">
              {text("faq.heading", "پرسش‌های متداول تعرفه‌ها")}
            </h2>
            <div className="flex flex-col gap-3">
              {faqs.map((f, i) => (
                <details
                  key={f.question}
                  name="price-faq"
                  open={i === 0}
                  className="group rounded-lg bg-warm-ivory border border-outline-variant px-4 sm:px-6 py-4 open:bg-surface-container"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-on-surface">
                    <span>{f.question}</span>
                    <span
                      className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant pt-3 mt-3 border-t border-outline-variant">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {show("cta") && (
        <section className="bg-deep-forest text-on-deep-forest py-16 sm:py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 sm:gap-6">
            <h2 className="font-display text-[28px] leading-[38px] sm:text-display-md text-on-deep-forest text-balance">
              {text("cta.heading", "هنوز مطمئن نیستید کدام پلن مناسب شماست؟")}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {show("cta.href") && (
                <Link
                  href={link("cta.href", "/features")}
                  className="rounded-full bg-mint text-on-mint px-6 sm:px-7 py-3.5 font-label text-label-lg hover:bg-soft-mint transition-colors"
                >
                  {text("cta.button", "مقایسه کامل امکانات")}
                </Link>
              )}
              {show("cta.href2") && (
                <Link
                  href={link("cta.href2", "/#contact")}
                  className="rounded-full border border-accent text-mint px-6 sm:px-7 py-3.5 font-label text-label-lg hover:bg-dark-green transition-colors"
                >
                  {text("cta.button2", "مشاوره رایگان با فروش")}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
