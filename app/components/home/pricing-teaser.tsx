import { type ContentMap, num, txt } from "@/lib/content";
import { getPlans } from "@/lib/plans";
import {
  type Plan,
  featureLine,
  featuredPlanId,
  isFeatureIncluded,
  orderPlansForDisplay,
} from "@/lib/api";

function planBullets(plan: Plan): string[] {
  return (plan.features || [])
    .filter((pf) => isFeatureIncluded(pf) && (pf.feature?.title || pf.value))
    .slice(0, 4)
    .map(featureLine);
}

export default async function PricingTeaser({ c }: { c: ContentMap }) {
  const plans = await getPlans();
  const maxPlans = num(c, "pricing.max_plans", 3);
  const display = plans ? orderPlansForDisplay(plans).slice(0, maxPlans) : [];
  const featuredId = display.length ? featuredPlanId(display) : undefined;

  const eyebrow = txt(c, "pricing.eyebrow");
  const title = txt(c, "pricing.title");
  const subtitle = txt(c, "pricing.subtitle");
  const ctaText = txt(c, "pricing.cta_text", "مشاهده و انتخاب پلن");
  const emptyCta = txt(c, "pricing.empty_cta_text", "مشاهده تعرفه‌ها");
  const featuredBadge = txt(c, "pricing.featured_badge", "پیشنهاد نارژین");
  const priceFree = txt(c, "pricing.price_free", "رایگان");
  const monthly = txt(c, "pricing.period_monthly", "ماهانه");
  const yearly = txt(c, "pricing.period_yearly", "سالانه");

  return (
    <section id="pricing" className="bg-warm-ivory text-on-warm-ivory py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center gap-3 sm:gap-4">
          {eyebrow && <span className="font-label text-label-md text-primary">{eyebrow}</span>}
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{subtitle}</p>
          )}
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
                          "font-headline text-headline-md " +
                          (featured ? "text-on-deep-forest" : "text-on-surface")
                        }
                      >
                        {plan.title}
                      </h3>
                      {featured && featuredBadge && (
                        <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm shrink-0">
                          {featuredBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline flex-wrap gap-2">
                      <span
                        className={
                          "font-display text-headline-lg tabular-nums " +
                          (featured ? "text-mint" : "text-primary")
                        }
                      >
                        {plan.price > 0 ? plan.price.toLocaleString("fa-IR") : priceFree}
                      </span>
                      <span
                        className={
                          "font-body text-body-sm " +
                          (featured ? "text-accent" : "text-on-surface-variant")
                        }
                      >
                        {plan.price > 0
                          ? `تومان / ${
                              plan.duration_days === 365 || plan.duration_days === 366 ? yearly : monthly
                            }`
                          : `/ ${txt(c, "pricing.period_trial", "۱۴ روز اول")}`}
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
                  <a
                    href="/pricing"
                    className={
                      "w-full rounded-full py-3 px-6 text-center font-label text-label-lg transition-colors " +
                      (featured
                        ? "bg-mint text-on-mint hover:bg-soft-mint"
                        : "border border-primary text-primary hover:bg-surface-container")
                    }
                  >
                    {ctaText}
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center">
            <a
              href="/pricing"
              className="inline-flex rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-dark-green transition-colors"
            >
              {emptyCta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
