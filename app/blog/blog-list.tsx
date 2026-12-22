"use client";
import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import type { ArticleListItem } from "@/lib/articles";

type Article = ArticleListItem;
type ViewState = "ready" | "loading" | "error" | "empty";

const FALLBACK_COVERS = ["/images/slider-2.jpg", "/images/slider-3.jpg", "/images/slider-1.avif"];

function resolveArticleImage(src: string | null | undefined): string | null {
  if (!src || typeof src !== "string") return null;
  const s = src.trim();
  if (!s) return null;
  if (s.startsWith("http://") || s.startsWith("https://")) return s;
  if (s.startsWith("//")) return `https:${s}`;
  const api = process.env.NEXT_PUBLIC_NARJIN_API_URL ?? "https://api.narjin.ir";
  if (s.startsWith("/")) return `${api}${s}`;
  return `${api}/${s.replace(/^\/+/, "")}`;
}

function coverFor(post: Article, index: number, useFallback = false): string | null {
  const remote = resolveArticleImage(post.image);
  if (remote) return remote;
  return useFallback ? FALLBACK_COVERS[index % FALLBACK_COVERS.length] : null;
}

function readingTime(content?: string): number {
  return Math.max(3, Math.ceil((content?.split(" ").length || 0) / 200));
}

function excerpt(content: string, maxLength = 130): string {
  if (!content) return "";
  const plain = content.replace(/<[^>]*>/g, "").trim();
  return plain.length <= maxLength ? plain : `${plain.slice(0, maxLength)}…`;
}

