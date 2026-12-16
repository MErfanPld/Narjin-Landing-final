import { editor, type Copy } from "@/lib/editor";
import type { SiteSettings } from "@/lib/site";

export default function TrialBanner({ copy, settings }: { copy: Copy; settings: SiteSettings }) {
  const { text } = editor(copy);
  return (
    <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest py-14 sm:py-18 lg:py-20">
      <div className="absolute inset-0 bg-grain opacity-70 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-primary/50 blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4 sm:gap-5">
        <h2 className="font-display text-[22px] leading-[1.7] sm:text-[26px] sm:leading-[1.65] lg:text-[30px] lg:leading-[1.6] text-on-deep-forest text-balance max-w-[24ch] sm:max-w-none">
          {text("trial.heading", "۱۴ روز اول کاملاً رایگان است؛ با تمامی ویژگی‌ها")}
        </h2>
        <a
          href={settings.hero_cta_url || "/pricing"}
          className="mt-1 inline-flex items-center justify-center rounded-full bg-mint text-on-mint px-7 sm:px-8 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg transition-transform hover:-translate-y-0.5 hover:bg-soft-mint"
        >
          {text("trial.button", "شروع تست رایگان")}
        </a>
      </div>
    </section>
  );
}
