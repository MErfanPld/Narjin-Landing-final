import Link from "next/link";
import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";
import { getPlans } from "@/lib/plans";
import { allPlanFeatures, durationLabel, featuredPlanId, formatPlanPrice, orderPlansForDisplay, planFeatureState } from "@/lib/api";

export default async function PricingTeaser({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const plans = await getPlans();
  const display = plans ? orderPlansForDisplay(plans).slice(0, 3) : [];
  const featured = featuredPlanId(display);
  const features = plans ? allPlanFeatures(plans) : [];
  return <section id="pricing" className="nr-section nr-section-cream"><div className="nr-wrap">
    <div className="nr-section-head"><div>
      <span className="nr-eyebrow">{text("pricing.caption", "تعرفه‌ها")}</span>
      <h2 className="nr-heading">{site.settings.pricing_title}</h2>
      <p className="nr-lead">{text("pricing.body", site.settings.pricing_trial_text)}</p>
    </div><Link className="nr-link" href={link("pricing.href", "/pricing")}>{text("pricing.button", "مقایسه همه پلن‌ها")}</Link></div>
    {plans === null && <p role="alert">دریافت تعرفه‌ها ناموفق بود. برای اطلاع از پلن‌ها صفحهٔ تعرفه‌ها را باز کنید.</p>}
    {plans && plans.length === 0 && <p>در حال حاضر پلنی برای نمایش وجود ندارد.</p>}
    {display.length > 0 && <div className="nr-pricing-grid">{display.map(plan => <article key={plan.id} className={`nr-price-card ${plan.id === featured ? "nr-price-highlight" : ""}`}>
      {plan.id === featured && <span className="nr-popular">{text("pricing.caption2", "پیشنهادی")}</span>}
      <h3>{plan.title}</h3><p className="nr-price-amount">{formatPlanPrice(plan.price)}</p><p className="nr-price-duration">{durationLabel(plan.duration_days)}</p>
      <ul>{features.map(feature => {const state=planFeatureState(plan,feature.key);return <li key={feature.key} className={state.included === false ? "nr-disabled" : ""}>
        <span aria-hidden="true">{state.included === true ? "✓" : state.included === false ? "×" : "؟"}</span>
        <span>{feature.title}{state.included === true && state.note ? `: ${state.note}` : ""}{state.included === null ? " (اطلاعات نامشخص)" : ""}</span>
      </li>})}</ul>
      {show("pricing.href") && <Link className="nr-button" href={link("pricing.href", "/pricing")}>{text("pricing.button", "مشاهده پلن")}</Link>}
    </article>)}</div>}
  </div></section>;
}
