import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/articles";
import { JsonLd, SITE_URL, breadcrumb } from "@/lib/jsonld";

type Props = {
  params: Promise<{ slug: string }>;
  children: ReactNode;
};

export async function generateMetadata({
  params
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "missing") notFound();
  if (result.status === "error") {
    throw new Error(`Unable to load article metadata: ${slug}`);
  }

  const article = result.article;
  const title = article.meta_title || article.title;
  const description = article.meta_description || undefined;

  const image = article.image
    ? /^https:\/\//.test(article.image)
      ? article.image
      : `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/${article.image.replace(/^\/+/, "")}`
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/blog/${slug}`,
      type: "article",
      locale: "fa_IR",
      images: image ? [{ url: image }] : undefined
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined
    }
  };
}

export default async function ArticleLayout({
  children,
  params
}: Props) {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "missing") notFound();
  if (result.status === "error") {
    throw new Error(`Unable to load article layout: ${slug}`);
  }

  const article = result.article;

  const image = article.image
    ? /^https:\/\//.test(article.image)
      ? article.image
      : `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/${article.image.replace(/^\/+/, "")}`
    : undefined;

  return (
    <>
      <JsonLd
        data={[
          breadcrumb([
            { name: "بلاگ", path: "/blog" },
            { name: article.title, path: `/blog/${slug}` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.meta_description || undefined,
            image,
            datePublished: article.created_at,
            dateModified: article.updated_at || article.created_at,
            inLanguage: "fa-IR",
            mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
            author: {
              "@type": "Organization",
              name: "نارژین"
            },
            publisher: {
              "@id": `${SITE_URL}/#organization`
            }
          }
        ]}
      />

      {children}
    </>
  );
}
