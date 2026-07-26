import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ghazawe_admin";

/** مدة صلاحية جلسة لوحة التحكم: 7 أيام */
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const SESSION_TTL_SECONDS = SESSION_TTL_MS / 1000;

/**
 * كلمة سر لوحة التحكم — تُقرأ من متغير البيئة ADMIN_PASSWORD فقط.
 * ما في كلمة سر افتراضية: إذا المتغير مفقود أو ضعيف، الدخول مرفوض بالكامل
 * (فشل مغلق) بدل ما يصير الموقع مفتوح لأي حد بكلمة سر معروفة.
 */
function adminPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD;
  if (!value || value.length < 10) return null;
  return value;
}

export function isAdminConfigured(): boolean {
  return adminPassword() !== null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

/** توكن الجلسة = تاريخ الانتهاء + بصمة HMAC عليه، فتنتهي الجلسة فعلياً من جهة السيرفر. */
export function adminToken(now = Date.now()): string | null {
  const secret = adminPassword();
  if (!secret) return null;
  const expiresAt = String(now + SESSION_TTL_MS);
  return `${expiresAt}.${sign(expiresAt, secret)}`;
}

export function checkPassword(password: string): boolean {
  const secret = adminPassword();
  if (!secret) return false;
  return safeEqual(password, secret);
}

export function verifyToken(token: string | undefined, now = Date.now()): boolean {
  const secret = adminPassword();
  if (!secret || !token) return false;

  const separator = token.lastIndexOf(".");
  if (separator <= 0) return false;

  const expiresAt = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!/^\d+$/.test(expiresAt)) return false;
  if (!safeEqual(signature, sign(expiresAt, secret))) return false;

  return Number(expiresAt) > now;
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value);
}
