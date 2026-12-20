import { editor, type Copy } from "@/lib/editor";
import type { SiteContent } from "@/lib/site";

const features = [
  { title: "تقویم تیم", body: "نوبت‌ها و زمان‌های آزاد اعضای تیم را در یک جا ببینید و مدیریت کنید.", icon: "calendar_month" },
  { title: "یادآوری پیامکی", body: "جزئیات نوبت به مشتری یادآوری می‌شود تا هماهنگی برای سالن ساده‌تر باشد.", icon: "sms" },
  { title: "گزارش مالی", body: "وضعیت پرداخت‌ها و درآمد ثبت‌شدهٔ سالن را در پنل بررسی کنید.", icon: "bar_chart" },
];

export default function Features({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text } = editor(copy);
  return (
    <section id="features" className="site-section bg-[#f2f5ee]" aria-labelledby="features-heading">
      <div className="site-container">
        <div className="site-section-heading max-w-2xl">
          <span className="site-eyebrow">{text("features.caption", "امکانات نارژین")}</span>
          <h2 id="features-heading" className="site-heading mt-3">{site.settings.features_title}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article className="site-panel site-card-space" key={feature.title}>
              <span className="material-symbols-outlined text-3xl text-[#004532]" aria-hidden="true">{feature.icon}</span>
              <h3 className="mt-5 text-xl font-bold text-[#004532]">{feature.title}</h3>
              <p className="mt-3 leading-8 text-[#41554a]">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
