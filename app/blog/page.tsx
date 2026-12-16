import { pageCopy } from "@/lib/pages";
import { fetchArticles } from "@/lib/articles";
import BlogList from "./blog-list";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const [articles, copy] = await Promise.all([fetchArticles(), pageCopy("blog")]); // null = خطا؛ کلاینت دوباره تلاش می‌کند
  return <BlogList copy={copy} initialArticles={articles} />;
}
