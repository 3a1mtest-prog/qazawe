"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/Icons";

const faqs = [
  {
    q: "كيف بقدر أطلب خدمة من غزاوي ستور؟",
    a: "بكل بساطة: اختر القسم والخدمة اللي بدك ياها، اضغط «اطلب الآن»، عبّي التفاصيل (الكمية والرابط)، وبيتم تحويلك مباشرة لمحادثة واتساب مع فريقنا وطلبك جاهز — بنأكد الطلب وبنبلش التنفيذ.",
  },
  {
    q: "هل الخدمات آمنة على حسابي؟",
    a: "آمنة تماماً. ما بنطلب كلمة سر حسابك أبداً — كل الخدمات تنفذ عبر رابط الحساب أو المنشور أو الآيدي فقط، وبطرق متوافقة مع المنصات للحفاظ على أمان حسابك.",
  },
  {
    q: "قديش بياخد تنفيذ الطلب؟",
    a: "أغلب خدمات المتابعين والمشاهدات تبدأ خلال دقائق إلى ساعة من تأكيد الطلب. شحن الألعاب والاشتراكات بيتم غالباً بشكل فوري. الخدمات الخاصة (توثيق، إدارة حسابات) بنتفق على مدتها عند التواصل.",
  },
  {
    q: "شو طرق الدفع المتاحة؟",
    a: "بندعم عدة طرق دفع مريحة: محافظ إلكترونية، تحويل بنكي، وطرق محلية حسب بلدك — بنحدد الطريقة الأنسب إلك عند التواصل على الواتساب.",
  },
  {
    q: "في ضمان على الخدمات؟",
    a: "أكيد. معظم خدماتنا بتيجي مع ضمان تعويض عن أي نقصان حسب شروط كل خدمة، والاشتراكات مضمونة كامل مدتها. رضاك هو أولويتنا.",
  },
  {
    q: "بتخدموا كل الدول؟",
    a: "نعم، بنخدم عملاءنا بكل الوطن العربي وحول العالم. وين ما كنت، تواصل معنا عالواتساب وبنرتبلك كل شي.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-anchor relative py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-neon">الأسئلة الشائعة</span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            عندك سؤال؟ <span className="text-neon-gradient">عنا الجواب</span>
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.q} className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  id={`faq-button-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-white/5"
                >
                  <span className="font-display text-sm font-bold text-offwhite sm:text-base">{faq.q}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-neon transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && (
                  <p
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-offwhite/75"
                  >
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
