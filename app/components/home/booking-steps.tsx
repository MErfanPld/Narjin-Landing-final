import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";

export default function BookingSteps({ copy }: { copy: Copy }) {
  const { text, link } = editor(copy);
  const steps = [1, 2, 3]
    .map((n) => ({
      n,
      order: Number(copy[`steps.order${n}`] ?? n),
      title: text(`steps.title${n}`, ["", "سالن خود را بسازید", "کارکنان و زمان‌های کاری را تنظیم کنید", "لینک رزرو و کد سالن را به مشتری بدهید"][n]),
      body: text(`steps.body${n}`, ["", "اطلاعات سالن و خدماتتان را وارد کنید.", "مدت خدمات، ساعات و نوبت‌های قابل رزرو را مشخص کنید.", "مشتری درخواست خود را ثبت می‌کند و شما آن را مدیریت می‌کنید."][n]),
    }))
    .filter((step) => copy[`show.steps.${step.n}`] !== false)
    .sort((a, b) => a.order - b.order || a.n - b.n);
  return (
    <section id="how" className="nr-section nr-section-cream" aria-labelledby="steps-heading">
      <div className="nr-wrap nr-split">
        <PageImage
          src={link("steps.src", "/images/redesign/editorial-1.jpg")}
          alt={text("steps.alt", "آرایشگر در حال ارائهٔ خدمات به مشتری")}
          className="nr-split-image"
        />
        <div>
          <span className="nr-eyebrow">{text("steps.caption", "شروع کار")}</span>
          <h2 id="steps-heading" className="nr-heading">{text("steps.heading", "از ساخت سالن تا اولین رزرو، در سه قدم")}</h2>
          <ol className="nr-step-list">
            {steps.map((step) => (
              <li key={step.n}>
                <span className="nr-step-number">{step.n.toLocaleString("fa-IR")}</span>
                <div><strong>{step.title}</strong><p>{step.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
