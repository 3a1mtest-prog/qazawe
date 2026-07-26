import { prisma } from "@/lib/db";

export const defaultSettings: Record<string, string> = {
  storeName: "غزاوي ستور",
  storeNameEn: "AL-GHAZAWE STORE",
  tagline: "نصنع حضورك الرقمي ونحول أفكارك إلى نجاح",
  whatsapp: "970599067192",
  instagram: "https://www.instagram.com/alghazawe.store",
  email: "info@alghazawe.store",
  website: "www.alghazawe.store",
  currency: "$",
  announcement: "",
};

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
