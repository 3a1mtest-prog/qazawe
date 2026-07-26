import { prisma } from "@/lib/db";

export const defaultSettings: Record<string, string> = {
  storeName: "غزاوي ستور",
  storeNameEn: "AL-GHAZAWE STORE",
  tagline: "نصنع حضورك الرقمي ونحوّل أفكارك إلى نجاح",
  whatsapp: "970599067192",
  instagram: "https://www.instagram.com/alghazawe.store",
  email: "info@alghazawe.store",
  website: "www.alghazawe.store",
  currency: "$",
  announcement: "",
};

/** المفاتيح المسموح تخزينها — يمنع حشو جدول الإعدادات بمفاتيح عشوائية */
export const settingKeys = Object.keys(defaultSettings);

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await prisma.setting.findMany();
  const map = { ...defaultSettings };
  for (const row of rows) map[row.key] = row.value;
  return map;
}

export function waLink(number: string, message: string): string {
  const clean = number.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

/**
 * يسمح فقط بروابط http/https — يمنع حقن javascript: أو data: بروابط الإعدادات
 * حتى لو تم تعديلها من لوحة التحكم.
 */
export function safeUrl(url: string | undefined): string | null {
  if (!url) return null;
  const candidate = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}
