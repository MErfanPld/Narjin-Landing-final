import PageImage from "@/app/components/PageImage";
import { editor, type Copy } from "@/lib/editor";
import type { SiteSettings } from "@/lib/site";
import Link from "next/link";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export default function Footer({ copy, settings }: { copy: Copy; settings: SiteSettings }) {
  const { text, link, show } = editor(copy);
  const links = [
    { href: link("footer.href2", "/features"), label: text("footer.label2", "امکانات نرم‌افزار"), visible: show("footer.href2") },
    { href: link("footer.href3", "/pricing"), label: text("footer.label3", "تعرفه‌ها و اشتراک"), visible: show("footer.href3") },
    { href: link("footer.href4", "/blog"), label: text("footer.label4", "مجله نارژین"), visible: show("footer.href4") },
    { href: link("footer.href5", "/about"), label: text("footer.label5", "درباره ما"), visible: show("footer.href5") },
    { href: link("footer.href11", "/terms"), label: text("footer.label11", "قوانین"), visible: show("footer.href11") },
    { href: link("footer.href12", "/privacy"), label: text("footer.label12", "حریم خصوصی"), visible: show("footer.href12") },
  ].filter((item) => item.visible);
  return (
    <footer className="nr-footer">
      <div className="nr-wrap nr-footer-grid">
        <div>
          <Link href={link("footer.href10", "/")} className="nr-brand">
            {show("footer.src") && <PageImage logo src={link("brand.logo", link("footer.src", "/images/logo-main.png"))} alt={text("footer.alt", "لوگوی نارژین")} className="w-11 h-11 object-contain" />}
            <strong>{text("footer.caption", "نارژین")}</strong>
          </Link>
          <p>{text("setting.footer_description", settings.footer_description)}</p>
          <div className="nr-footer-socials">
            {settings.instagram && <a href={settings.instagram} aria-label="اینستاگرام" target="_blank" rel="noopener noreferrer"><FaInstagram aria-hidden="true" /></a>}
            {settings.telegram && <a href={settings.telegram} aria-label="تلگرام" target="_blank" rel="noopener noreferrer"><FaTelegramPlane aria-hidden="true" /></a>}
            {settings.whatsapp && <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`} aria-label="واتس‌اپ" target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /></a>}
          </div>
        </div>
        <nav aria-label="محصول"><h3>محصول</h3>{links.slice(0, 2).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/#how">نحوه شروع کار</Link></nav>
        <nav aria-label="نارژین"><h3>نارژین</h3>{links.slice(2, 4).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <div><h3>پشتیبانی</h3>{settings.phone && <a href={`tel:${settings.phone}`} dir="ltr">{settings.phone}</a>}{settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}<p>{text("footer.caption2", "شنبه تا پنجشنبه، ۹ تا ۲۰")}</p></div>
      </div>
      <div className="nr-wrap nr-footer-bottom"><span>{text("footer.caption3", "© نارژین — تمامی حقوق محفوظ است.")}</span><div>{links.slice(4).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div></div>
    </footer>
  );
}
