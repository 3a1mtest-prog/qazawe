import { prisma } from "@/lib/db";
import { catalog, testimonials as fallbackTestimonials, seedSettings } from "@/lib/catalog";
import { defaultSettings } from "@/lib/settings";
import type { CategoryDTO, TestimonialDTO } from "@/lib/types";

export type StorefrontData = {
  categories: CategoryDTO[];
  testimonials: TestimonialDTO[];
  settings: Record<string, string>;
  /** false = قاعدة البيانات غير مربوطة، والعرض من الكتالوج المدمج */
  databaseConnected: boolean;
};

export function databaseConfigured(): boolean {
  return ["DATABASE_URL", "POSTGRES_PRISMA_URL", "POSTGRES_URL", "DATABASE_URL_UNPOOLED"].some(
    (key) => (process.env[key] ?? "").trim().length > 0,
  );
}

/** الكتالوج المدمج بنفس شكل بيانات قاعدة البيانات — للعرض فقط */
function fallbackData(): StorefrontData {
  let serviceId = 0;
  return {
    categories: catalog.map((cat, ci) => ({
      id: ci + 1,
      slug: cat.slug,
      name: cat.name,
      icon: cat.icon,
      services: cat.services.map((s) => ({
        id: ++serviceId,
        name: s.name,
        description: s.description,
        price: s.price,
        unit: s.unit ?? "",
        badge: s.badge ?? "",
        popular: s.popular ?? false,
      })),
    })),
    testimonials: fallbackTestimonials.map((t, i) => ({
      id: i + 1,
      name: t.name,
      text: t.text,
      rating: t.rating,
    })),
    settings: { ...defaultSettings, ...seedSettings },
    databaseConnected: false,
  };
}

/**
 * بيانات المتجر. لو قاعدة البيانات مربوطة منقرأ منها (وبتكون قابلة للتعديل
 * من لوحة التحكم)، وإلا منعرض الكتالوج المدمج حتى يضل الموقع شغال
 * وزر الواتساب يعمل بدل ما تطلع صفحة خطأ.
 */
export async function getStorefrontData(): Promise<StorefrontData> {
  if (!databaseConfigured()) return fallbackData();

  try {
    const [categoriesRaw, testimonialsRaw, settingRows] = await Promise.all([
      prisma.category.findMany({
        where: { active: true },
        orderBy: { sort: "asc" },
        include: { services: { where: { active: true }, orderBy: { sort: "asc" } } },
      }),
      prisma.testimonial.findMany({ where: { active: true }, orderBy: { sort: "asc" } }),
      prisma.setting.findMany(),
    ]);

    const settings = { ...defaultSettings };
    for (const row of settingRows) settings[row.key] = row.value;

    const categories: CategoryDTO[] = categoriesRaw
      .filter((c) => c.services.length > 0)
      .map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        icon: c.icon,
        services: c.services.map((s) => ({
          id: s.id,
          name: s.name,
          description: s.description,
          price: s.price,
          unit: s.unit,
          badge: s.badge,
          popular: s.popular,
        })),
      }));

    // قاعدة بيانات فاضية (الترحيل مشي والتعبئة لأ) — منعرض الكتالوج المدمج
    if (!categories.length) return { ...fallbackData(), databaseConnected: true };

    return {
      categories,
      testimonials: testimonialsRaw.map((t) => ({
        id: t.id,
        name: t.name,
        text: t.text,
        rating: t.rating,
      })),
      settings,
      databaseConnected: true,
    };
  } catch (error) {
    console.error("[store] تعذّر القراءة من قاعدة البيانات، عرض الكتالوج المدمج:", error);
    return fallbackData();
  }
}
