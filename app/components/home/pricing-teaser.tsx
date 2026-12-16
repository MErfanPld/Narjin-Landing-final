import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";
import { getPlans } from "@/lib/plans";
import { type Plan, featureLine, featuredPlanId, isFeatureIncluded, orderPlansForDisplay } from "@/lib/api";

function planBullets(plan: Plan): string[] {
  return (plan.features || [])
    .filter((pf) => isFeatureIncluded(pf) && (pf.feature?.title || pf.value))
    .slice(0, 4)
    .map(featureLine);
}

export default async function PricingTeaser({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const plans = await getPlans();
  const display = plans ? orderPlansForDisplay(plans).slice(0, 3) : [];
  const featuredId = display.length ? featuredPlanId(display) : undefined;

  return (
    <section id="pricing" className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center gap-3 sm:gap-4">
          <span className="font-label text-label-md text-primary">
            {text("pricing.caption", "تعرفه‌های شفاف و انعطاف‌پذیر")}
          </span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {site.settings.pricing_title || "پلن مناسب سالن و آرایشگاه خود را انتخاب کنید"}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {text("pricing.body", "تمام پلن‌ها با ۱۴ روز تست رایگان و بدون محدودیت شروع می‌شوند.")}
          </p>
        </div>

        {display.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {display.map((plan) => {
              const featured = plan.id === featuredId;
              const bullets = planBullets(plan);
              return (
                <article
                  key={plan.id}
                  className={
                    featured
                      ? "rounded-[24px] bg-deep-forest text-on-deep-forest border-2 border-accent p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8 shadow-2xl"
                      : "rounded-[24px] bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8"
                  }
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={
                          "font-headline text-headline-md " + (featured ? "text-on-deep-forest" : "text-on-surface")
                        }
                      >
                        {plan.title}
                      </h3>
                      {featured && (
                        <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm shrink-0">
                          {text("pricing.caption2", "پیشنهاد نارژین")}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline flex-wrap gap-2">
                      <span
                        className={
                          "font-display text-headline-lg tabular-nums " + (featured ? "text-mint" : "text-primary")
                        }
                      >
                        {plan.price > 0 ? plan.price.toLocaleString("fa-IR") : text("pricing.label", "رایگان")}
                      </span>
                      <span
                        className={"font-body text-body-sm " + (featured ? "text-accent" : "text-on-surface-variant")}
                      >
                        {plan.price > 0
                          ? `تومان / ${plan.duration_days === 365 || plan.duration_days === 366 ? text("pricing.label2", "سالانه") : text("pricing.label3", "ماهانه")}`
                          : text("pricing.label4", "/ ۱۴ روز اول")}
                      </span>
                    </div>
                    {bullets.length > 0 && (
                      <ul
                        className={
                          "flex flex-col gap-3 pt-4 border-t " +
                          (featured ? "border-dark-green" : "border-outline-variant")
                        }
                      >
                        {bullets.map((b, i) => (
                          <li
                            key={`${plan.id}-${i}`}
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
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {show("pricing.href") && (
                    <a
                      href={link("pricing.href", "/pricing")}
                      className={
                        "w-full rounded-full py-3 px-6 text-center font-label text-label-lg transition-colors " +
                        (featured
                          ? "bg-mint text-on-mint hover:bg-soft-mint"
                          : "border border-primary text-primary hover:bg-surface-container")
                      }
                    >
                      {text("pricing.button", "مشاهده و انتخاب پلن")}
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center">
            {show("pricing.href2") && (
              <a
                href={link("pricing.href2", "/pricing")}
                className="inline-flex rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-dark-green transition-colors"
              >
                {text("pricing.button2", "مشاهده تعرفه‌ها")}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
