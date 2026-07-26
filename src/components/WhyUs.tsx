import {
  BadgeCheckIcon,
  BoltIcon,
  HeadsetIcon,
  RocketIcon,
  ShieldIcon,
  WalletIcon,
} from "@/components/Icons";

const features = [
  {
    icon: BoltIcon,
    title: "تسليم فوري",
    text: "أغلب الطلبات يبدأ تنفيذها خلال دقائق من تأكيد الطلب، وبتتابع النتيجة بنفسك أولاً بأول.",
  },
  {
    icon: ShieldIcon,
    title: "أمان تام",
    text: "ما منطلب كلمة سر حسابك أبداً — كل الخدمات تنفذ عبر الرابط أو الآيدي فقط وبطرق آمنة.",
  },
  {
    icon: BadgeCheckIcon,
    title: "جودة حقيقية وضمان",
    text: "خدمات بجودة عالية مع ضمان التعويض عن أي نقصان حسب شروط كل خدمة.",
  },
  {
    icon: HeadsetIcon,
    title: "دعم 24/7",
    text: "فريقنا جاهز يرد على استفساراتك بأي وقت عبر واتساب — قبل الطلب وبعده.",
  },
  {
    icon: WalletIcon,
    title: "أسعار منافسة",
    text: "أفضل الأسعار بالسوق مع عروض مستمرة وباقات مخصصة لصنّاع المحتوى والمتاجر.",
  },
  {
    icon: RocketIcon,
    title: "نمو حقيقي لحسابك",
    text: "خطط نمو مدروسة ترفع وصولك وتفاعلك، مش بس أرقام — نتائج ملموسة لحضورك الرقمي.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="section-anchor brand-pattern relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-neon">لماذا غزاوي ستور؟</span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            رؤية واضحة، استراتيجيات ذكية، <span className="text-neon-gradient">نتائج ملموسة</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/65 sm:text-base">
            مش مجرد متجر خدمات — إحنا شريكك ببناء حضور رقمي قوي يخلي جمهورك يوصلك وين ما كان.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="glass glass-hover rounded-3xl p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700/50 text-neon">
                <feature.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-4 text-lg font-bold text-offwhite">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/60">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
