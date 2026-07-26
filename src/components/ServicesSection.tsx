"use client";

import { useMemo, useRef, useState } from "react";
import type { CategoryDTO, ServiceDTO } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import { CategoryIcon, StarIcon } from "@/components/Icons";
import OrderModal from "@/components/OrderModal";

type ServicesSectionProps = {
  categories: CategoryDTO[];
  whatsappNumber: string;
  currency: string;
};

export default function ServicesSection({ categories, whatsappNumber, currency }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? 0);
  const [selected, setSelected] = useState<ServiceDTO | null>(null);
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeId) ?? categories[0],
    [categories, activeId],
  );

  if (!categories.length) return null;

  /** تنقّل بأسهم الكيبورد بين التبويبات حسب معيار WAI-ARIA (معكوس للـ RTL) */
  function onTabKeyDown(e: React.KeyboardEvent, index: number) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();

    let next = index;
    if (e.key === "ArrowLeft") next = (index + 1) % categories.length;
    else if (e.key === "ArrowRight") next = (index - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;

    const target = categories[next];
    setActiveId(target.id);
    tabRefs.current[target.id]?.focus();
  }

  return (
    <section id="services" className="section-anchor relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-neon">خدماتنا</span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            كل خدمات السوشيال ميديا <span className="text-neon-gradient">بمكان واحد</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/70 sm:text-base">
            اختر القسم، حدد الخدمة، واطلبها مباشرة عبر واتساب — التنفيذ يبدأ خلال دقائق لمعظم الخدمات.
          </p>
        </div>

        {/* تبويبات الأقسام */}
        <div
          className="tabs-scroll mt-10 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center"
          role="tablist"
          aria-label="أقسام الخدمات"
        >
          {categories.map((cat, index) => {
            const active = cat.id === activeCategory?.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`tab-${cat.slug}`}
                ref={(el) => {
                  tabRefs.current[cat.id] = el;
                }}
                aria-selected={active}
                aria-controls="services-panel"
                tabIndex={active ? 0 : -1}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                onClick={() => setActiveId(cat.id)}
                className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                  active ? "btn-neon" : "glass text-offwhite/80 hover:border-neon/40 hover:text-neon"
                }`}
              >
                <CategoryIcon name={cat.icon} className="h-4 w-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* شبكة الخدمات */}
        <div
          id="services-panel"
          role="tabpanel"
          aria-labelledby={activeCategory ? `tab-${activeCategory.slug}` : undefined}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeCategory?.services.map((service) => (
            <article key={service.id} className="glass glass-hover group relative flex flex-col rounded-3xl p-6">
              {service.badge && (
                <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-l from-neon to-brand-500 px-3 py-1 text-[11px] font-bold text-brand-950">
                  <StarIcon className="h-3 w-3" />
                  {service.badge}
                </span>
              )}

              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700/50 text-neon">
                  <CategoryIcon name={activeCategory.icon} className="h-6 w-6" />
                </span>
                {service.popular && !service.badge && (
                  <span className="rounded-full border border-neon/30 px-2.5 py-1 text-[10px] font-bold text-neon">
                    مطلوبة بكثرة
                  </span>
                )}
              </div>

              <h3 className="font-display mt-4 text-lg font-bold text-offwhite">{service.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-offwhite/70">{service.description}</p>

              <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] text-offwhite/60">يبدأ من</p>
                  <p className="font-display text-2xl font-bold text-neon">
                    <span dir="ltr">{formatPrice(service.price, currency)}</span>
                  </p>
                  {service.unit && <p className="mt-0.5 text-[11px] text-offwhite/60">{service.unit}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(service)}
                  className="btn-neon min-h-11 cursor-pointer rounded-full px-5 py-3 text-sm font-bold"
                  aria-label={`اطلب خدمة ${service.name}`}
                >
                  اطلب الآن
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <OrderModal
          service={selected}
          whatsappNumber={whatsappNumber}
          currency={currency}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
