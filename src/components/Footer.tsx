import Logo from "@/components/Logo";
import { safeUrl } from "@/lib/settings";
import { GlobeIcon, InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/Icons";

type FooterProps = {
  settings: Record<string, string>;
  whatsappUrl: string;
};

const quickLinks = [
  { href: "#top", label: "الرئيسية" },
  { href: "#services", label: "الخدمات" },
  { href: "#why", label: "لماذا نحن" },
  { href: "#testimonials", label: "آراء العملاء" },
  { href: "#faq", label: "الأسئلة الشائعة" },
];

const values = ["رؤية واضحة", "استراتيجيات ذكية", "نتائج ملموسة", "حضور رقمي قوي"];

export default function Footer({ settings, whatsappUrl }: FooterProps) {
  const year = new Date().getFullYear();
  const instagramUrl = safeUrl(settings.instagram);

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-brand-950/60">
      {/* مساحة سفلية إضافية حتى زر الواتساب العائم ما يغطي المحتوى */}
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 sm:px-6 sm:pb-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 text-offwhite" aria-label="غزاوي ستور">
              <Logo className="h-10 text-2xl" withText />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-offwhite/70">
              {settings.tagline} — {settings.storeName} لخدمات السوشيال ميديا والمنتجات الرقمية.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl text-offwhite/75 transition-colors hover:text-neon"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="انستقرام"
                  className="glass flex h-11 w-11 items-center justify-center rounded-xl text-offwhite/75 transition-colors hover:text-neon"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  aria-label="البريد الإلكتروني"
                  className="glass flex h-11 w-11 items-center justify-center rounded-xl text-offwhite/75 transition-colors hover:text-neon"
                >
                  <MailIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <nav aria-label="روابط سريعة">
            <h3 className="font-display text-sm font-bold tracking-widest text-neon">روابط سريعة</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-offwhite/70 transition-colors hover:text-neon">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold tracking-widest text-neon">قيمنا</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {values.map((value) => (
                <li key={value} className="text-sm text-offwhite/70">
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-widest text-neon">تواصل معنا</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-offwhite/70 transition-colors hover:text-neon"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                  <span dir="ltr">+{settings.whatsapp}</span>
                </a>
              </li>
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 text-sm text-offwhite/70 transition-colors hover:text-neon"
                  >
                    <MailIcon className="h-4 w-4 shrink-0" />
                    <span dir="ltr">{settings.email}</span>
                  </a>
                </li>
              )}
              {settings.website && (
                <li className="flex items-center gap-2.5 text-sm text-offwhite/70">
                  <GlobeIcon className="h-4 w-4 shrink-0" />
                  <span dir="ltr">{settings.website}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-offwhite/60">
            © {year} {settings.storeNameEn} — جميع الحقوق محفوظة
          </p>
          <p className="text-xs text-offwhite/60">صُنع بحب في فلسطين</p>
        </div>
      </div>
    </footer>
  );
}
