import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

const faDigits = ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰"];

export default function Faq({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text } = editor(copy);
  return (
    <section id="faq" className="bg-off-white text-on-off-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 flex flex-col items-center gap-3 sm:gap-4">
          <span className="font-label text-label-md text-primary">{text("faq.caption", "پاسخ به پرسش‌های شما")}</span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {site.settings.faq_title || "سوالات متداول"}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {site.faqs.map((f, i) => (
            <details
              key={f.question}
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
