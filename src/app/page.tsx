import { prisma } from "@/lib/db";
import { getSettings, waLink } from "@/lib/settings";
import type { CategoryDTO, TestimonialDTO } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categoriesRaw, testimonialsRaw, settings] = await Promise.all([
    prisma.category.findMany({
      where: { active: true },
      orderBy: { sort: "asc" },
      include: {
        services: {
          where: { active: true },
          orderBy: { sort: "asc" },
        },
      },
    }),
    prisma.testimonial.findMany({
      where: { active: true },
      orderBy: { sort: "asc" },
    }),
    getSettings(),
  ]);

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

  const testimonials: TestimonialDTO[] = testimonialsRaw.map((t) => ({
    id: t.id,
    name: t.name,
    text: t.text,
    rating: t.rating,
  }));

  const whatsappUrl = waLink(
    settings.whatsapp,
    `مرحباً ${settings.storeName} 👋 حاب أستفسر عن خدماتكم`,
  );

  return (
    <>
      <Navbar whatsappUrl={whatsappUrl} announcement={settings.announcement} />
      <main>
        <Hero
          whatsappUrl={whatsappUrl}
          storeName={settings.storeName}
          storeNameEn={settings.storeNameEn}
        />
        <ServicesSection
          categories={categories}
          whatsappNumber={settings.whatsapp}
          currency={settings.currency}
        />
        <WhyUs />
        <Testimonials testimonials={testimonials} />
        <FAQ />
      </main>
      <Footer settings={settings} whatsappUrl={whatsappUrl} />
      <WhatsAppFloat whatsappUrl={whatsappUrl} />
    </>
  );
}
