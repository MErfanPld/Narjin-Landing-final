# اتصال کامل لندینگ به API محتوا (PageContent)

## خلاصه

فرانت لندینگ به سیستم `PageContent` بک‌اند وصل شد تا همهٔ متن‌های صفحات از پنل `/manage/` قابل ویرایش باشند.

## لایهٔ مرکزی

فایل `lib/content.ts`:
- `getPageContent(page)` — خواندن + نرمال‌سازی + fallback
- `pageMetadata(...)` — ساخت Metadata سئو
- `t` / `list` — helperهای خواندن فیلد
- `revalidate = 30` ثانیه

API: `GET {NARJIN_API_URL}/landing/content/{page}/`

## صفحات متصل‌شده

| مسیر | منبع |
|------|------|
| `/` | `/landing/site/` برای لیست‌ها + PageContent برای SEO |
| `/features` | PageContent (هیرو) |
| `/pricing` | PageContent + plans API |
| `/about` | PageContent کامل (هیرو، داستان، ارزش‌ها، گام‌ها، CTA) |
| `/blog` | PageContent (لیبل‌ها و هیرو) + articles API |
| `/privacy` | legal PageContent (عنوان/سئو/تاریخ) |
| `/terms` | legal PageContent (عنوان/سئو/تاریخ) |

## SEO و GEO

- `generateMetadata` داینامیک روی همه صفحات
- Open Graph با `locale: fa_IR`
- JsonLd (FAQ / Breadcrumb / SoftwareApplication) حفظ شده
- `sitemap.ts` و `robots.ts` حفظ شده
- RTL و فارسی بدون تغییر

## کار لازم روی بک‌اند

```bash
python manage.py sync_landing_content
```

سپس در `/manage/` → گروه «سایت لندینگ» → «تمام محتوای صفحات» فیلدها را ویرایش کنید.

## نکته فونت‌ها

این زیپ برای حجم کمتر، پوشهٔ کامل فونت‌های قدیمی (`IranSansX Old version`) را ندارد.
فونت اصلی مورد استفاده (`app/fonts/IRANSansXFaNum-Medium.woff2`) داخل پروژه هست.
در صورت نیاز فونت‌های کامل را از زیپ قبلی کپی کنید.
