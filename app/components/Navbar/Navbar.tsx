"use client";

import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar({ copy }: { copy: Copy }) {
  const { text, link, show } = editor(copy);
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isArticle = /^\/blog\/[^/]+\/?$/.test(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const links = [
    { href: link("nav.href", "/"), label: text("nav.label", "خانه"), visible: show("nav.href") },
    { href: link("nav.href2", "/features"), label: text("nav.label2", "امکانات"), visible: show("nav.href2") },
    { href: link("nav.href3", "/pricing"), label: text("nav.label3", "تعرفه‌ها"), visible: show("nav.href3") },
    { href: link("nav.href4", "/blog"), label: text("nav.label4", "مجله نارژین"), visible: show("nav.href4") },
    { href: link("nav.href5", "/about"), label: text("nav.label5", "درباره ما"), visible: show("nav.href5") },
  ].filter((item) => item.visible);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
    }
    function handlePointer(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpenPath(null);
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => { if (desktop.matches) setOpenPath(null); };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    desktop.addEventListener("change", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
      desktop.removeEventListener("change", handleResize);
    };
  }, [open]);

  // Keep the reading indicator attached to the sticky header, not floating
  // over the article. Its length is based on the visible article body.
  useEffect(() => {
    if (!isArticle) return;
    let frame = 0;
    function updateProgress() {
      const bar = progressRef.current;
      const content = document.querySelector(".nr-editorial-copy .narjin-article-content");
      const header = headerRef.current;
      if (!bar) return;
      if (!content || !header) {
        bar.style.transform = "scaleX(0)";
        return;
      }
      const rect = content.getBoundingClientRect();
      const top = header.getBoundingClientRect().bottom;
      const distance = Math.max(1, rect.height - Math.max(1, window.innerHeight - top));
      const progress = Math.min(1, Math.max(0, (top - rect.top) / distance));
      bar.style.transform = `scaleX(${progress})`;
    }
    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    }
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isArticle, pathname]);

  const loginUrl = link("brand.login_url", "https://panel.narjin.ir");
  const signupUrl = link("brand.signup_url", "https://panel.narjin.ir");
  const signupLabel = text("nav.button", "شروع رایگان");

  return (
    <header ref={headerRef} className="nr-nav-shell">
      <div className="nr-wrap nr-nav-inner">
        <Link href={link("nav.href6", "/")} className="nr-brand" aria-label={text("nav.aria_label", "خانه نارژین")} onClick={() => setOpenPath(null)}>
          {show("nav.src") && <PageImage logo eager src={link("brand.logo", link("nav.src", "/images/logo-main.png"))} alt={text("nav.alt", "لوگوی نارژین")} className="h-11 w-11 object-contain" />}
          <strong>{text("nav.caption", "نارژین")}</strong>
        </Link>
        <div className="nr-nav-actions">
          <a className="nr-login" href={loginUrl}>ورود</a>
          <a className="nr-button nr-nav-signup" href={signupUrl}>{signupLabel}</a>
          <button ref={toggleRef} type="button" className="nr-nav-menu" aria-label={open ? "بستن منو" : "نمایش منو"} aria-expanded={open} aria-controls="nr-mobile-nav" onClick={() => setOpenPath(open ? null : pathname)}>
            <span className="material-symbols-outlined" aria-hidden="true">{open ? "close" : "menu"}</span>
          </button>
        </div>
        <nav id="nr-mobile-nav" className={open ? "nr-nav-links open" : "nr-nav-links"} aria-label="منوی اصلی">
          {links.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : isArticle && item.href === "/blog" ? "location" : undefined} onClick={() => setOpenPath(null)}>{item.label}</Link>
          ))}
          <div className="nr-mobile-actions">
            <a className="nr-button nr-button-outline" href={loginUrl}>ورود به پنل</a>
            <a className="nr-button" href={signupUrl}>{signupLabel}</a>
          </div>
        </nav>
      </div>
      {isArticle && <div className="nr-reading-progress" aria-hidden="true"><div ref={progressRef} /></div>}
    </header>
  );
}
