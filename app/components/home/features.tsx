import Link from "next/link";
import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

const fallback = [
  { title: "تقویم تیم", description: "نوبت‌ها و زمان‌های آزاد اعضای تیم را یک‌جا مدیریت کنید.", icon: "calendar_month" },
  { title: "یادآوری پیامکی", description: "جزئیات نوبت را به مشتری یادآوری کنید.", icon: "sms" },
  { title: "گزارش مالی", description: "درآمد و وضعیت پرداخت‌های ثبت‌شده را بررسی کنید.", icon: "bar_chart" },
];
const images = ["/images/redesign/editorial-0.jpg", "/images/redesign/editorial-2.jpg", "/images/redesign/editorial-3.jpg"];

export default function Features({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text, link, show } = editor(copy);
  const cards = site.features.length ? site.features.slice(0, 3) : fallback;
  return (
    <section id="features" className="nr-section" aria-labelledby="features-heading">
      <div className="nr-wrap">
        <div className="nr-section-head">
          <div>
            <span className="nr-eyebrow">{text("features.caption", "امکانات نارژین")}</span>
            <h2 id="features-heading" className="nr-heading">{site.settings.features_title}</h2>
            <p className="nr-lead">{text("features.body", "ابزارهایی برای برنامه‌ریزی و مدیریت روزمرهٔ سالن.")}</p>
          </div>
          {show("features.href") && <Link className="nr-link" href={link("features.href", "/features")}>مشاهده همه امکانات</Link>}
        </div>
        <div className="nr-three">
          {cards.map((feature, index) => (
            <article className="nr-feature-photo" key={`${feature.title}-${index}`}>
              <PageImage
                src={link(`features.image${index + 1}`, images[index])}
                alt={text(`features.alt${index + 1}`, feature.title)}
                className="w-full h-auto object-contain"
              />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
