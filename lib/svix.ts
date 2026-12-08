import { Svix } from "svix";

/**
 * ارسال وبهوک‌های خروجی لندینگ نارژین با Svix.
 *
 * Svix پیام‌ها را با امضای Standard Webhooks (هدرهای svix-id / svix-timestamp /
 * svix-signature) به endpoint مشتری می‌فرستد و تلاش مجدد، صف و لاگ تحویل را
 * خودش مدیریت می‌کند.
 *
 * فقط SVIX_API_KEY لازم است؛ اپلیکیشن Svix در اولین ارسال به‌صورت خودکار
 * ساخته می‌شود (getOrCreate) و شناسه‌اش در همین فرایند کش می‌شود.
 */

/** uid ثابت اپلیکیشن لندینگ در Svix */
const APP_UID = "narjin-landing";
const APP_NAME = "Narjin Landing";

/** رویدادهای کلیدی لندینگ که به‌صورت وبهوک ارسال می‌شوند. */
export type WebhookEvent =
  | {
      type: "contact.submitted";
      data: {
        full_name?: string;
        phone?: string;
        subject?: string;
        message?: string;
      };
    };

let client: Svix | null = null;
let appIdPromise: Promise<string> | null = null;

function getClient(): Svix | null {
  const apiKey = process.env.SVIX_API_KEY?.trim();
  if (!apiKey) return null;
  client ??= new Svix(apiKey);
  return client;
}

function getAppId(svix: Svix): Promise<string> {
  appIdPromise ??= svix.application
    .getOrCreate({ name: APP_NAME, uid: APP_UID })
    .then((app) => app.id)
    .catch((err) => {
      // اجازه بده درخواست بعدی دوباره تلاش کند
      appIdPromise = null;
      throw err;
    });
  return appIdPromise;
}

/**
 * ارسال یک رویداد به Svix. هرگز خطا را به فراخوان پرتاب نمی‌کند تا
 * شکست وبهوک، مسیر اصلی (مثلاً ثبت فرم تماس) را خراب نکند.
 */
export async function sendWebhook(event: WebhookEvent): Promise<void> {
  const svix = getClient();
  if (!svix) {
    console.warn(
      `[svix] SVIX_API_KEY تنظیم نشده؛ رویداد «${event.type}» ارسال نشد.`,
    );
    return;
  }

  try {
    const appId = await getAppId(svix);
    await svix.message.create(appId, {
      eventType: event.type,
      payload: {
        type: event.type,
        occurredAt: new Date().toISOString(),
        data: event.data,
      },
    });
  } catch (err) {
    console.error(`[svix] ارسال رویداد «${event.type}» ناموفق بود:`, err);
  }
}
