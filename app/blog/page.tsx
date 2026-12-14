import { fetchArticles } from "@/lib/articles";
import BlogList from "./blog-list";
<<<<<<< HEAD

// فهرست مقالات سمت سرور خوانده می‌شود تا در HTML اولیه باشد؛ هر ۶۰ ثانیه تازه می‌شود.
export const revalidate = 60;

export default async function BlogPage() {
  const articles = await fetchArticles(); // null = خطا؛ کلاینت دوباره تلاش می‌کند
  return <BlogList initialArticles={articles} />;
=======
import { getPage, seoFor } from "@/lib/content";
import { metadataFrom } from "@/lib/seo-meta";

// فهرست مقالات سمت سرور خوانده می‌شود تا در HTML اولیه باشد؛ هر ۱۰ ثانیه تازه می‌شود.
export const revalidate = 10;

export async function generateMetadata() {
  const seo = await getPage("seo");
  return metadataFrom(seoFor(seo, "blog"));
}

export default async function BlogPage() {
  const [c, articles] = await Promise.all([getPage("blog"), fetchArticles()]); // null = خطا
  return <BlogList initialArticles={articles} c={c} />;
>>>>>>> origin/main
}
