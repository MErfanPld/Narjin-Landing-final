"use client";

import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar({ copy }: { copy: Copy }) {
  const { text, link, show } = editor(copy);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    { href: link("nav.href", "/"), label: text("nav.label", "خانه"), visible: show("nav.href") },
    { href: link("nav.href2", "/features"), label: text("nav.label2", "امکانات"), visible: show("nav.href2") },
    { href: link("nav.href3", "/pricing"), label: text("nav.label3", "تعرفه‌ها"), visible: show("nav.href3") },
    { href: link("nav.href4", "/blog"), label: text("nav.label4", "مجله نارژین"), visible: show("nav.href4") },
    { href: link("nav.href5", "/about"), label: text("nav.label5", "درباره ما"), visible: show("nav.href5") },
  ].filter((item) => item.visible);
  return (
    <header className="nr-nav-shell">
      <div className="nr-wrap nr-nav-inner">
        <Link href={link("nav.href6", "/")} className="nr-brand" aria-label={text("nav.aria_label", "خانه نارژین")}>
          {show("nav.src") && <PageImage logo eager src={link("brand.logo", link("nav.src", "/images/logo-main.png"))} alt={text("nav.alt", "لوگوی نارژین")} className="h-11 w-11 object-contain" />}
          <strong>{text("nav.caption", "نارژین")}</strong>
        </Link>
        <nav id="nr-mobile-nav" className={open ? "nr-nav-links open" : "nr-nav-links"} aria-label="منوی اصلی">
          {links.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
        </nav>
        <div className="nr-nav-actions">
          <a className="nr-login" href={link("brand.login_url", "https://panel.narjin.ir")}>ورود</a>
          <a className="nr-button nr-nav-signup" href={link("brand.signup_url", "https://panel.narjin.ir")}>{text("nav.button", "شروع رایگان")}</a>
          <button type="button" className="nr-nav-menu" aria-label={open ? "بستن منو" : "نمایش منو"} aria-expanded={open} aria-controls="nr-mobile-nav" onClick={() => setOpen(!open)}>
            <span className="material-symbols-outlined" aria-hidden="true">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
