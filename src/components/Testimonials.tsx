import type { TestimonialDTO } from "@/lib/types";
import { StarIcon } from "@/components/Icons";

type TestimonialsProps = {
  testimonials: TestimonialDTO[];
};

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="section-anchor relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-neon">آراء الزبائن</span>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            عملاؤنا هم <span className="text-neon-gradient">سر نجاحنا</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/65 sm:text-base">
            آلاف العملاء وثقوا فينا — هاي شهاداتهم عن تجربتهم مع غزاوي ستور.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="glass glass-hover flex flex-col rounded-3xl p-6">
              <div className="flex gap-1" aria-label={`تقييم ${t.rating} من 5 نجوم`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${i < t.rating ? "text-neon" : "text-white/15"}`}
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-offwhite/75">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-brand-700/60 text-sm font-bold text-mint">
                  {t.name.charAt(0)}
                </span>
                <span className="text-sm font-semibold text-offwhite/85">{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
