"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "خانه" },
    { href: "/features", label: "امکانات" },
    { href: "/pricing", label: "تعرفه‌ها" },
    { href: "/blog", label: "آموزش‌ها" },
    { href: "/about", label: "درباره ما" },
  ];

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-deep-forest/90 backdrop-blur-md border-b border-dark-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
        >
          <img
            src="/images/logo-main.png"
            alt="لوگوی نارژین"
            className="logo-white w-10 h-10 object-contain"
          />
          <span className="flex flex-col">
            <span className="font-headline text-headline-sm text-white leading-none">
              نارژین
            </span>
            <span className="font-label text-label-sm text-accent">
              پلتفرم مدیریت سالن و آرایشگاه
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "relative py-2 font-label text-label-lg text-mint"
                    : "py-2 font-label text-label-lg text-white/80 transition-colors hover:text-mint"
                }
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-mint rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-mint text-on-mint px-4 sm:px-6 py-2.5 font-label text-label-md sm:text-label-lg transition-transform hover:-translate-y-0.5 hover:bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
          >
            شروع رایگان
          </Link>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
            onClick={() => setIsMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/50 text-mint"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={
          (isMenuOpen ? "" : "hidden ") +
          "lg:hidden border-t border-dark-green bg-deep-forest px-4 sm:px-6 py-5"
        }
      >
        <nav aria-label="منوی موبایل" className="flex flex-col gap-1.5 mb-5">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={
                  active
                    ? "font-label text-label-lg text-mint bg-dark-green px-4 py-3 rounded-md"
                    : "font-label text-label-lg text-white/80 px-4 py-3 rounded-md hover:bg-dark-green"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/pricing"
          onClick={() => setIsMenuOpen(false)}
          className="inline-flex w-full items-center justify-center rounded-full bg-mint text-on-mint px-4 py-3 font-label text-label-md"
        >
          شروع رایگان
        </Link>
      </div>
    </header>
  );
}
