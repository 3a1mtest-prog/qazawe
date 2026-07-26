import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type ServiceSeed = {
  name: string;
  description: string;
  price: number;
  unit?: string;
  badge?: string;
  popular?: boolean;
};

type CategorySeed = {
  slug: string;
  name: string;
  icon: string;
  services: ServiceSeed[];
};

const catalog: CategorySeed[] = [
  {
    slug: "instagram",
    name: "قسم انستقرام",
    icon: "instagram",
    services: [
      {
        name: "متابعين انستقرام عرب حقيقيين",
        description: "متابعين عرب حقيقيين مع ضمان التعويض عن النقصان، تفاعل حقيقي على حسابك.",
        price: 3.5,
        unit: "لكل 1000",
        badge: "الأكثر طلباً",
        popular: true,
      },
      {
        name: "متابعين انستقرام أجانب جودة عالية",
        description: "متابعين بجودة عالية ورشق سريع، مناسب لرفع عدد المتابعين بسرعة وأمان.",
        price: 2,
        unit: "لكل 1000",
      },
      {
        name: "لايكات انستقرام",
        description: "لايكات سريعة لمنشوراتك وريلزك ترفع وصول حسابك وتحسّن التفاعل.",
        price: 0.8,
        unit: "لكل 1000",
      },
      {
        name: "مشاهدات ريلز انستقرام",
        description: "مشاهدات حقيقية لمقاطع الريلز تساعدك بالوصول للاكسبلور.",
        price: 0.5,
        unit: "لكل 1000",
        popular: true,
      },
      {
        name: "مشاهدات ستوري انستقرام",
        description: "مشاهدات لكل ستوريات حسابك، تنفيذ فوري خلال دقائق.",
        price: 0.6,
        unit: "لكل 1000",
      },
      {
        name: "تعليقات انستقرام عربية مخصصة",
        description: "تعليقات عربية تكتبها بنفسك أو نختارها لك بما يناسب المنشور.",
        price: 4,
        unit: "لكل 100",
      },
    ],
  },
  {
    slug: "tiktok",
    name: "قسم تيك توك",
    icon: "tiktok",
    services: [
      {
        name: "متابعين تيك توك حقيقيين",
        description: "متابعين تيك توك بجودة عالية مع ضمان التعويض، رشق تدريجي آمن على حسابك.",
        price: 2.5,
        unit: "لكل 1000",
        badge: "الأكثر طلباً",
        popular: true,
      },
      {
        name: "لايكات تيك توك",
        description: "لايكات لمقاطعك ترفع ترتيب الفيديو وتزيد فرص الوصول للمشاهدات العالية.",
        price: 0.7,
        unit: "لكل 1000",
      },
      {
        name: "مشاهدات فيديو تيك توك",
        description: "مشاهدات سريعة وبكميات كبيرة لأي مقطع، تنفيذ خلال دقائق.",
        price: 0.15,
        unit: "لكل 1000",
        popular: true,
      },
      {
        name: "مشاهدات بث مباشر تيك توك",
        description: "مشاهدين للبث المباشر طوال مدة البث، ترفع تفاعل اللايف عندك.",
        price: 2,
        unit: "لكل 1000",
      },
      {
        name: "نقاط وهدايا بث تيك توك",
        description: "دعم البث المباشر بالنقاط والهدايا، تواصل معنا لتفاصيل الباقات.",
        price: 5,
        unit: "حسب الباقة",
      },
    ],
  },
  {
    slug: "youtube",
    name: "قسم يوتيوب",
    icon: "youtube",
    services: [
      {
        name: "مشتركين يوتيوب",
        description: "مشتركين حقيقيين لقناتك مع ضمان التعويض، مناسب لفتح متطلبات الربح.",
        price: 5,
        unit: "لكل 1000",
        popular: true,
      },
      {
        name: "مشاهدات يوتيوب",
        description: "مشاهدات آمنة ومتوافقة مع سياسات يوتيوب لأي فيديو على قناتك.",
        price: 1.5,
        unit: "لكل 1000",
      },
      {
        name: "لايكات يوتيوب",
        description: "لايكات لفيديوهاتك تحسّن ترتيبها بنتائج البحث والاقتراحات.",
        price: 1,
        unit: "لكل 1000",
      },
      {
        name: "ساعات مشاهدة يوتيوب",
        description: "ساعات مشاهدة حقيقية تساعدك بتحقيق شرط 4000 ساعة لتفعيل الربح.",
        price: 18,
        unit: "لكل 1000 ساعة",
        badge: "لتفعيل الربح",
      },
    ],
  },
  {
    slug: "facebook",
    name: "قسم فيسبوك",
    icon: "facebook",
    services: [
      {
        name: "متابعين صفحة فيسبوك",
        description: "متابعين لصفحتك أو حسابك الشخصي مع ضمان التعويض عن النقصان.",
        price: 2.2,
        unit: "لكل 1000",
        popular: true,
      },
      {
        name: "لايكات منشورات فيسبوك",
        description: "لايكات وتفاعلات (أعجبني، أحببته) لمنشوراتك وصورك.",
        price: 0.7,
        unit: "لكل 1000",
      },
      {
        name: "مشاهدات فيديو وريلز فيسبوك",
        description: "مشاهدات لمقاطعك تساعد بتفعيل نجمة الربح وزيادة الوصول.",
        price: 0.5,
        unit: "لكل 1000",
      },
      {
        name: "أعضاء مجموعات فيسبوك",
        description: "أعضاء لمجموعتك لتكبير المجتمع الخاص فيك بسرعة.",
        price: 2.5,
        unit: "لكل 1000",
      },
    ],
  },
  {
    slug: "telegram",
    name: "قسم تيليجرام",
    icon: "telegram",
    services: [
      {
        name: "أعضاء قنوات تيليجرام",
        description: "أعضاء لقناتك على تيليجرام، رشق سريع وثابت مع ضمان.",
        price: 1.8,
        unit: "لكل 1000",
        popular: true,
      },
      {
        name: "أعضاء مجموعات تيليجرام",
        description: "أعضاء لمجموعات تيليجرام العامة بجودة عالية.",
        price: 2,
        unit: "لكل 1000",
      },
      {
        name: "مشاهدات منشورات تيليجرام",
        description: "مشاهدات لآخر منشورات قناتك ترفع مصداقية القناة.",
        price: 0.3,
        unit: "لكل 1000",
      },
    ],
  },
  {
    slug: "other-platforms",
    name: "قسم سناب وإكس",
    icon: "snapchat",
    services: [
      {
        name: "متابعين سناب شات",
        description: "متابعين لحسابك على سناب شات بجودة عالية وتنفيذ سريع.",
        price: 4,
        unit: "لكل 1000",
      },
      {
        name: "مشاهدات ستوري سناب شات",
        description: "مشاهدات لستوريات سناب شات ترفع سكور الحساب وتفاعله.",
        price: 1.5,
        unit: "لكل 1000",
      },
      {
        name: "متابعين إكس (تويتر)",
        description: "متابعين لحسابك على منصة إكس مع ضمان التعويض.",
        price: 3,
        unit: "لكل 1000",
      },
      {
        name: "لايكات وإعادة نشر إكس",
        description: "تفاعل كامل لمنشوراتك على إكس: لايكات وإعادة نشر.",
        price: 2,
        unit: "لكل 1000",
      },
    ],
  },
  {
    slug: "games",
    name: "قسم شحن الألعاب",
    icon: "gamepad",
    services: [
      {
        name: "شدات ببجي موبايل 60 UC",
        description: "شحن فوري وآمن عن طريق الآيدي فقط، بدون الحاجة لمعلومات حسابك.",
        price: 1,
        unit: "60 شدة",
      },
      {
        name: "شدات ببجي موبايل 325 UC",
        description: "شحن فوري وآمن عن طريق الآيدي فقط، أشهر باقة عند اللاعبين.",
        price: 4.9,
        unit: "325 شدة",
        popular: true,
        badge: "الأكثر طلباً",
      },
      {
        name: "شدات ببجي موبايل 660 UC",
        description: "شحن فوري عن طريق الآيدي مع إثبات الشحن مباشرة.",
        price: 9.7,
        unit: "660 شدة",
      },
      {
        name: "شدات ببجي موبايل 1800 UC",
        description: "باقة كبيرة بسعر منافس، شحن خلال دقائق.",
        price: 24.5,
        unit: "1800 شدة",
      },
      {
        name: "جواهر فري فاير 110 جوهرة",
        description: "شحن جواهر فري فاير عن طريق الآيدي، فوري وآمن.",
        price: 1.2,
        unit: "110 جوهرة",
      },
      {
        name: "جواهر فري فاير 520 جوهرة",
        description: "باقة الجواهر الأشهر، شحن فوري بإثبات.",
        price: 5.5,
        unit: "520 جوهرة",
      },
      {
        name: "شحن يلا لودو",
        description: "شحن ألماس يلا لودو بكل الفئات، تواصل معنا للفئة المطلوبة.",
        price: 2,
        unit: "حسب الفئة",
      },
    ],
  },
  {
    slug: "subscriptions",
    name: "قسم الاشتراكات",
    icon: "crown",
    services: [
      {
        name: "اشتراك نتفلكس شهر كامل",
        description: "حساب نتفلكس بجودة 4K مع ضمان كامل مدة الاشتراك.",
        price: 4,
        unit: "شهر",
        popular: true,
      },
      {
        name: "اشتراك شاهد VIP",
        description: "اشتراك شاهد VIP لمتابعة المسلسلات والأفلام العربية والمباريات.",
        price: 4.5,
        unit: "شهر",
      },
      {
        name: "سبوتيفاي بريميوم",
        description: "اشتراك سبوتيفاي بريميوم على حسابك الشخصي بدون إعلانات.",
        price: 3.5,
        unit: "شهر",
      },
      {
        name: "يوتيوب بريميوم",
        description: "يوتيوب بدون إعلانات مع تشغيل بالخلفية على حسابك.",
        price: 3.5,
        unit: "شهر",
      },
      {
        name: "كانفا برو",
        description: "اشتراك كانفا برو بكامل المزايا للمصممين وصناع المحتوى.",
        price: 3,
        unit: "شهر",
      },
      {
        name: "ديسكورد نيترو",
        description: "اشتراك نيترو كامل المزايا مع ضمان طول المدة.",
        price: 4,
        unit: "شهر",
      },
    ],
  },
  {
    slug: "other-services",
    name: "قسم خدمات أخرى",
    icon: "sparkles",
    services: [
      {
        name: "توثيق حسابات ميتا (انستقرام وفيسبوك)",
        description: "اشتراك التوثيق الرسمي (العلامة الزرقاء) لحسابك عبر الطرق الرسمية.",
        price: 20,
        unit: "شهرياً",
        badge: "توثيق رسمي",
        popular: true,
      },
      {
        name: "إدارة حسابات سوشيال ميديا",
        description: "إدارة كاملة لحساباتك: محتوى، نشر، رد على الرسائل، وخطة نمو شهرية.",
        price: 50,
        unit: "شهرياً",
      },
      {
        name: "تصميم بوستات وهوية بصرية",
        description: "تصاميم احترافية لبوستاتك وستوريك مع هوية بصرية كاملة لمشروعك.",
        price: 15,
        unit: "حسب الباقة",
      },
      {
        name: "حملات إعلانية ممولة",
        description: "إطلاق وإدارة إعلانات ممولة على ميتا وتيك توك تستهدف جمهورك الصح.",
        price: 25,
        unit: "حسب الميزانية",
      },
      {
        name: "استشارة نمو حسابك",
        description: "جلسة استشارية مع مختص سوشيال ميديا لتحليل حسابك وخطة نموه.",
        price: 10,
        unit: "جلسة",
      },
    ],
  },
];

