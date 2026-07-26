import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  SESSION_TTL_SECONDS,
  adminToken,
  checkPassword,
  isAdminConfigured,
} from "@/lib/adminAuth";
import { bodyTooLarge, clientIp, rateLimit, readJsonCapped } from "@/lib/rateLimit";

/** 8 محاولات دخول لكل 10 دقائق لكل IP */
const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "لوحة التحكم غير مهيّأة: عيّن ADMIN_PASSWORD (10 أحرف على الأقل) في ملف .env" },
      { status: 503 },
    );
  }

  if (bodyTooLarge(req)) {
    return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
  }

  const limit = rateLimit(`login:${clientIp(req)}`, LOGIN_LIMIT, LOGIN_WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `محاولات كثيرة جداً — جرّب بعد ${Math.ceil(limit.retryAfter / 60)} دقيقة` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  try {
    const body = (await readJsonCapped(req)) as { password?: unknown };
    const password = body?.password;
    if (typeof password !== "string" || !checkPassword(password)) {
      return NextResponse.json({ error: "كلمة السر غير صحيحة" }, { status: 401 });
    }

    const token = adminToken();
    if (!token) {
      return NextResponse.json({ error: "لوحة التحكم غير مهيّأة" }, { status: 503 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: SESSION_TTL_SECONDS,
      path: "/",
    });
    return res;
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }
}
