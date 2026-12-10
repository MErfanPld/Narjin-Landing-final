import Link from "next/link";
import { type ContentMap, arr, txt } from "@/lib/content";

type Section = { title?: string; body?: string; anchor?: string };

const pClass = "font-body text-body-md text-on-surface-variant leading-relaxed";

export default function LegalDocument({
  prefix,
  c,
  global,
  other,
}: {
  prefix: "terms" | "privacy";
  c: ContentMap;
  global: ContentMap;
  other: { href: string; label: string };
}) {
  const title = txt(c, `${prefix}.title`);
  const breadcrumb = txt(c, `${prefix}.breadcrumb_label`);
  const lastUpdated = txt(c, `${prefix}.last_updated`);
  const intro = txt(c, `${prefix}.intro`);
  const tocTitle = txt(c, `${prefix}.toc_title`, "فهرست بخش‌ها");
  const backToTop = txt(c, `${prefix}.back_to_top`, "بازگشت به بالا");
  const sections = arr<Section>(c, `${prefix}.sections`);
  const email = txt(c, `${prefix}.contact_email`, txt(global, "contact.email"));
  const phone = txt(c, `${prefix}.contact_phone`, txt(global, "contact.phone"));

  return (
    <main className="min-h-screen bg-warm-ivory pt-20 pb-20 sm:pb-24">
      <section className="bg-deep-forest text-on-deep-forest py-12 sm:py-14 mb-10 sm:mb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-3">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 font-label text-label-sm text-mint/80"
          >
            <Link href="/" className="hover:text-mint">
              خانه
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-mint">{breadcrumb}</span>
          </nav>
          <h1 className="mt-1 font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest">
            {title}
          </h1>
          {lastUpdated && (
            <span className="font-body text-body-sm text-accent tabular-nums">
              آخرین به‌روزرسانی: {lastUpdated}
            </span>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-surface-container border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-on-surface">{tocTitle}</h2>
            <nav aria-label="فهرست بخش‌ها" className="flex flex-col gap-2.5">
              {sections.map((item, i) => (
                <a
                  key={`${item.anchor}-${i}`}
                  href={`#${item.anchor || `sec-${i}`}`}
                  className={
                    i === 0
                      ? "font-label text-label-md text-primary border-r-2 border-primary pr-3 py-0.5"
                      : "font-body text-body-sm text-on-surface-variant hover:text-primary pr-3 py-0.5 transition-colors"
                  }
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="lg:col-span-8 max-w-prose w-full rounded-2xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 lg:p-12 flex flex-col gap-8">
          {intro && (
            <section className="flex flex-col gap-3 scroll-mt-28">
              <p className={pClass}>{intro}</p>
            </section>
          )}

          {sections.map((item, i) => (
            <section
              key={`${item.anchor}-${i}`}
              id={item.anchor || `sec-${i}`}
              className="flex flex-col gap-3 pt-6 border-t border-outline-variant scroll-mt-28"
            >
              <h2 className="font-headline text-headline-md text-on-surface">{item.title}</h2>
              <p className={pClass}>{item.body}</p>
            </section>
          ))}

          {(email || phone) && (
            <div className="flex flex-col gap-2 pt-6 border-t border-outline-variant">
              {email && (
                <span className={pClass}>
                  ایمیل:{" "}
                  <a href={`mailto:${email}`} className="font-semibold text-primary hover:underline" dir="ltr">
                    {email}
                  </a>
                </span>
              )}
              {phone && (
                <span className={pClass}>
                  تلفن:{" "}
                  <a href={`tel:${phone}`} className="font-semibold text-primary hover:underline tabular-nums">
                    {phone}
                  </a>
                </span>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-5">
            <Link
              href={other.href}
              className="font-label text-label-md text-primary underline-offset-2 hover:underline"
            >
              {other.label}
            </Link>
            <a
              href={`#${sections[0]?.anchor || "sec-0"}`}
              className="font-label text-label-md text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
            >
              {backToTop}
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
