"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Article {
  id: number;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  content: string;
  image: string;
  is_published: boolean;
  created_at: string;
}

function resolveArticleImage(src: string | null | undefined): string | null {
  if (!src || typeof src !== "string") return null;
  const s = src.trim();
  if (!s) return null;
  if (s.startsWith("http://") || s.startsWith("https://")) return s;
  if (s.startsWith("//")) return `https:${s}`;
  if (s.startsWith("/")) return `https://api.narjin.ir${s}`;
  return `https://api.narjin.ir/${s.replace(/^\/+/, "")}`;
}

const relatedArticles = [
  { id: 1, title: "چگونه وفاداری مشتریان سالن و آرایشگاه را ۵۰٪ افزایش دهیم؟", slug: "how-to-increase-customer-loyalty", excerpt: "استراتژی‌های عملی برای ایجاد ارتباط عمیق با مراجعین..." },
  { id: 2, title: "تاثیر هوش مصنوعی بر آینده کلینیک‌های زیبایی", slug: "ai-impact-on-beauty-clinics", excerpt: "بررسی ابزارهای نوین و خودکارسازی فرآیندها..." },
  { id: 3, title: "اصول برندینگ شخصی برای متخصصین زیبایی", slug: "personal-branding-for-beauty-professionals", excerpt: "چگونه در شبکه‌های اجتماعی خود را به عنوان یک مرجع معتبر معرفی کنید..." },
];

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const progressRef = useRef<HTMLDivElement>(null);

  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const fetchArticle = async () => {
      if (!slug) return;
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/articles/${slug}`);
        if (!response.ok) throw new Error(`خطا ${response.status}: ${response.statusText}`);
        const data = await response.json();
        if (data && data.id) setArticle(data);
        else throw new Error("مقاله یافت نشد");
      } catch (err) {
        setError(err instanceof Error ? err.message : "مشکلی در دریافت مقاله پیش آمد");
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? winScroll / height : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${scrolled})`;
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 140) current = section.getAttribute("id") || "";
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [article]);

  const formatDate = (dateString: string) => {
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

  const extractHeadings = (content: string) => {
    if (!content) return [];
    const headings: { text: string; id: string }[] = [];
    let counter = 0;
    content.split("\n").forEach((line) => {
      if (line.startsWith("## ")) {
        headings.push({ text: line.replace("## ", "").trim(), id: `sec-${counter}` });
        counter++;
      }
    });
    return headings;
  };

  const renderContent = (content: string) => {
    if (!content) return "<p class=\"font-body text-body-md text-on-surface-variant\">محتوایی موجود نیست.</p>";
    let html = content;
    let headingCounter = 0;
    html = html.replace(/^## (.*$)/gim, (_m, title) => {
      const id = `sec-${headingCounter}`;
      headingCounter++;
      return `<h2 id="${id}" class="scroll-mt-28 font-headline text-headline-md text-on-surface pt-6">${title}</h2>`;
    });
    html = html.replace(
      /^### (.*$)/gim,
      (_m, title) => `<h3 class="font-headline text-headline-sm text-on-surface pt-3">${title}</h3>`
    );
    html = html.replace(
      /^# (.*$)/gim,
      (_m, title) => `<h1 class="font-display text-headline-lg text-on-surface mt-8">${title}</h1>`
    );
    html = html.replace(
      /^- (.*$)/gim,
      '<li class="mr-1">$1</li>'
    );
    html = html.replace(
      /^> (.*$)/gim,
      (_m, text) =>
        `<blockquote class="rounded-xl bg-surface-container border-r-4 border-primary p-6 font-headline text-headline-sm text-primary">${text}</blockquote>`
    );
    const blocks = html.split("\n\n");
    html = blocks
      .map((block) => {
        const trimmed = block.trim();
        if (!trimmed) return "";
        if (/^<(h1|h2|h3|ul|ol|li|blockquote|figure|img|table|div)/.test(trimmed)) return trimmed;
        if (trimmed.startsWith("<li")) {
          return `<ul class="list-disc pr-6 flex flex-col gap-2 font-body text-body-md text-on-surface-variant leading-relaxed">${trimmed}</ul>`;
        }
        return `<p class="font-body text-body-md text-on-surface-variant leading-8">${trimmed}</p>`;
      })
      .join("");
    return html;
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-warm-ivory">
        <section className="relative overflow-hidden bg-deep-forest pt-28 sm:pt-32 pb-14 sm:pb-20">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-5 animate-pulse">
            <div className="h-4 w-32 rounded bg-mint/20" />
            <div className="h-10 w-full rounded bg-mint/20" />
            <div className="h-10 w-2/3 rounded bg-mint/20" />
            <div className="h-10 w-52 rounded-full bg-mint/20 mt-3" />
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="aspect-video rounded-2xl bg-surface-container animate-pulse" />
        </section>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="min-h-screen bg-warm-ivory">
        <section className="relative overflow-hidden bg-deep-forest pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="relative z-10 max-w-[36rem] mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-display-md text-mint" aria-hidden="true">
              error_outline
            </span>
            <h1 className="font-display text-headline-lg text-on-deep-forest">مقاله پیدا نشد</h1>
            <p className="font-body text-body-md text-mint/80">{error || "مقاله یافت نشد"}</p>
            <Link
              href="/blog"
              className="mt-2 inline-flex rounded-full bg-mint text-on-mint px-6 py-3 font-label text-label-lg hover:bg-soft-mint transition-colors"
            >
              بازگشت به لیست مقالات
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const heroSrc = resolveArticleImage(article.image) || "/images/slider-2.jpg";
  const headings = extractHeadings(article.content || "");

  return (
    <main className="min-h-screen bg-warm-ivory text-on-warm-ivory font-body antialiased">
      {/* READING PROGRESS */}
      <div className="fixed top-20 left-0 right-0 h-1 bg-dark-green/40 z-40">
        <div
          ref={progressRef}
          className="h-full w-full bg-accent origin-right transition-transform duration-150"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-deep-forest text-on-deep-forest pt-28 sm:pt-32 pb-14 sm:pb-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest via-deep-forest/85 to-deep-forest/75 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-5 sm:gap-6">
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-mint/90 font-label text-label-sm">
            <Link href="/blog" className="hover:text-mint">
              آموزش‌ها
            </Link>
            <span aria-hidden="true">/</span>
            <span>مدیریت سالن و آرایشگاه</span>
          </nav>
          <h1 className="mt-1 font-display text-[28px] leading-[40px] sm:text-display-md text-on-deep-forest text-balance">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-main.png"
                alt="نارژین"
                className="w-12 h-12 rounded-full object-cover border border-mint/40"
              />
              <div>
                <span className="block font-headline text-label-lg text-mint">نارژین</span>
                <span className="font-body text-body-sm text-accent tabular-nums">
                  {formatDate(article.created_at)} • {Math.max(3, Math.ceil((article.content?.split(" ").length || 0) / 200))} دقیقه مطالعه
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="نشانه‌گذاری مقاله"
                className="w-10 h-10 rounded-full bg-dark-green border border-accent/40 text-mint flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  bookmark
                </span>
              </button>
              <button
                type="button"
                aria-label="اشتراک‌گذاری مقاله"
                className="w-10 h-10 rounded-full bg-dark-green border border-accent/40 text-mint flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  share
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BODY + TOC */}
      <section className="bg-warm-ivory text-on-warm-ivory py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto mb-10 sm:mb-14 rounded-2xl overflow-hidden border border-outline-variant shadow-xl aspect-video bg-surface-container">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroSrc}
              alt={article.title || "تصویر مقاله"}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {headings.length > 0 && (
              <aside className="lg:col-span-4 order-2 lg:order-1 lg:sticky lg:top-28">
                <div className="rounded-2xl bg-surface-container border border-outline-variant p-6 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-sm text-on-surface">فهرست مطالب مقاله</h2>
                  <nav aria-label="فهرست مطالب" className="flex flex-col gap-2.5">
                    {headings.map((h, i) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={
                          activeSection === h.id
                            ? "font-label text-label-md text-primary border-r-2 border-primary pr-3 py-0.5"
                            : "font-body text-body-sm text-on-surface-variant hover:text-primary pr-3 py-0.5 transition-colors"
                        }
                      >
                        {i + 1}. {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            )}

            <article
              className={
                headings.length > 0
                  ? "lg:col-span-8 order-1 lg:order-2 max-w-prose flex flex-col gap-5"
                  : "lg:col-span-12 max-w-3xl mx-auto flex flex-col gap-5"
              }
            >
              <div
                className="flex flex-col gap-5"
                dangerouslySetInnerHTML={{
                  __html: renderContent(article.content || article.meta_description || ""),
                }}
              />

              {/* Inline CTA */}
              <div className="rounded-2xl bg-deep-forest text-on-deep-forest p-6 sm:p-8 my-2 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-2 text-center sm:text-right">
                  <h3 className="font-headline text-headline-sm text-mint">
                    نارژین را ۱۴ روز رایگان امتحان کنید
                  </h3>
                  <p className="font-body text-body-sm text-soft-mint/90">
                    مدیریت کامل نوبت‌ها، پرسنل و گزارش‌های مالی سالن و آرایشگاه در یک پنل.
                  </p>
                </div>
                <Link
                  href="/pricing"
                  className="rounded-full bg-mint text-on-mint px-6 py-3 font-label text-label-lg shrink-0 hover:bg-soft-mint transition-colors"
                >
                  شروع رایگان
                </Link>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-outline-variant">
                <span className="font-label text-label-md text-on-surface-variant">برچسب‌ها:</span>
                <span className="rounded-full bg-surface-container px-4 py-1 font-label text-label-sm text-primary">
                  مدیریت سالن زیبایی و آرایشگاه
                </span>
                <span className="rounded-full bg-surface-container px-4 py-1 font-label text-label-sm text-primary">
                  نوبت‌دهی آنلاین
                </span>
                <span className="rounded-full bg-surface-container px-4 py-1 font-label text-label-sm text-primary">
                  نارژین
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      <section className="bg-soft-mint text-on-soft-mint py-14 sm:py-20 border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-headline text-headline-lg text-on-surface mb-8 sm:mb-10">مقالات مرتبط</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArticles.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-xl bg-warm-ivory border border-outline-variant p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform"
              >
                <span className="font-label text-label-sm text-primary">مقاله نارژین</span>
                <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-primary font-label text-label-md pt-1">
                  ادامه مطلب
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
