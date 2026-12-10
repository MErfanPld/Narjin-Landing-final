import { type ContentMap, arr, txt } from "@/lib/content";

type SmsPanel = { meta?: string; header?: string; message?: string; delivery?: string };
type LinkPanel = { badge?: string; image?: string; url_text?: string; image_alt?: string };
type StatsPanel = { cards?: { label?: string; value?: string; note?: string }[] };
type FeatureItem = {
  icon?: string;
  badge?: string;
  title?: string;
  description?: string;
  panel_type?: string;
  stat_label?: string;
  stat_value?: string;
  panel_sms?: SmsPanel;
  panel_link?: LinkPanel;
  panel_stats?: StatsPanel;
};

const cardShell = [
  "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-warm-ivory border border-outline-variant p-5 sm:p-8 lg:p-12",
  "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-surface-container-low border border-outline-variant p-5 sm:p-8 lg:p-12",
  "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-[24px] bg-dark-green text-on-dark-green p-5 sm:p-8 lg:p-12 border border-accent/30",
];

function Panel({ item }: { item: FeatureItem }) {
  const type = item.panel_type;
  if (type === "link") {
    const p = item.panel_link || {};
    return (
      <div className="relative rounded-xl overflow-hidden border border-outline-variant aspect-[4/3]">
        {p.image && (
          <img src={p.image} alt={p.image_alt || ""} className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 rounded-lg bg-warm-ivory/95 text-on-warm-ivory p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 border border-outline-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              link
            </span>
            <span className="font-mono text-mono-md text-primary" dir="ltr">
              {p.url_text}
            </span>
          </div>
          {p.badge && (
            <span className="rounded-full bg-mint text-on-mint px-3 py-1 font-label text-label-sm">
              {p.badge}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (type === "stats") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
        {(item.panel_stats?.cards || []).map((card, i) => (
          <div
            key={`${card.label}-${i}`}
            className="rounded-xl bg-deep-forest p-5 border border-accent/30 flex flex-col gap-2"
          >
            <span className="font-label text-label-sm text-accent">{card.label}</span>
            <span className="font-display text-headline-md text-on-deep-forest tabular-nums">
              {card.value}
            </span>
            <span className="font-label text-label-sm text-mint">{card.note}</span>
          </div>
        ))}
      </div>
    );
  }

  const p = item.panel_sms || {};
  return (
    <div className="rounded-xl bg-deep-forest text-on-deep-forest p-5 sm:p-6 border border-accent/30 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-green pb-3">
        <span className="font-label text-label-md text-mint">{p.header}</span>
        {p.meta && (
          <span className="font-mono text-label-sm text-accent tabular-nums">{p.meta}</span>
        )}
      </div>
      <p className="font-body text-body-md text-soft-mint leading-relaxed">{p.message}</p>
      {p.delivery && (
        <div className="flex items-center gap-2 text-mint">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            done_all
          </span>
          <span className="font-label text-label-sm tabular-nums">{p.delivery}</span>
        </div>
      )}
    </div>
  );
}

export default function Features({ c }: { c: ContentMap }) {
  const eyebrow = txt(c, "features.eyebrow");
  const title = txt(c, "features.title");
  const items = arr<FeatureItem>(c, "features.items").slice(0, 3);

  return (
    <section
      id="features"
      className="relative bg-soft-mint text-on-soft-mint py-16 sm:py-24 bg-botanical-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-14 flex flex-col gap-3 sm:gap-4">
          {eyebrow && <span className="font-label text-label-md text-primary">{eyebrow}</span>}
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {title}
          </h2>
        </div>

        <div className="flex flex-col gap-8 sm:gap-12">
          {items.map((item, i) => {
            const reversed = item.panel_type === "link";
            return (
              <div key={`${item.title}-${i}`} className={cardShell[i] || cardShell[1]}>
                <div
                  className={
                    (reversed ? "order-2 lg:order-1 " : "") +
                    "lg:col-span-6 flex flex-col gap-4 min-w-0"
                  }
                >
                  {item.badge && (
                    <span className="inline-flex self-start items-center gap-2 rounded-full bg-mint text-on-mint px-4 py-1 font-label text-label-sm">
                      {item.icon && (
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      <span>{item.badge}</span>
                    </span>
                  )}
                  <h3
                    className={
                      "font-headline text-headline-lg " +
                      (i === 2 ? "text-on-deep-forest" : "text-on-surface")
                    }
                  >
                    {item.title}
                  </h3>
                  <p
                    className={
                      "font-body text-body-md sm:text-body-lg text-pretty " +
                      (i === 2 ? "text-mint/90" : "text-on-surface-variant")
                    }
                  >
                    {item.description}
                  </p>
                  {item.stat_value && (
                    <div className="flex items-center gap-4 pt-2">
                      <span className="font-display text-headline-lg text-primary tabular-nums">
                        {item.stat_value}
                      </span>
                      <span
                        className={
                          "font-body text-body-sm " +
                          (i === 2 ? "text-mint/90" : "text-on-surface-variant")
                        }
                      >
                        {item.stat_label}
                      </span>
                    </div>
                  )}
                </div>
                <div
                  className={
                    (reversed ? "order-1 lg:order-2 " : "") + "lg:col-span-6 min-w-0"
                  }
                >
                  <Panel item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
