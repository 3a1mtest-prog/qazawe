"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ServiceDTO } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import { CloseIcon, WhatsAppIcon } from "@/components/Icons";

type OrderModalProps = {
  service: ServiceDTO;
  whatsappNumber: string;
  currency: string;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function OrderModal({ service, whatsappNumber, currency, onClose }: OrderModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // حصر التنقل بالكيبورد داخل النافذة
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        ).filter((el) => el.offsetParent !== null);
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const buildMessage = useCallback(
    (orderId: number | null) => {
      const lines = [
        "مرحباً غزاوي ستور 👋",
        "حاب أطلب الخدمة التالية:",
        `▪️ الخدمة: ${service.name}`,
        quantity ? `▪️ الكمية / الباقة: ${quantity}` : "",
        link ? `▪️ الرابط أو الآيدي: ${link}` : "",
        customerName ? `▪️ الاسم: ${customerName}` : "",
        phone ? `▪️ رقم التواصل: ${phone}` : "",
        notes ? `▪️ ملاحظات: ${notes}` : "",
        orderId ? `▪️ رقم الطلب: #${orderId}` : "",
      ].filter(Boolean);
      const clean = whatsappNumber.replace(/[^\d]/g, "");
      return `https://wa.me/${clean}?text=${encodeURIComponent(lines.join("\n"))}`;
    },
    [service.name, quantity, link, customerName, phone, notes, whatsappNumber],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setFallbackUrl("");

    let orderId: number | null = null;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          serviceName: service.name,
          customerName,
          phone,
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
      // حتى لو تعذّر حفظ الطلب، منكمل التحويل لواتساب حتى ما يضيع الزبون
    }

    const url = buildMessage(orderId);

    // التحويل بنفس التاب — أضمن طريقة، ما بتنحجب من مانع النوافذ
    // على سفاري/iOS ولا داخل متصفح انستقرام وتيك توك الداخلي.
    setFallbackUrl(url);
    window.location.href = url;
    setSending(false);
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
        className="glass max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-brand-900/95 p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-neon">طلب خدمة</p>
            <h3 id="order-modal-title" className="font-display mt-1 text-xl font-bold text-offwhite">
              {service.name}
            </h3>
            <p className="mt-1 text-sm text-offwhite/70">
              <span dir="ltr">{formatPrice(service.price, currency)}</span>
              {service.unit && <span className="text-offwhite/60"> / {service.unit}</span>}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-offwhite/70 transition-colors hover:bg-white/10 hover:text-offwhite"
            aria-label="إغلاق"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="order-qty" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
              الكمية أو الباقة المطلوبة
            </label>
            <input
              id="order-qty"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="مثال: 1000 متابع"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/55 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
            />
          </div>

          <div>
            <label htmlFor="order-link" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
              رابط الحساب / المنشور أو آيدي اللعبة
            </label>
            <input
              id="order-link"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://instagram.com/username"
              dir="ltr"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm text-offwhite placeholder:text-offwhite/55 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="order-name" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
                اسمك (اختياري)
              </label>
              <input
                id="order-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="الاسم الكريم"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/55 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
              />
            </div>
            <div>
              <label htmlFor="order-phone" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
                رقم للتواصل (اختياري)
              </label>
              <input
                id="order-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+970 59 000 0000"
                dir="ltr"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm text-offwhite placeholder:text-offwhite/55 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="order-notes" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
              ملاحظات إضافية (اختياري)
            </label>
            <textarea
              id="order-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="أي تفاصيل إضافية بدك تخبرنا عنها"
              className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/55 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="btn-whatsapp mt-2 flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold disabled:cursor-wait disabled:opacity-70"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {sending ? "جارٍ تجهيز طلبك..." : "إرسال الطلب عبر واتساب"}
          </button>

          {fallbackUrl ? (
            <p className="text-center text-xs text-offwhite/70">
              ما انفتح واتساب تلقائياً؟{" "}
              <a
                href={fallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-neon underline"
              >
                اضغط هنا لفتح المحادثة
              </a>
            </p>
          ) : (
            <p className="text-center text-xs text-offwhite/60">
              بيتم تحويلك مباشرة لمحادثة واتساب مع تفاصيل طلبك جاهزة للإرسال
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