export default function BlogList({ copy, initialArticles }: { copy: Copy; initialArticles: Article[] | null }) {
  const { text, link, show } = useMemo(() => editor(copy), [copy]);
  const [articles, setArticles] = useState<Article[]>(initialArticles ?? []);
  const [isLoading, setIsLoading] = useState(initialArticles === null);
  const [error, setError] = useState<string | null>(null);
  const [previewState, setPreviewState] = useState<ViewState | null>(null);
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setPreviewState(null);
    try {
      const response = await fetch("/api/articles/", { cache: "no-store" });
      if (!response.ok) throw new Error("bad status");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("bad shape");
      setArticles(data.filter((item: Article) => item.is_published !== false));
    } catch {
      setError(text("plans.label", "دریافت فهرست مقالات با مشکل مواجه شد. لطفاً دوباره تلاش کنید."));
    } finally {
      setIsLoading(false);
    }
  }, [text]);

  useEffect(() => {
    if (initialArticles === null) void load();
  }, [initialArticles, load]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    try {
      return new Date(dateString).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const apiState: ViewState = isLoading ? "loading" : error ? "error" : articles.length === 0 ? "empty" : "ready";
  const categories = [
    { key: "all", label: text("latest.filter_all", "همه مقاله‌ها"), words: [] },
    { key: "management", label: text("latest.filter_management", "مدیریت سالن"), words: ["مدیریت", "نوبت", "تقویم"] },
    { key: "customers", label: text("latest.filter_customers", "مشتریان"), words: ["مشتری", "یادآوری", "ارتباط"] },
    { key: "finance", label: text("latest.filter_finance", "گزارش مالی"), words: ["مالی", "درآمد", "پورسانت"] },
  ];
  const normalizedQuery = query.trim().toLocaleLowerCase("fa-IR");
  const filtered = articles.filter((post) => {
    const searchable = `${post.title} ${post.meta_description || ""} ${post.content.replace(/<[^>]*>/g, "")}`.toLocaleLowerCase("fa-IR");
    const selected = categories.find((item) => item.key === category);
    return (!normalizedQuery || searchable.includes(normalizedQuery)) && (!selected || selected.key === "all" || selected.words.some((word) => searchable.includes(word)));
  });
  const view = previewState ?? (apiState === "ready" && filtered.length === 0 ? "empty" : apiState);

  const featured = show("featured") && !query && category === "all" ? filtered[0] : undefined;
  const rest = filtered.slice(featured ? 1 : 0);
  const displayedPosts = rest.slice(0, visiblePosts);
  const hasMorePosts = visiblePosts < rest.length;

  const loadMorePosts = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisiblePosts((prev) => Math.min(prev + 3, rest.length));
      setIsLoadingMore(false);
    }, 600);
  };

  return (
    <main className="nr-blog min-h-screen bg-surface text-on-surface font-body antialiased">
      {/* HERO */}
      {!show("hero") && (
        <div className="pt-20">
          <h1 className="sr-only">{text("hero.title", "آموزش‌ها")}</h1>
        </div>
      )}
      {show("hero") && (
        <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-14 sm:pb-20">
          {show("hero.src") && (
            <PageImage
              eager
              src={link("hero.src", "/images/slider-1.avif")}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-deep-forest via-deep-forest/80 to-deep-forest/70 pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-4">
            {show("badge") && (
              <span className="font-label text-label-md text-mint">
                {text("hero.caption", "مجله تخصصی مدیران سالن‌ها و آرایشگاه‌های زیبایی")}
              </span>
            )}
            <h1 className="mt-1 font-display text-[32px] leading-[44px] sm:text-display-lg text-on-deep-forest">
              {text("hero.title", "آموزش‌ها")}
            </h1>
            {show("description") && (
              <p className="font-body text-body-lg text-mint/90 max-w-2xl leading-8">
                {text(
                  "hero.body",
                  "راهکارهای عملی برای افزایش فروش، مدیریت حرفه‌ای پرسنل، کاهش کنسلی نوبت‌ها و ساخت یک برند ماندگار در صنعت زیبایی.",
                )}
              </p>
            )}
          </div>
        </section>
      )}

      {/* FEATURED ARTICLE */}
      {featured && (
        <section className="bg-warm-ivory text-on-warm-ivory py-12 sm:py-16 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl bg-surface-container border border-outline-variant overflow-hidden p-4 sm:p-6 lg:p-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-xl aspect-video bg-deep-forest">
                {coverFor(featured, 2, true) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverFor(featured, 2, true) as string}
                    alt={featured.title || "مقاله ویژه نارژین"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary text-on-primary px-3 py-1 font-label text-label-sm">
                    {text("featured.caption", "مقاله ویژه")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {formatDate(featured.created_at)}
                  </span>
                </div>
                <h2 className="font-display text-headline-md sm:text-headline-lg text-on-surface group-hover:text-primary transition-colors">
                  {featured.title || "بدون عنوان"}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-7">
                  {excerpt(featured.meta_description || featured.content || "", 140)}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-label-md shrink-0">
                    {text("featured.caption2", "ن")}
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    {text("featured.caption3", "نارژین •")} {readingTime(featured.content)}{" "}
                    {text("featured.caption4", "دقیقه مطالعه")}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* LATEST ARTICLES + STATES */}
      {show("latest") && (
        <section className="bg-soft-mint text-on-soft-mint py-14 sm:py-20 border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex items-center gap-2 rounded-md border border-[#dce1d7] bg-white px-4 py-2.5 sm:w-80">
                <span className="material-symbols-outlined text-[#004532]" aria-hidden="true">search</span>
                <span className="sr-only">جستجو در مقاله‌ها</span>
                <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setVisiblePosts(6); }} placeholder={text("latest.search_placeholder", "جستجو در مقاله‌ها")} className="min-w-0 w-full bg-transparent outline-none" />
              </label>
              <div className="flex flex-wrap gap-2" role="group" aria-label="دسته‌بندی مقاله‌ها">
                {categories.map((item) => <button key={item.key} type="button" onClick={() => { setCategory(item.key); setVisiblePosts(6); }} aria-pressed={category === item.key} className={category === item.key ? "rounded-md bg-[#004532] px-3 py-2 text-sm text-white" : "rounded-md border border-[#dce1d7] px-3 py-2 text-sm text-[#004532]"}>{item.label}</button>)}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
              <h2 className="font-headline text-headline-lg text-on-surface">
                {text("latest.heading", "تازه‌ترین مقاله‌ها")}
              </h2>
            </div>

            {view === "loading" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-warm-ivory border border-outline-variant overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-surface-container" />
                    <div className="p-6 flex flex-col gap-3">
                      <div className="h-3 w-24 bg-surface-container rounded" />
                      <div className="h-5 w-5/6 bg-surface-container rounded" />
                      <div className="h-3 w-full bg-surface-container rounded" />
                      <div className="h-3 w-2/3 bg-surface-container rounded" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {view === "error" && (
              <div className="max-w-[36rem] mx-auto rounded-2xl bg-warm-ivory border border-outline-variant p-8 sm:p-10 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-error" aria-hidden="true">
                  cloud_off
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {text("latest.subheading", "امکان بارگذاری مقاله‌ها وجود ندارد")}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {error || "لطفاً چند لحظه دیگر مجدداً تلاش کنید."}
                </p>
                <button
                  type="button"
                  onClick={() => void load()}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-dark-green transition-colors cursor-pointer"
                >
                  {text("latest.button", "تلاش مجدد")}
                </button>
              </div>
            )}

            {view === "empty" && (
              <div className="max-w-[36rem] mx-auto rounded-2xl bg-warm-ivory border border-outline-variant p-8 sm:p-10 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-primary" aria-hidden="true">
                  article
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {text("latest.subheading2", "مقاله‌ای با این مشخصات یافت نشد")}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {text("latest.body", "به زودی آموزش‌های جدید منتشر خواهد شد.")}
                </p>
              </div>
            )}

            {view === "ready" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {displayedPosts.map((post, index) => {
                    const img = coverFor(post, index);
                    return (
                      <Link
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        className="group rounded-2xl bg-warm-ivory border border-outline-variant overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                      >
                        <div className="min-w-0">
                          <div className="aspect-[4/3] overflow-hidden bg-surface-container flex items-center justify-center">
                            {img ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={img}
                                alt={post.title || "مقاله نارژین"}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <span
                                className="material-symbols-outlined text-display-md text-primary/40"
                                aria-hidden="true"
                              >
                                menu_book
                              </span>
                            )}
                          </div>
                          <div className="p-5 sm:p-6 flex flex-col gap-3">
                            <span className="font-label text-label-sm text-primary tabular-nums">
                              {formatDate(post.created_at)}
                            </span>
                            <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                              {post.title || "بدون عنوان"}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant leading-6">
                              {excerpt(post.meta_description || post.content || "", 110)}
                            </p>
                          </div>
                        </div>
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-label-sm shrink-0">
                              {text("latest.caption", "ن")}
                            </span>
                            <span className="font-label text-label-sm text-on-surface-variant truncate">
                              {text("latest.caption2", "نارژین")}
                            </span>
                          </div>
                          <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                            {readingTime(post.content)} {text("latest.caption3", "دقیقه")}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {hasMorePosts && (
                  <div className="mt-10 sm:mt-12 text-center">
                    <button
                      type="button"
                      onClick={loadMorePosts}
                      disabled={isLoadingMore}
                      className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-warm-ivory px-7 py-3 font-label text-label-lg text-primary transition-colors hover:bg-surface-container disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>
                        {isLoadingMore
                          ? text("latest.label", "در حال بارگذاری...")
                          : text("latest.label2", "مشاهده مطالب بیشتر")}
                      </span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
