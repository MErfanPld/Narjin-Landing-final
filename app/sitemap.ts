import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const baseUrl = "https://narjin.ir";
const SITE_INTERNAL = process.env.NARJIN_API_URL || "https://api.narjin.ir";

type ArticleItem = {
  slug?: string;
  is_published?: boolean;
  created_at?: string;
  updated_at?: string;
};

async function getArticles(): Promise<ArticleItem[]> {
  try {
    const res = await fetch(`${SITE_INTERNAL}/landing/article/`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const j: ArticleItem[] | { results?: ArticleItem[]; data?: ArticleItem[] } = await res.json();
    if (Array.isArray(j)) return j;
    return j.results ?? j.data ?? [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/features", "/pricing", "/blog", "/about", "/terms", "/privacy"];

  const excluded: string[] = await fetch(SITE_INTERNAL + "/landing/content/?noindex=1", {
    cache: "no-store",
    signal: AbortSignal.timeout(2500),
  })
    .then(async (r) => (r.ok ? ((await r.json()).excluded ?? []) : []))
    .catch(() => []);
  const pages: MetadataRoute.Sitemap = routes
    .filter((route) => !excluded.includes(route.slice(1) || "home"))
    .map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.7,
    }));

  const articles: MetadataRoute.Sitemap = (await getArticles())
    .filter((a) => a.slug && a.is_published !== false)
    .map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: a.updated_at || a.created_at,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...pages, ...articles];
}
