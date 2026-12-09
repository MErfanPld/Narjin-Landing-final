import type { Metadata } from "next";
import { fetchArticles } from "@/lib/articles";
import { getPageContent, pageMetadata, t, asNumber } from "@/lib/content";
import BlogList from "./blog-list";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageContent("blog");
  return pageMetadata(page, {
    canonical: "/blog",
    keywords: [
      "آموزش مدیریت سالن زیبایی",
      "مجله نارژین",
      "نوبت‌دهی آنلاین",
      "رشد آرایشگاه",
    ],
  });
}

export default async function BlogPage() {
  const [articles, page] = await Promise.all([fetchArticles(), getPageContent("blog")]);
  const m = page.map;
  const labels = {
    featured: t(m, "labels.featured", "مقاله ویژه"),
    author: t(m, "labels.author", "نارژین"),
    authorInitial: t(m, "labels.author_initial", "ن"),
    readingTimeSuffix: t(m, "labels.reading_time_suffix", "دقیقه مطالعه"),
    latestTitle: t(m, "labels.latest_title", "جدیدترین آموزش‌های مدیریت سالن زیبایی"),
    loadMore: t(m, "labels.load_more", "مشاهده مطالب بیشتر"),
    loadingMore: t(m, "labels.loading_more", "در حال بارگذاری..."),
    untitled: t(m, "labels.untitled", "بدون عنوان"),
    emptyTitle: t(m, "labels.empty_title", "مقاله‌ای با این مشخصات یافت نشد"),
    emptyText: t(m, "labels.empty_text", "به زودی آموزش‌های جدید منتشر خواهد شد."),
    errorTitle: t(m, "labels.error_title", "امکان بارگذاری مقاله‌ها وجود ندارد"),
    errorText: t(m, "labels.error_text", "دریافت فهرست مقالات با مشکل مواجه شد. لطفاً دوباره تلاش کنید."),
    retry: t(m, "labels.retry", "تلاش مجدد"),
    coverAltPrefix: t(m, "labels.cover_alt_prefix", "مقاله نارژین"),
    perPage: asNumber(m["labels.per_page"], 6),
    loadMoreStep: asNumber(m["labels.load_more_step"], 3),
    heroEyebrow: t(m, "hero.eyebrow", "مجله و آموزش‌ها"),
    heroTitle: t(m, "hero.title", "آموزش مدیریت سالن زیبایی"),
    heroSubtitle: t(
      m,
      "hero.subtitle",
      "راهنماهای کاربردی برای مدیریت نوبت‌ها، ارتباط با مشتریان و بهبود تجربه رزرو در سالن زیبایی.",
    ),
  };
  return <BlogList initialArticles={articles} labels={labels} />;
}
