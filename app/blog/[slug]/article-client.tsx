"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DocumentToc from "@/app/components/DocumentToc";
import type { Article, ArticleListItem } from "@/lib/articles";

interface Props {
  article: Article;
  relatedArticles: ArticleListItem[];
}

function resolveArticleImage(src: string | null | undefined): string | null {
  if (!src || typeof src !== "string") return null;
  const value = src.trim();
  if (!value) return null;
  if (value.startsWith("https://")) return value;
  if (value.startsWith("//")) return `https:${value}`;
  if (value.startsWith("http://")) return value;
  const api = (process.env.NEXT_PUBLIC_NARJIN_API_URL ?? "https://api.narjin.ir").replace(/\/+$/, "");
  return `${api}/${value.replace(/^\/+/, "")}`;
}

function ArticleCover({ src, alt, priority = false }: { src?: string | null; alt: string; priority?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const image = resolveArticleImage(src) || "/images/slider-2.jpg";
  const fallback = (element: HTMLImageElement) => {
    if (!element.src.endsWith("/images/slider-1.avif")) element.src = "/images/slider-1.avif";
  };
  useEffect(() => {
    if (ref.current?.complete && !ref.current.naturalWidth) fallback(ref.current);
  }, [image]);
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img ref={ref} src={image} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} onError={(event) => fallback(event.currentTarget)} />
  );
}

export default function ArticleClient({ article, relatedArticles }: Props) {
  const progressRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState("");
  const [shareStatus, setShareStatus] = useState("");

  const headings = article.headings || [];
  const readingText = article.content.replace(/<[^>]*>/g, " ");
  const readingTime = Math.max(3, Math.ceil(readingText.split(/\s+/).filter(Boolean).length / 200));

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return Number.isNaN(date.getTime()) ? dateString : date.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const content = contentRef.current;
      if (!content) return;
      const rect = content.getBoundingClientRect();
      const available = Math.max(1, rect.height - window.innerHeight * .5);
      const scrolled = Math.min(1, Math.max(0, (110 - rect.top) / available));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${scrolled})`;
      let current = "";
      content.querySelectorAll("h2[id], h3[id]").forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) current = section.id;
      });
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [article]);

  const handleShare = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url });
        setShareStatus("");
      } else {
        await navigator.clipboard.writeText(url);
        setShareStatus("پیوند مقاله کپی شد.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setShareStatus("امکان اشتراک‌گذاری وجود ندارد.");
    }
  };

  return (
    <main className="nr-editorial">
      <div className="nr-reading-progress" aria-hidden="true"><div ref={progressRef} /></div>
      <section className="nr-editorial-hero">
        <div className="nr-wrap nr-editorial-head">
          <div className="nr-editorial-intro">
            <nav aria-label="مسیر صفحه" className="nr-crumb">
              <Link href="/">خانه</Link><span aria-hidden="true">/</span>
              <Link href="/blog">مجله نارژین</Link><span aria-hidden="true">/</span>
              <span aria-current="page">جزئیات مقاله</span>
            </nav>
            <span className="nr-eyebrow nr-editorial-category">مجله نارژین · راهنمای مدیریت سالن</span>
            <h1>{article.title}</h1>
            {article.meta_description && <p className="nr-editorial-excerpt">{article.meta_description}</p>}
            <div className="nr-editorial-meta">
              <div className="nr-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-main.png" alt="" width={44} height={44} />
                <div><strong>تحریریه نارژین</strong><span>{formatDate(article.created_at)} <span aria-hidden="true">•</span> {readingTime.toLocaleString("fa-IR")} دقیقه مطالعه</span></div>
              </div>
              <button type="button" className="nr-share" onClick={handleShare} aria-label="اشتراک‌گذاری مقاله">
                <span className="material-symbols-outlined" aria-hidden="true">share</span><span>اشتراک‌گذاری</span>
              </button>
              <span className="nr-share-status" role="status">{shareStatus}</span>
            </div>
          </div>
          <figure className="nr-editorial-cover">
            <ArticleCover src={article.image} alt={article.title || "تصویر مقاله"} priority />
          </figure>
        </div>
      </section>

      <section className="nr-editorial-body nr-section">
        <div className={headings.length ? "nr-wrap nr-document-grid" : "nr-wrap nr-document-grid nr-document-single"}>
          <DocumentToc title="فهرست مطالب" items={headings.map((heading) => ({ id: heading.id, label: heading.text, level: heading.level }))} activeId={activeSection} />
          <article ref={contentRef} className="nr-editorial-copy" aria-label="متن کامل مقاله">
            <div className="narjin-article-content" dangerouslySetInnerHTML={{ __html: article.content || "" }} />
            <div className="nr-editorial-cta">
              <div>
                <h2>نارژین را ۱۴ روز رایگان امتحان کنید</h2>
                <p>مدیریت کامل نوبت‌ها، پرسنل و گزارش‌های مالی سالن و آرایشگاه در یک پنل.</p>
              </div>
              <Link href="/pricing" className="nr-button">مشاهده تعرفه‌ها</Link>
            </div>
            <div className="nr-editorial-tags">
              <span>موضوعات:</span>
              <span>مدیریت سالن زیبایی و آرایشگاه</span>
              <span>نوبت‌دهی آنلاین</span>
              <span>نارژین</span>
            </div>
          </article>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="nr-section nr-section-cream">
          <div className="nr-wrap">
            <div className="nr-section-head"><div><span className="nr-eyebrow">بیشتر بخوانید</span><h2 className="nr-heading">مقالات مرتبط</h2></div><Link href="/blog" className="nr-link">همه مقالات</Link></div>
            <div className="nr-three nr-related-grid">
              {relatedArticles.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="nr-article-card nr-related-card">
                  <ArticleCover src={post.image} alt={post.title} />
                  <div className="nr-article-card-body">
                    <span className="nr-eyebrow">مجله نارژین</span>
                    <h3>{post.title}</h3>
                    <p>{post.meta_description || post.content.replace(/<[^>]*>/g, "").slice(0, 130)}</p>
                    <span className="nr-related-link">ادامه مطلب <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
