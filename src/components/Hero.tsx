import Logo from "@/components/Logo";
import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  BoltIcon,
  CrownIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";

type HeroProps = {
  whatsappUrl: string;
  storeName: string;
  storeNameEn: string;
};

const stats = [
  { value: "+10K", label: "طلب منفّذ" },
  { value: "+4K", label: "عميل يثق فينا" },
  { value: "24/7", label: "دعم متواصل" },
  { value: "100%", label: "ضمان التعويض" },
];

export default function Hero({ whatsappUrl, storeName, storeNameEn }: HeroProps) {
  return (
    <section id="top" className="section-anchor relative overflow-hidden pt-36 pb-16 sm:pt-40">
      {/* توهج خلفي */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[140px]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        {/* النص */}
        <div className="text-center lg:text-start">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-mint">
            <BoltIcon className="h-3.5 w-3.5 text-neon" />
            {storeNameEn} — خدمات سوشيال ميديا ومنتجات رقمية
          </span>

          <h1 className="font-display mt-6 text-4xl leading-[1.3] font-bold sm:text-5xl lg:text-[3.1rem]">
            نصنع <span className="text-neon-gradient sm:whitespace-nowrap">حضورك الرقمي</span> ونحوّل
            أفكارك إلى نجاح
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-offwhite/75 sm:text-lg lg:mx-0">
            {storeName} — متجرك الأول لخدمات السوشيال ميديا: متابعين، لايكات ومشاهدات لكل المنصات،
            شحن ألعاب، واشتراكات مميزة. تسليم فوري، ضمان حقيقي، ودعم على مدار الساعة.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#services" className="btn-neon inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold">
              تصفح الخدمات
              <ArrowLeftIcon className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
            >
              <WhatsAppIcon className="h-5 w-5" />
              اطلب عبر واتساب
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-3 py-4 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-neon" dir="ltr">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs text-offwhite/75">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* العرض البصري */}
        <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden>
          <div className="sheen glass relative rounded-[2rem] p-10">
            <div className="brand-pattern absolute inset-0 rounded-[2rem] opacity-60" />
            <div className="relative flex flex-col items-center gap-6 py-6">
              <Logo className="h-40 text-6xl drop-shadow-[0_0_35px_rgba(34,255,136,0.35)]" priority />
              <div className="text-center" dir="ltr">
                <p className="font-display text-2xl font-bold tracking-[0.18em] text-offwhite">AL-GHAZAWE</p>
                <p className="mt-1 text-sm font-semibold tracking-[0.55em] text-neon">STORE</p>
              </div>
              <p className="text-sm text-offwhite/70">نصنع حضورك الرقمي ونحوّل أفكارك إلى نجاح</p>
            </div>
          </div>

          {/* بطاقات عائمة */}
          <div className="glass animate-float absolute -right-8 top-8 flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/80 to-orange-400/80 text-white">
              <InstagramIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-offwhite/70">متابعين انستقرام</p>
              <p className="font-display text-sm font-bold text-neon" dir="ltr">
                +1,000
              </p>
            </div>
          </div>

          <div className="glass animate-float-delayed absolute -left-6 bottom-24 flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/60 text-white">
              <TikTokIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-offwhite/70">مشاهدات تيك توك</p>
              <p className="font-display text-sm font-bold text-neon" dir="ltr">
                +50,000
              </p>
            </div>
          </div>

          <div className="glass animate-float absolute -bottom-6 right-12 flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/80 text-mint">
              <CrownIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-offwhite/70">اشتراكات مميزة</p>
              <p className="flex items-center gap-1 text-sm font-bold text-neon">
                <BadgeCheckIcon className="h-4 w-4" />
                بضمان كامل
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
