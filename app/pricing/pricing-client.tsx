"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { editor, type Copy } from "@/lib/editor";
import { type Plan, allPlanFeatures, durationLabel, featuredPlanId, formatPlanPrice, orderPlansForDisplay, planFeatureState } from "@/lib/api";

export default function PricingClient({ copy, trialText, initialPlans, faqs }: {
  copy: Copy; trialText: string; initialPlans: Plan[] | null;
  faqs: { question: string; answer: string }[];
}) {
  const { text, link, show } = useMemo(() => editor(copy), [copy]);
  const [plans, setPlans] = useState(initialPlans);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialPlans === null);
  async function retry() {
    setLoading(true);
    try {
      const response = await fetch("/api/plans/", { cache: "no-store" });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!Array.isArray(result)) throw new Error();
      setPlans(result);
      setError(false);
    } catch { setError(true); }
    finally { setLoading(false); }
  }
  const items = plans ?? [];
  const features = allPlanFeatures(items);
  const recommended = featuredPlanId(items);
  return <main>
    {show("hero") ? <header className="nr-page-head"><div className="nr-wrap">
      {show("badge") && <span className="nr-eyebrow">{text("hero.caption", "تعرفه‌های شفاف")}</span>}
      <h1>{text("hero.title", "تعرفه‌های نارژین")}</h1>
      {show("description") && <p>{text("hero.body", "پلن مناسب سالن خود را انتخاب کنید.")}</p>}
      {show("trial") && trialText && <p>{trialText}</p>}
    </div></header> : <h1 className="sr-only">{text("hero.title", "تعرفه‌های نارژین")}</h1>}
    {show("plans") && <section id="plans-grid" className="nr-section"><div className="nr-wrap">
      {error && <div role="alert"><p>دریافت تعرفه‌ها ناموفق بود.</p><button className="nr-button" disabled={loading} onClick={retry}>تلاش مجدد</button></div>}
      {!error && items.length === 0 && <p>در حال حاضر پلنی برای نمایش وجود ندارد.</p>}
      {!error && items.length > 0 && <div className="nr-pricing-grid">{orderPlansForDisplay(items).map(plan => {
        const highlighted = plan.id === recommended;
        return <article className={`nr-price-card ${highlighted ? "nr-price-highlight" : ""}`} key={plan.id}>
          {highlighted && <span className="nr-popular">{text("plans.caption", "پیشنهادی")}</span>}
          <h2>{plan.title}</h2>
          <p className="nr-price-amount">{formatPlanPrice(plan.price)}</p>
          <p className="nr-price-duration">{durationLabel(plan.duration_days)}</p>
          <ul>{features.map(feature => {
            const state = planFeatureState(plan, feature.key);
            return <li key={feature.key} className={state.included === false ? "nr-disabled" : ""}>
              <span aria-hidden="true">{state.included === true ? "✓" : state.included === false ? "×" : "؟"}</span>
              <span>{feature.title}{state.included === true && state.note ? `: ${state.note}` : ""}{state.included === null ? " (اطلاعات نامشخص)" : ""}</span>
            </li>;
          })}</ul>
          {show("planButtons") && <a className="nr-button" href={link("plans.href3", "https://panel.narjin.ir")}>{text("plans.label5", "شروع این پلن")}</a>}
        </article>;
      })}</div>}
    </div></section>}
    {faqs.length > 0 && <section id="pricing-faq" className="nr-section nr-section-cream"><div className="nr-wrap nr-faq">
      <h2 className="nr-heading">{text("faq.heading", "پرسش‌های متداول تعرفه‌ها")}</h2>
      {faqs.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
    </div></section>}
    {show("cta") && <section className="nr-cta"><div className="nr-wrap">
      <h2>{text("cta.heading", "پلن مناسب خود را انتخاب کنید")}</h2>
      <Link className="nr-button" href={link("cta.href", "/features")}>{text("cta.button", "مقایسه امکانات")}</Link>
    </div></section>}
  </main>;
}
