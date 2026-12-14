"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/articles";

interface Props {
  article: Article;
}

function resolveArticleImage(src: string | null | undefined): string | null {
  if (!src || typeof src !== "string") return null;
  const value = src.trim();

  if (!value) return null;
  if (value.startsWith("https://")) return value;
  if (value.startsWith("//")) return `https:${value}`;
  if (value.startsWith("/")) return `https://api.narjin.ir${value}`;

  return `https://api.narjin.ir/${value.replace(/^\/+/, "")}`;
}

const relatedArticles = [
  {
    id: 1,
    title: "چگونه وفاداری مشتریان سالن و آرایشگاه را ۵۰٪ افزایش دهیم؟",
    slug: "how-to-increase-customer-loyalty",
    excerpt: "استراتژی‌های عملی برای ایجاد ارتباط عمیق با مراجعین..."
  },
  {
    id: 2,
    title: "تاثیر هوش مصنوعی بر آینده کلینیک‌های زیبایی",
    slug: "ai-impact-on-beauty-clinics",
    excerpt: "بررسی ابزارهای نوین و خودکارسازی فرآیندها..."
  },
  {
    id: 3,
    title: "اصول برندینگ شخصی برای متخصصین زیبایی",
    slug: "personal-branding-for-beauty-professionals",
    excerpt: "چگونه در شبکه‌های اجتماعی خود را به عنوان یک مرجع معتبر معرفی کنید..."
  }
];

export default function ArticleClient({ article }: Props) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("");

  const heroSrc =
    resolveArticleImage(article.image) || "/images/slider-2.jpg";

  const headings = article.headings || [];

  const readingText = article.content.replace(/<[^>]*>/g, " ");
  const readingTime = Math.max(
    3,
    Math.ceil(readingText.split(/\s+/).filter(Boolean).length / 200)
  );

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch {
      return dateString;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrolled = height > 0 ? winScroll / height : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${scrolled})`;
      }

      const sections = document.querySelectorAll(
        "article h2[id], article h3[id]"
      );

      let current = "";

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).getBoundingClientRect().top;

        if (sectionTop <= 150) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [article]);

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // کاربر ممکن است پنجره اشتراک‌گذاری را لغو کند.
    }
  };

  return (
    <main className="min-h-screen bg-warm-ivory text-on-warm-ivory font-body antialiased">

      <div className="fixed top-20 left-0 right-0 h-1 bg-dark-green/40 z-40">
        <div
          ref={progressRef}
          className="h-full w-full bg-accent origin-right transition-transform duration-150"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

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

          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 text-mint/90 font-label text-label-sm"
          >
            <Link href="/blog" className="hover:text-mint">آموزش‌ها</Link>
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
                <span className="block font-headline text-label-lg text-mint">
                  نارژین
                </span>

                <span className="font-body text-body-sm text-accent tabular-nums">
                  {formatDate(article.created_at)} • {readingTime} دقیقه مطالعه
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
                onClick={handleShare}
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

                  <h2 className="font-headline text-headline-sm text-on-surface">
                    فهرست مطالب مقاله
                  </h2>

                  <nav aria-label="فهرست مطالب" className="flex flex-col gap-2.5">

                    {headings.map((heading, index) => (
                      <a
                        key={heading.id}
                        href={`#${heading.id}`}
                        className={
                          activeSection === heading.id
                            ? "font-label text-label-md text-primary border-r-2 border-primary pr-3 py-0.5"
                            : `font-body text-body-sm text-on-surface-variant hover:text-primary pr-3 py-0.5 transition-colors ${
                                heading.level === 3 ? "mr-4" : ""
                              }`
                        }
                      >
                        {index + 1}. {heading.text}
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
                className="narjin-article-content"
                dangerouslySetInnerHTML={{ __html: article.content || "" }}
              />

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

              <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-outline-variant">

                <span className="font-label text-label-md text-on-surface-variant">
                  برچسب‌ها:
                </span>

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

      <section className="bg-soft-mint text-on-soft-mint py-14 sm:py-20 border-t border-outline-variant">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <h2 className="font-headline text-headline-lg text-on-surface mb-8 sm:mb-10">
            مقالات مرتبط
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {relatedArticles.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-xl bg-warm-ivory border border-outline-variant p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform"
              >

                <span className="font-label text-label-sm text-primary">
                  مقاله نارژین
                </span>

                <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">
                  {post.excerpt}
                </p>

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
