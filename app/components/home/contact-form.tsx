"use client";

import { useState } from "react";
import { type ContentMap, arr, txt } from "@/lib/content";
import { toFaDigits } from "@/lib/site";

interface FormData {
  full_name: string;
  phone: string;
  subject: string;
  message: string;
}

const fieldClass =
  "w-full rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60 min-h-[48px]";

export default function ContactForm({ c }: { c: ContentMap }) {
  const phone = txt(c, "contact.phone");
  const whatsapp = txt(c, "contact.whatsapp");
  const wa = whatsapp ? `https://wa.me/${whatsapp}` : "";
  const subjectOptions = arr<{ text: string }>(c, "contact.form.subjects")
    .map((s) => s.text)
    .filter((s): s is string => Boolean(s));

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
        throw new Error(data.message || data.error || txt(c, "contact.form.error_text"));
      }
      setIsSuccess(true);
      setFormData({ full_name: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : txt(c, "contact.form.error_text"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const note = txt(c, "contact.form.note");
  const privacyNote = txt(c, "contact.form.privacy_note");

  return (
    <section
      id="contact"
      className="bg-soft-mint text-on-soft-mint py-16 sm:py-24 border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
          <span className="font-label text-label-md text-primary">{txt(c, "contact.eyebrow")}</span>
          <h2 className="font-display text-[26px] leading-[1.55] sm:text-display-md text-on-surface text-balance">
            {txt(c, "contact.title")}
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
            {txt(c, "contact.subtitle")}
          </p>

          <div className="flex flex-col gap-4 pt-2">
            {phone && (
              <a
                href={`tel:${phone}`}
                className="rounded-xl bg-warm-ivory border border-outline-variant p-4 sm:p-5 flex items-center gap-4 hover:border-primary transition-colors"
              >
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    call
                  </span>
                </span>
                <span>
                  <span className="block font-label text-label-sm text-on-surface-variant">
                    {txt(c, "contact.phone_label")}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                    {toFaDigits(phone)}
                  </span>
                </span>
              </a>
            )}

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
                      {txt(c, "contact.whatsapp_label")}
                    </span>
                    <span className="font-headline text-headline-sm text-on-deep-forest">
                      {txt(c, "contact.whatsapp_title")}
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
              {txt(c, "contact.form.success_text")}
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
                {txt(c, "contact.form.name_label")}
              </span>
              <input
                id="full_name"
                type="text"
                required
                autoComplete="name"
                placeholder={txt(c, "contact.form.name_placeholder")}
                value={formData.full_name}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {txt(c, "contact.form.phone_label")}
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                placeholder={txt(c, "contact.form.phone_placeholder")}
                value={formData.phone}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">
                {txt(c, "contact.form.subject_label")}
              </span>
              <select
                id="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                disabled={isLoading}
                className={fieldClass}
              >
                <option value="" disabled>
                  {txt(c, "contact.form.subject_placeholder")}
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
                {txt(c, "contact.form.message_label")}
              </span>
              <textarea
                id="message"
                rows={4}
                required
                placeholder={txt(c, "contact.form.message_placeholder")}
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
                  ? txt(c, "contact.form.sending_text")
                  : txt(c, "contact.form.submit_text")}
              </button>
              {note && (
                <span className="font-label text-label-sm text-on-surface-variant">{note}</span>
              )}
            </div>
            {privacyNote && (
              <p className="sm:col-span-2 font-body text-label-sm text-on-surface-variant">
                {privacyNote}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
