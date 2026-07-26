"use client";

import { useMemo, useState } from "react";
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

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeId) ?? categories[0],
    [categories, activeId],
  );

  if (!categories.length) return null;

  return (
    <section id="services" className="section-anchor relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-neon">خدماتنا</span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            كل خدمات السوشيال ميديا <span className="text-neon-gradient">بمكان واحد</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/65 sm:text-base">
            اختر القسم، حدد الخدمة، واطلبها مباشرة عبر واتساب — التنفيذ يبدأ خلال دقائق لمعظم الخدمات.
          </p>
        </div>

        {/* تبويبات الأقسام */}
        <div
          className="tabs-scroll mt-10 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center"
          role="tablist"
          aria-label="أقسام الخدمات"
        >
          {categories.map((cat) => {
            const active = cat.id === activeCategory?.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="services-panel"
                onClick={() => setActiveId(cat.id)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "btn-neon"
                    : "glass text-offwhite/75 hover:border-neon/40 hover:text-neon"
                }`}
              >
                <CategoryIcon name={cat.icon} className="h-4 w-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* شبكة الخدمات */}
        <div id="services-panel" role="tabpanel" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory?.services.map((service) => (
            <article
              key={service.id}
              className="glass glass-hover group relative flex flex-col rounded-3xl p-6"
            >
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
              <p className="mt-2 flex-1 text-sm leading-relaxed text-offwhite/60">{service.description}</p>

              <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] text-offwhite/50">يبدأ من</p>
                  <p className="font-display text-2xl font-bold text-neon" dir="ltr">
                    {formatPrice(service.price, currency)}
                  </p>
                  {service.unit && <p className="mt-0.5 text-[11px] text-offwhite/50">{service.unit}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(service)}
                  className="btn-neon cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold"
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
