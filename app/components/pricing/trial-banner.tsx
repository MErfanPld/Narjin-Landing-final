import { FaGift, FaCheckCircle } from "react-icons/fa";

/** هشدار بالای تعرفه‌ها: دورهٔ آزمایشی رایگان با همهٔ ویژگی‌ها (متن از پنل مدیریت). */
export default function TrialBanner({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div
      role="note"
      className="mx-auto mb-8 flex max-w-3xl items-center gap-3 rounded-xl border border-outline bg-mint px-4 py-3.5 sm:gap-4 sm:px-5"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
        <FaGift aria-hidden />
      </span>
      <p className="min-w-0 flex-1 font-title text-title-md text-on-mint leading-relaxed">
        {text}
      </p>
      <FaCheckCircle className="hidden shrink-0 text-2xl text-primary/60 sm:block" aria-hidden />
    </div>
  );
}
