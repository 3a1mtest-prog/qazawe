import { PrismaClient } from "@prisma/client";
import { catalog, testimonials, seedSettings as settings } from "../src/lib/catalog";

const prisma = new PrismaClient();

async function main() {
  // نتحقق من القسمين والخدمات: لو في أقسام موجودة، إعادة الإنشاء بتفشل
  // على قيد التفرّد slug — فمنتجاهل التعبئة بدل ما ينكسر السكربت.
  const [serviceCount, categoryCount] = await Promise.all([
    prisma.service.count(),
    prisma.category.count(),
  ]);
  if (serviceCount > 0 || categoryCount > 0) {
    console.log("Database already seeded, skipping catalog seed.");
  } else {
    for (const [ci, cat] of catalog.entries()) {
      await prisma.category.create({
        data: {
          slug: cat.slug,
          name: cat.name,
          icon: cat.icon,
          sort: ci,
          services: {
            create: cat.services.map((s, si) => ({
              name: s.name,
              description: s.description,
              price: s.price,
              unit: s.unit ?? "",
              badge: s.badge ?? "",
              popular: s.popular ?? false,
              sort: si,
            })),
          },
        },
      });
    }
    await prisma.testimonial.createMany({ data: testimonials });
    console.log("Seeded catalog and testimonials.");
  }

  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
