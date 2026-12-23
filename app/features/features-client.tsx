import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import Link from "next/link";

type Feature = { title: string; description: string; icon: string };

export default function FeaturesClient({ copy, faqs, features }: {
  copy: Copy;
  faqs: { question: string; answer: string }[];
  features: Feature[];
}) {
  const { text, link, show } = editor(copy);
  const images = ["/images/redesign/editorial-2.jpg", "/images/redesign/editorial-1.jpg", "/images/redesign/editorial-3.jpg"];
  return (
    <main>
      {show("hero") ? (
        <section className="nr-page-head">
          <div className="nr-wrap">
            <span className="nr-eyebrow">{text("hero.caption", "امکانات نارژین")}</span>
            <h1>{text("hero.title", "امکانات نارژین")}</h1>
            {show("description") && <p>{text("hero.body", "ابزارهای مورد نیاز برای مدیریت نوبت، مشتریان و کارهای روزمرهٔ سالن.")}</p>}
          </div>
        </section>
      ) : <h1 className="sr-only">{text("hero.title", "امکانات نارژین")}</h1>}

      {show("capabilities") && (
        <section className="nr-section" aria-labelledby="features-list-heading">
          <div className="nr-wrap">
            <div className="nr-section-head"><div>
              <span className="nr-eyebrow">{text("capabilities.caption", "برای هر روز سالن")}</span>
              <h2 id="features-list-heading" className="nr-heading">{text("capabilities.heading", "کارهای مهم را یک‌جا مدیریت کنید")}</h2>
            </div></div>
            {features.length ? <div className="nr-three">
              {features.map((feature, index) => (
                <article className="nr-feature-photo" key={`${feature.title}-${index}`}>
                  <PageImage src={link(`capabilities.image${index + 1}`, images[index % images.length])} alt={text(`capabilities.alt${index + 1}`, feature.title)} className="w-full h-auto object-contain" />
                  <h3>{feature.title}</h3><p>{feature.description}</p>
                </article>
              ))}
            </div> : <p role="status">امکانات فعلاً برای نمایش ثبت نشده‌اند.</p>}
          </div>
        </section>
      )}

      {show("showcase") && (
        <section className="nr-section nr-section-cream">
          <div className="nr-wrap nr-split">
            <PageImage src={link("showcase.src", "/images/redesign/editorial-0.jpg")} alt={text("showcase.alt", "مدیریت سالن در یک پنل") } className="nr-split-image" />
            <div><span className="nr-eyebrow">{text("showcase.caption", "شروع آسان")}</span>
              <h2 className="nr-heading">{text("showcase.heading", "همه چیز در یک برنامهٔ روشن")}</h2>
              <p className="nr-lead mt-4">{text("showcase.body", "نوبت‌ها، خدمات، مشتریان و گزارش‌ها را در یک محیط فارسی و منظم ببینید.")}</p>
              {show("showcase.href") && <Link className="nr-link mt-5 inline-block" href={link("showcase.href", "/#product-video")}>{text("showcase.button", "دیدن ویدیوی معرفی")}</Link>}
            </div>
          </div>
        </section>
      )}

      {show("faq") && faqs.length > 0 && <section className="nr-section" aria-labelledby="features-faq-heading"><div className="nr-wrap max-w-4xl">
        <h2 id="features-faq-heading" className="nr-heading mb-8">{text("faq.heading", "پرسش‌های رایج")}</h2>
        {faqs.map((item, index) => <details key={index} className="border-t border-[#dce1d7] py-4"><summary className="cursor-pointer font-bold text-[#092d24]">{item.question}</summary><p className="nr-lead pt-3">{item.answer}</p></details>)}
      </div></section>}

      {show("cta") && <section className="bg-[#092d24] py-14 text-white"><div className="nr-wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div><h2 className="text-2xl font-bold text-white">{text("cta.heading", "برای مدیریت منظم سالن آماده‌اید؟")}</h2><p className="mt-2 text-white/80">{text("cta.body", "نارژین را با اطلاعات سالن خود امتحان کنید.")}</p></div>
        <Link className="nr-button border-white bg-white text-[#092d24]" href={link("cta.href", "/pricing")}>{text("cta.button", "شروع رایگان")}</Link>
      </div></section>}
    </main>
  );
}
