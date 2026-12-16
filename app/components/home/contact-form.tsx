"use client";
import { editor, type Copy } from "@/lib/editor";

import { useState } from "react";
import { toFaDigits, type SiteContent } from "@/lib/site";

interface FormData {
  full_name: string;
  phone: string;
  subject: string;
  message: string;
}

const fieldClass =
  "w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60 min-h-[48px]";

export default function ContactForm({ copy, site }: { copy: Copy; site: SiteContent }) {
  const { text } = editor(copy);
  const subjectOptions = [
    text("contact.label", "درخواست دموی رایگان"),
    text("contact.label2", "مشاوره انتخاب پلن"),
    text("contact.label3", "خرید اشتراک"),
    text("contact.label4", "پشتیبانی فنی"),
    text("contact.label5", "سایر"),
  ];
  const st = site.settings;
  const wa = st.whatsapp ? `https://wa.me/${st.whatsapp}` : "";

  const [formData, setFormData] = useState<FormData>({
    full_name: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.error || "خطا در ارسال پیام");
      }
      setIsSuccess(true);
      setFormData({ full_name: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : text("contact.label6", "خطا در ارتباط با سرور. لطفاً اتصال اینترنت را بررسی کنید."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <section id="contact" className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
          <span className="font-label text-label-md text-primary">
            {text("contact.caption", "همراهی و مشاوره تخصصی")}
          </span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {st.contact_title || "آماده پاسخ‌گویی به شما هستیم"}
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
            {st.contact_subtitle ||
              "برای دریافت مشاوره راه‌اندازی، دموی اختصاصی یا پرسش درباره تعرفه‌ها، با تیم پشتیبانی ۲۴ ساعته نارژین در ارتباط باشید."}
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <a
              href={`tel:${st.phone}`}
              className="rounded-xl bg-warm-ivory border border-outline-variant p-4 sm:p-5 flex items-center gap-4 hover:border-primary transition-colors"
            >
              <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  call
                </span>
              </span>
              <span>
                <span className="block font-label text-label-sm text-on-surface-variant">
                  {text("contact.caption2", "تلفن پشتیبانی ۲۴ ساعته")}
                </span>
                <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                  {toFaDigits(st.phone)}
                </span>
              </span>
            </a>

            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-deep-forest text-on-deep-forest p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-dark-green transition-colors"
              >
                <span className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-full bg-mint text-on-mint flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      chat
                    </span>
                  </span>
                  <span>
                    <span className="block font-label text-label-sm text-accent">
                      {text("contact.caption3", "گفت‌وگوی سریع")}
                    </span>
                    <span className="font-headline text-headline-sm text-on-deep-forest">
                      {text("contact.caption4", "ارتباط مستقیم در واتساپ")}
                    </span>
                  </span>
                </span>
                <span className="material-symbols-outlined text-mint" aria-hidden="true">
                  arrow_back
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[24px] bg-warm-ivory border border-outline-variant p-5 sm:p-8 lg:p-10 min-w-0">
          {isSuccess && (
            <div className="mb-4 rounded-md border border-success/30 bg-mint p-3 text-center font-label text-label-md text-on-mint">
              {text("contact.caption5", "پیام شما با موفقیت ثبت شد! به‌زودی با شما تماس می‌گیریم.")}
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-md border border-error/30 bg-error-container p-3 text-center font-label text-label-md text-on-error-container">
              {error}
            </div>
          )}

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {text("contact.caption6", "نام و نام خانوادگی *")}
              </span>
              <input
                id="full_name"
                type="text"
                required
                autoComplete="name"
                placeholder={text("contact.placeholder", "مثلاً: سارا محمدی")}
                value={formData.full_name}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {text("contact.caption7", "شماره تماس *")}
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                value={formData.phone}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">{text("contact.caption8", "موضوع *")}</span>
              <select
                id="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              >
                <option value="" disabled>
                  {text("contact.caption9", "انتخاب موضوع")}
                </option>
                {subjectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {text("contact.caption10", "پیام شما *")}
              </span>
              <textarea
                id="message"
                rows={4}
                required
                placeholder={text("contact.placeholder2", "توضیح کوتاهی درباره سالن زیبایی و آرایشگاه خود بنویسید...")}
                value={formData.message}
                onChange={handleChange}
                disabled={isLoading}
                className={`${fieldClass} min-h-[120px] resize-y`}
              />
            </label>

            <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-full bg-primary text-on-primary px-7 sm:px-8 py-3.5 font-label text-label-lg hover:bg-dark-green transition-colors disabled:opacity-60"
              >
                {isLoading
                  ? text("contact.label7", "در حال ارسال...")
                  : text("contact.label8", "ارسال پیام و درخواست مشاوره")}
              </button>
              <span className="font-label text-label-sm text-on-surface-variant">
                {text("contact.caption11", "پاسخ‌گویی در تمام روزهای هفته")}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
