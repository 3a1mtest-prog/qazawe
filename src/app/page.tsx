import { getStorefrontData } from "@/lib/store";
import { waLink } from "@/lib/settings";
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
  const { categories, testimonials, settings } = await getStorefrontData();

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
