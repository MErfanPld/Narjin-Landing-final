"use client";

type TocItem = { id: string; label: string; level?: number };

export default function DocumentToc({ title, ariaLabel, items, activeId }: {
  title: string;
  ariaLabel?: string;
  items: TocItem[];
  activeId?: string;
}) {
  if (!items.length) return null;
  const links = (mobile = false) => (
    <nav aria-label={ariaLabel || title} className="nr-toc-links">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={item.level === 3 ? "nr-toc-sub" : undefined}
          aria-current={activeId === item.id ? "location" : undefined}
          onClick={mobile ? (event) => {
            const details = event.currentTarget.closest("details");
            if (details) details.open = false;
          } : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );

  return (
    <aside className="nr-toc" aria-label={title}>
      <div className="nr-toc-desktop">
        <h2>{title}</h2>
        {links()}
      </div>
      <details className="nr-toc-mobile">
        <summary>{title}<span className="material-symbols-outlined" aria-hidden="true">expand_more</span></summary>
        {links(true)}
      </details>
    </aside>
  );
}
