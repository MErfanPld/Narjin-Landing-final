import { pageCopy } from "@/lib/pages";
import { fetchArticles } from "@/lib/articles";
import BlogList from "./blog-list";

export const dynamic = "force-dynamic";

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ cms_preview?: string }> }) {
  const { cms_preview } = await searchParams;
  const [articles, copy] = await Promise.all([fetchArticles(), pageCopy("blog", cms_preview)]);
  return <>{cms_preview && <meta name="robots" content="noindex,nofollow" />}<BlogList copy={copy} initialArticles={articles} /></>;
}
