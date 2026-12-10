import { getPage } from "@/lib/content";
import FeaturesClient from "./features-client";

// محتوای صفحه از API v2 (پنل ادمین) می‌آید و هر ۱۰ ثانیه تازه می‌شود.
export const revalidate = 10;

export default async function FeaturesPage() {
  const c = await getPage("features");
  return <FeaturesClient c={c} />;
}