const testimonials = [
  {
    name: "أحمد خ.",
    text: "صراحة أسرع خدمة جربتها، طلبت متابعين وخلال دقائق بلش العداد يزيد. تعامل راقي وضمان حقيقي.",
    rating: 5,
    sort: 1,
  },
  {
    name: "محمد س.",
    text: "شحنت شدات ببجي أكثر من مرة، دايماً فوري وبدون أي مشاكل. أنصح فيه وبقوة.",
    rating: 5,
    sort: 2,
  },
  {
    name: "ليان ع.",
    text: "خدمة المشاهدات للريلز ممتازة ووصلت للاكسبلور فعلاً. الدعم بيرد بسرعة على أي استفسار.",
    rating: 5,
    sort: 3,
  },
  {
    name: "يوسف ن.",
    text: "اشتركت نتفلكس منهم بسعر ولا أحلى، والضمان كامل المدة. شكراً غزاوي ستور.",
    rating: 5,
    sort: 4,
  },
  {
    name: "سارة م.",
    text: "طلبت إدارة حساب متجري وصار في فرق واضح بالتفاعل والمبيعات خلال شهر واحد.",
    rating: 5,
    sort: 5,
  },
  {
    name: "عمر ح.",
    text: "أسعار منافسة وصدق بالتعامل، صرت أطلب كل خدماتي منهم. يستاهلوا كل خير.",
    rating: 4,
    sort: 6,
  },
];

const settings: Record<string, string> = {
  storeName: "غزاوي ستور",
  storeNameEn: "AL-GHAZAWE STORE",
  tagline: "نصنع حضورك الرقمي ونحول أفكارك إلى نجاح",
  whatsapp: "970599067192",
  instagram: "https://www.instagram.com/alghazawe.store",
  email: "info@alghazawe.store",
  website: "www.alghazawe.store",
  currency: "$",
  announcement: "تسليم فوري لمعظم الخدمات — دعم متواصل 24/7",
};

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
