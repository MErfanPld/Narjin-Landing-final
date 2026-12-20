const steps = [
  { number: "۰۱", title: "لینک و کد سالن", body: "مشتری از لینک رزرو یا کد سالن وارد صفحهٔ شما می‌شود." },
  { number: "۰۲", title: "انتخاب خدمت و ساعت", body: "خدمت، آرایشگر و زمان آزاد را در تقویم انتخاب می‌کند." },
  { number: "۰۳", title: "ارسال درخواست", body: "درخواست رزرو ثبت می‌شود و وضعیت آن در پنل سالن و مشتری دیده می‌شود." },
];

export default function BookingSteps() {
  return (
    <section className="site-section bg-[#fffdf8]" aria-labelledby="booking-heading">
      <div className="site-container">
        <div className="site-section-heading max-w-2xl">
          <span className="site-eyebrow">مسیر رزرو</span>
          <h2 id="booking-heading" className="site-heading mt-3">رزرو از سمت مشتری، ساده و روشن</h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li className="site-panel site-card-space" key={step.number}>
              <span className="text-sm font-bold text-[#006348]">{step.number}</span>
              <h3 className="mt-5 text-xl font-bold text-[#004532]">{step.title}</h3>
              <p className="mt-3 leading-8 text-[#41554a]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
