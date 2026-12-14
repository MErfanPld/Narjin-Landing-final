import { notFound } from "next/navigation";
import { getArticle } from "@/lib/articles";
import ArticleClient from "./article-client";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "missing") {
    notFound();
  }

  if (result.status === "error") {
    throw new Error(`Unable to load article: ${slug}`);
  }

  return <ArticleClient article={result.article} />;
}
