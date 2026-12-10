import { type ContentMap, arr, txt } from "@/lib/content";

const faDigits = ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰"];

export default function Faq({ c }: { c: ContentMap }) {
  const eyebrow = txt(c, "faq.eyebrow");
  const title = txt(c, "faq.title");
  const items = arr<{ question: string; answer: string; is_visible?: boolean }>(c, "faq.items").filter(
    (f) => f.is_visible !== false,
  );

  return (
    <section id="faq" className="bg-off-white text-on-off-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 flex flex-col items-center gap-3 sm:gap-4">
          {eyebrow && <span className="font-label text-label-md text-primary">{eyebrow}</span>}
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {title}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {items.map((f, i) => (
            <details
              key={`${f.question}-${i}`}
              name="home-faq"
              open={i === 0}
              className="group rounded-lg bg-warm-ivory border border-outline-variant px-4 sm:px-6 py-4 transition-colors open:bg-surface-container"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-on-surface">
                <span>
                  {faDigits[i] ?? i + 1}. {f.question}
                </span>
                <span
                  className="material-symbols-outlined text-primary transition-transform group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="pt-3 border-t border-outline-variant mt-3">
                <p className="font-body text-body-md text-on-surface-variant">{f.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
