import { type ContentMap, strList, txt } from "@/lib/content";

export default function Comparison({ c }: { c: ContentMap }) {
  const eyebrow = txt(c, "comparison.eyebrow");
  const title = txt(c, "comparison.title");
  const withoutTitle = txt(c, "comparison.without_title");
  const withoutBadge = txt(c, "comparison.without_badge");
  const withTitle = txt(c, "comparison.with_title");
  const withBadge = txt(c, "comparison.with_badge");
  const without = strList(c, "comparison.without_items");
  const withNarjin = strList(c, "comparison.with_items");

  return (
    <section id="comparison" className="bg-deep-forest text-on-deep-forest py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center gap-3 sm:gap-4">
          {eyebrow && <span className="font-label text-label-md text-accent">{eyebrow}</span>}
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-deep-forest text-balance">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          <div className="rounded-[24px] bg-charcoal border border-muted-gray/30 p-6 sm:p-8 lg:p-10 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-muted-gray/20 pb-4">
              <h3 className="font-headline text-headline-md text-on-charcoal">{withoutTitle}</h3>
              {withoutBadge && (
                <span className="rounded-full bg-error-container text-on-error-container px-3 py-1 font-label text-label-sm">
                  {withoutBadge}
                </span>
              )}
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
              <h3 className="font-headline text-headline-md text-deep-forest">{withTitle}</h3>
              {withBadge && (
                <span className="rounded-full bg-primary text-on-primary px-3 py-1 font-label text-label-sm">
                  {withBadge}
                </span>
              )}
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
