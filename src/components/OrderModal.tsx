"use client";

import { useEffect, useRef, useState } from "react";
import type { ServiceDTO } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import { CloseIcon, WhatsAppIcon } from "@/components/Icons";

type OrderModalProps = {
  service: ServiceDTO;
  whatsappNumber: string;
  currency: string;
  onClose: () => void;
};

export default function OrderModal({ service, whatsappNumber, currency, onClose }: OrderModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("input")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);

    let orderId: number | null = null;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          serviceName: service.name,
          customerName,
          link,
          quantity,
          notes,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        orderId = data.id ?? null;
      }
    } catch {
      // حتى لو تعذّر حفظ الطلب، نكمل التحويل إلى واتساب
    }

    const lines = [
      "مرحباً غزاوي ستور 👋",
      "حاب أطلب الخدمة التالية:",
      `▪️ الخدمة: ${service.name}`,
      quantity ? `▪️ الكمية / الباقة: ${quantity}` : "",
      link ? `▪️ الرابط أو الآيدي: ${link}` : "",
      customerName ? `▪️ الاسم: ${customerName}` : "",
      notes ? `▪️ ملاحظات: ${notes}` : "",
      orderId ? `▪️ رقم الطلب: #${orderId}` : "",
    ].filter(Boolean);

    const clean = whatsappNumber.replace(/[^\d]/g, "");
    window.open(`https://wa.me/${clean}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSending(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div
        ref={dialogRef}
        className="glass w-full max-w-lg rounded-t-3xl bg-brand-900/95 p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-neon">طلب خدمة</p>
            <h3 id="order-modal-title" className="font-display mt-1 text-xl font-bold text-offwhite">
              {service.name}
            </h3>
            <p className="mt-1 text-sm text-offwhite/60" dir="ltr">
              {formatPrice(service.price, currency)}
              {service.unit && <span className="text-offwhite/45"> / {service.unit}</span>}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl p-2 text-offwhite/60 transition-colors hover:bg-white/10 hover:text-offwhite"
            aria-label="إغلاق"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="order-qty" className="mb-1.5 block text-sm font-semibold text-offwhite/80">
              الكمية أو الباقة المطلوبة
            </label>
            <input
              id="order-qty"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="مثال: 1000 متابع"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/35 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/25"
            />
          </div>

          <div>
            <label htmlFor="order-link" className="mb-1.5 block text-sm font-semibold text-offwhite/80">
              رابط الحساب / المنشور أو الآيدي
            </label>
            <input
              id="order-link"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="مثال: https://instagram.com/username أو آيدي اللعبة"
              dir="ltr"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-offwhite placeholder:text-right placeholder:text-offwhite/35 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/25"
            />
          </div>

          <div>
            <label htmlFor="order-name" className="mb-1.5 block text-sm font-semibold text-offwhite/80">
              اسمك (اختياري)
            </label>
            <input
              id="order-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="الاسم الكريم"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/35 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/25"
            />
          </div>

          <div>
            <label htmlFor="order-notes" className="mb-1.5 block text-sm font-semibold text-offwhite/80">
              ملاحظات إضافية (اختياري)
            </label>
            <textarea
              id="order-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="أي تفاصيل إضافية بدك تخبرنا عنها"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/35 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/25"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="btn-whatsapp mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold disabled:cursor-wait disabled:opacity-70"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {sending ? "جارٍ تجهيز طلبك..." : "إرسال الطلب عبر واتساب"}
          </button>
          <p className="text-center text-[11px] text-offwhite/45">
            بيتم تحويلك مباشرة لمحادثة واتساب مع تفاصيل طلبك جاهزة للإرسال
          </p>
        </form>
      </div>
    </div>
  );
}
