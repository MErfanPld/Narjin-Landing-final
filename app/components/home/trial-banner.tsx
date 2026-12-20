import { editor, type Copy } from "@/lib/editor";
import type { SiteSettings } from "@/lib/site";

export default function TrialBanner({ copy, settings }: { copy: Copy; settings: SiteSettings }) {
  const { text } = editor(copy);
  return (
    <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest py-14 sm:py-18 lg:py-20">
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4 sm:gap-5">
        <h2 className="font-display text-[22px] leading-[1.7] sm:text-[26px] sm:leading-[1.65] lg:text-[30px] lg:leading-[1.6] text-on-deep-forest text-balance max-w-[24ch] sm:max-w-none">
          {text("trial.heading", "۱۴ روز اول کاملاً رایگان است؛ با تمامی ویژگی‌ها")}
        </h2>
        {settings.hero_cta_url && <a
          href={settings.hero_cta_url}
          className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#fffdf8] text-[#004532] px-7 sm:px-8 py-3 sm:py-3.5 font-label text-label-md sm:text-label-lg hover:bg-white"
        >
          {text("trial.button", "شروع آزمایش رایگان")}
        </a>}
      </div>
    </section>
  );
}
