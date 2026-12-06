import type { ReactNode } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { type Plan, formatPlanPrice, durationLabel } from "@/lib/api";

export type PlanRow = { id: number; title: string; included: boolean; note: string };

export default function PlanCard({
  plan,
  featured,
  rows,
  cta,
  badge = "پیشنهادی",
}: {
  plan: Plan;
  featured: boolean;
  rows: PlanRow[];
  cta: ReactNode;
  badge?: string;
}) {
  const free = !plan.price || plan.price <= 0;
  const period = durationLabel(plan.duration_days);

  return (
    <article
      className={
        featured
          ? "bg-surface border-2 border-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg narjin-shadow relative"
          : "bg-surface border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg"
      }
    >
      {featured && (
        <span className="bg-primary text-on-primary px-3 py-0.5 rounded-full font-label text-label-sm w-fit self-start mb-gutter-sm">
          {badge}
        </span>
      )}
      <div className="flex flex-col gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-sm text-on-surface">{plan.title}</h3>
        </div>
        <div className="py-gutter-sm border-y border-outline">
          <span
            className={
              featured
                ? "font-headline text-headline-lg-mobile text-primary tabular-nums"
                : "font-headline text-headline-lg-mobile text-on-surface tabular-nums"
            }
          >
            {free ? formatPlanPrice(plan.price) : plan.price.toLocaleString("fa-IR") + " تومان"}
          </span>
          {period && (
            <span className="font-body text-body-sm text-on-surface-muted block mt-0.5">/ {period}</span>
          )}
        </div>
        <ul className="flex flex-col gap-gutter-sm">
          {rows.map((f) => (
            <li
              key={f.id}
              className={
                f.included
                  ? "flex items-center gap-2 font-body text-body-sm text-on-surface"
                  : "flex items-center gap-2 font-body text-body-sm text-on-surface-muted"
              }
            >
              {f.included ? (
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
              ) : (
                <span className="material-symbols-outlined text-outline-strong text-[18px]">close</span>
              )}
              <span className={f.included ? "" : "line-through text-on-surface-muted/70"}>
                {f.title}
                {f.included && f.note ? (
                  <span className="mr-1 font-semibold text-primary">({f.note})</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-full">{cta}</div>
    </article>
  );
}