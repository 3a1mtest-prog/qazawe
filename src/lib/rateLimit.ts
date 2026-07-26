import type { NextRequest } from "next/server";

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/** تنظيف دوري بسيط حتى ما تكبر الذاكرة مع الوقت */
function sweep(now: number) {
  if (buckets.size < 5000) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export type RateLimitResult = { allowed: boolean; retryAfter: number };

/**
 * حدّ معدّل بسيط بالذاكرة (كافي لمتجر على سيرفر واحد).
 * للنشر على عدة نسخ (serverless) استبدله بمخزن مشترك مثل Redis أو Upstash.
 */
export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    return { allowed: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

export function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/** أقصى حجم مقبول لجسم الطلب — يحمي من إرسال حِمل ضخم لاستنزاف الذاكرة. */
export const MAX_BODY_BYTES = 16 * 1024;

export function bodyTooLarge(req: NextRequest): boolean {
  const length = Number(req.headers.get("content-length") ?? 0);
  return Number.isFinite(length) && length > MAX_BODY_BYTES;
}

/** قراءة JSON مع سقف حجم فعلي (حتى لو الطلب ما أرسل content-length). */
export async function readJsonCapped(req: NextRequest): Promise<unknown> {
  const text = await req.text();
  if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) {
    throw new Error("BODY_TOO_LARGE");
  }
  return JSON.parse(text);
}
