import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

export default function Comparison({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text } = editor(copy);
  const st = site.settings;
  const without = site.comparison.without;
  const withNarjin = site.comparison.with;

  return (
    <section id="comparison" className="bg-deep-forest text-on-deep-forest py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center gap-3 sm:gap-4">
          <span className="font-label text-label-md text-accent">
            {text("comparison.caption", "مقایسه قبل و بعد از نارژین")}
          </span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-deep-forest text-balance">
            {st.comparison_title || "تفاوت یک سالن و آرایشگاه سنتی با سالن و آرایشگاهی که هوشمند مدیریت می‌شود"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          <div className="rounded-[24px] bg-charcoal border border-muted-gray/30 p-6 sm:p-8 lg:p-10 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-muted-gray/20 pb-4">
              <h3 className="font-headline text-headline-md text-on-charcoal">
                {st.comparison_without_title || "بدون نارژین"}
              </h3>
              <span className="rounded-full bg-error-container text-on-error-container px-3 py-1 font-label text-label-sm">
                {text("comparison.caption2", "روش سنتی")}
              </span>
            </div>
            <ul className="flex flex-col gap-4">
              {without.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-body text-body-md sm:text-body-lg text-on-charcoal/80"
                >
                  <span className="material-symbols-outlined text-error-container shrink-0" aria-hidden="true">
                    close
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] bg-mint text-on-mint border-2 border-accent p-6 sm:p-8 lg:p-10 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/20 pb-4">
              <h3 className="font-headline text-headline-md text-deep-forest">
                {st.comparison_with_title || "با نارژین"}
              </h3>
              <span className="rounded-full bg-primary text-on-primary px-3 py-1 font-label text-label-sm">
                {text("comparison.caption3", "مدیریت هوشمند")}
              </span>
            </div>
            <ul className="flex flex-col gap-4">
              {withNarjin.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-body text-body-md sm:text-body-lg text-deep-forest font-medium"
                >
                  <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
