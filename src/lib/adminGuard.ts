import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { bodyTooLarge } from "@/lib/rateLimit";

/**
 * حماية مسارات لوحة التحكم:
 * 1) التحقق من كوكي الجلسة الموقّعة
 * 2) فحص Origin للطلبات المُغيّرة (طبقة حماية إضافية ضد CSRF فوق SameSite=strict)
 * 3) رفض الأجسام الضخمة
 * ترجع NextResponse عند الرفض، أو null إذا الطلب مسموح.
 */
export async function guardAdmin(req: NextRequest): Promise<NextResponse | null> {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }

  const method = req.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    if (bodyTooLarge(req)) {
      return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
    }
    const origin = req.headers.get("origin");
    if (origin) {
      const host = req.headers.get("host");
      let originHost: string | null = null;
      try {
        originHost = new URL(origin).host;
      } catch {
        originHost = null;
      }
      if (!originHost || !host || originHost !== host) {
        return NextResponse.json({ error: "مصدر الطلب غير موثوق" }, { status: 403 });
      }
    }
  }

  return null;
}

export function requireText(value: unknown, field: string): string | NextResponse {
  const text = String(value ?? "").trim();
  if (!text) {
    return NextResponse.json({ error: `${field} مطلوب` }, { status: 400 });
  }
  return text;
}
