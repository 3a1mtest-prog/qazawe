"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { categoryIcons } from "@/components/Icons";

type Category = {
  id: number;
  slug: string;
  name: string;
  icon: string;
  sort: number;
  active: boolean;
  _count?: { services: number };
};

type Service = {
  id: number;
  name: string;
  description: string;
  price: number;
  unit: string;
  badge: string;
  popular: boolean;
  active: boolean;
  sort: number;
  categoryId: number;
  category?: { name: string };
};

type Order = {
  id: number;
  serviceName: string;
  customerName: string;
  phone: string;
  link: string;
  quantity: string;
  notes: string;
  status: string;
  createdAt: string;
};

type Testimonial = {
  id: number;
  name: string;
  text: string;
  rating: number;
  sort: number;
  active: boolean;
};

const tabs = [
  { key: "orders", label: "الطلبات" },
  { key: "services", label: "الخدمات" },
  { key: "categories", label: "الأقسام" },
  { key: "testimonials", label: "آراء العملاء" },
  { key: "settings", label: "الإعدادات" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

const statusLabels: Record<string, string> = {
  pending: "قيد الانتظار",
  processing: "قيد التنفيذ",
  completed: "مكتمل",
  canceled: "ملغي",
};

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-offwhite placeholder:text-offwhite/35 focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/25";

const settingsFields: { key: string; label: string; dir?: "ltr" }[] = [
  { key: "storeName", label: "اسم المتجر (عربي)" },
  { key: "storeNameEn", label: "اسم المتجر (إنجليزي)", dir: "ltr" },
  { key: "tagline", label: "الشعار / السلوقان" },
  { key: "whatsapp", label: "رقم الواتساب (بصيغة دولية بدون +)", dir: "ltr" },
  { key: "instagram", label: "رابط الانستقرام", dir: "ltr" },
  { key: "email", label: "البريد الإلكتروني", dir: "ltr" },
  { key: "website", label: "الموقع الإلكتروني", dir: "ltr" },
  { key: "currency", label: "رمز العملة", dir: "ltr" },
  { key: "announcement", label: "شريط الإعلان أعلى الموقع (اتركه فارغاً لإخفائه)" },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState<TabKey>("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);

  const notify = useCallback((text: string) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 2500);
  }, []);

  const loadAll = useCallback(async () => {
    const [o, s, c, t, st] = await Promise.all([
      fetch("/api/admin/orders").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/admin/services").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/admin/categories").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/admin/testimonials").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/admin/settings").then((r) => (r.ok ? r.json() : {})),
    ]);
    setOrders(o);
    setServices(s);
    setCategories(c);
    setTestimonials(t);
    setSettings(st);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  async function updateOrder(id: number, status: string) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    notify("تم تحديث حالة الطلب");
  }

  async function deleteOrder(id: number) {
    if (!window.confirm("متأكد من حذف الطلب؟")) return;
    await fetch(`/api/admin/orders/${id}`, { method: "DELETE" });
    setOrders((prev) => prev.filter((o) => o.id !== id));
    notify("تم حذف الطلب");
  }

  async function saveService(e: React.FormEvent) {
    e.preventDefault();
    if (!editingService) return;
    const isNew = !editingService.id;
    const payload = {
      name: editingService.name ?? "",
      description: editingService.description ?? "",
      price: Number(editingService.price) || 0,
      unit: editingService.unit ?? "",
      badge: editingService.badge ?? "",
      popular: Boolean(editingService.popular),
      active: editingService.active === undefined ? true : Boolean(editingService.active),
      sort: Number(editingService.sort) || 0,
      categoryId: Number(editingService.categoryId) || categories[0]?.id,
    };
    const res = await fetch(
      isNew ? "/api/admin/services" : `/api/admin/services/${editingService.id}`,
      {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    if (res.ok) {
      setEditingService(null);
      await loadAll();
      notify(isNew ? "تمت إضافة الخدمة" : "تم حفظ التعديلات");
    } else {
      const data = await res.json().catch(() => ({}));
      notify(data.error ?? "حدث خطأ");
    }
  }

  async function deleteService(id: number) {
    if (!window.confirm("متأكد من حذف الخدمة؟")) return;
    await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    await loadAll();
    notify("تم حذف الخدمة");
  }

  async function addCategory() {
    const name = window.prompt("اسم القسم الجديد؟");
    if (!name?.trim()) return;
    await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), sort: categories.length }),
    });
    await loadAll();
    notify("تمت إضافة القسم");
  }

  async function updateCategory(id: number, data: Partial<Category>) {
    await fetch(`/api/admin/categories/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    await loadAll();
  }

  async function deleteCategory(id: number, count: number) {
    if (!window.confirm(count > 0 ? `القسم فيه ${count} خدمة وسيتم حذفها معه — متأكد؟` : "متأكد من حذف القسم؟"))
      return;
    await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    await loadAll();
    notify("تم حذف القسم");
  }

  async function addTestimonial() {
    const name = window.prompt("اسم العميل؟");
    if (!name?.trim()) return;
    const text = window.prompt("نص الرأي؟");
    if (!text?.trim()) return;
    await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), text: text.trim(), sort: testimonials.length }),
    });
    await loadAll();
    notify("تمت إضافة الرأي");
  }

  async function updateTestimonial(id: number, data: Partial<Testimonial>) {
    await fetch(`/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    await loadAll();
  }

  async function deleteTestimonial(id: number) {
    if (!window.confirm("متأكد من حذف الرأي؟")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await loadAll();
    notify("تم حذف الرأي");
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) notify("تم حفظ الإعدادات");
    else notify("تعذّر حفظ الإعدادات");
  }

  return (
    <main className="mx-auto min-h-dvh max-w-6xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo className="h-10 text-2xl" />
          <div>
            <h1 className="font-display text-lg font-bold text-offwhite">لوحة تحكم غزاوي ستور</h1>
            <p className="text-xs text-offwhite/55">إدارة الخدمات والطلبات والإعدادات</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="glass cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold text-offwhite/80 transition-colors hover:text-neon"
          >
            عرض المتجر
          </Link>
          <button
            type="button"
            onClick={logout}
            className="cursor-pointer rounded-xl border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-300 transition-colors hover:bg-red-400/10"
          >
            خروج
          </button>
        </div>
      </header>

      {message && (
        <p className="btn-neon fixed bottom-6 right-6 z-50 rounded-xl px-5 py-3 text-sm font-bold shadow-xl">{message}</p>
      )}

      <nav className="tabs-scroll mt-8 flex gap-2 overflow-x-auto pb-1" aria-label="أقسام لوحة التحكم">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              tab === t.key ? "btn-neon" : "glass text-offwhite/70 hover:text-neon"
            }`}
          >
            {t.label}
            {t.key === "orders" && orders.filter((o) => o.status === "pending").length > 0 && (
              <span className="mr-2 rounded-full bg-brand-950/40 px-2 py-0.5 text-xs" dir="ltr">
                {orders.filter((o) => o.status === "pending").length}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* ——— الطلبات ——— */}
      {tab === "orders" && (
        <section className="mt-6 flex flex-col gap-3">
          {orders.length === 0 && <p className="glass rounded-2xl p-6 text-center text-sm text-offwhite/60">لا يوجد طلبات بعد — أول ما يوصل طلب من الموقع بيظهر هون.</p>}
          {orders.map((order) => (
            <article key={order.id} className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-offwhite">
                    طلب <span dir="ltr">#{order.id}</span> — {order.serviceName}
                  </p>
                  <p className="mt-1 text-xs text-offwhite/55">
                    {new Date(order.createdAt).toLocaleString("ar", { dateStyle: "medium", timeStyle: "short" })}
                    {order.customerName && <> • {order.customerName}</>}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) => updateOrder(order.id, e.target.value)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold focus:outline-none ${
                      order.status === "completed"
                        ? "border-neon/40 bg-brand-700/40 text-neon"
                        : order.status === "canceled"
                          ? "border-red-400/40 bg-red-950/40 text-red-300"
                          : "border-white/15 bg-white/5 text-offwhite/80"
                    }`}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value} className="bg-brand-900 text-offwhite">
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteOrder(order.id)}
                    className="cursor-pointer rounded-xl border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-400/10"
                  >
                    حذف
                  </button>
                </div>
              </div>
              <dl className="mt-3 grid gap-2 text-xs text-offwhite/70 sm:grid-cols-2">
                {order.quantity && (
                  <div>
                    <dt className="inline font-bold text-offwhite/50">الكمية: </dt>
                    <dd className="inline">{order.quantity}</dd>
                  </div>
                )}
                {order.link && (
                  <div className="truncate">
                    <dt className="inline font-bold text-offwhite/50">الرابط: </dt>
                    <dd className="inline" dir="ltr">{order.link}</dd>
                  </div>
                )}
                {order.notes && (
                  <div className="sm:col-span-2">
                    <dt className="inline font-bold text-offwhite/50">ملاحظات: </dt>
                    <dd className="inline">{order.notes}</dd>
                  </div>
                )}
              </dl>
            </article>
          ))}
        </section>
      )}

      {/* ——— الخدمات ——— */}
      {tab === "services" && (
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-offwhite/60">{services.length} خدمة</p>
            <button
              type="button"
              onClick={() => setEditingService({ categoryId: categories[0]?.id, active: true })}
              className="btn-neon cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              + إضافة خدمة
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            {services.map((service) => (
              <article key={service.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4">
                <div className="min-w-0">
                  <p className="font-display truncate text-sm font-bold text-offwhite">
                    {service.name}
                    {!service.active && <span className="mr-2 text-xs font-normal text-red-300">(مخفية)</span>}
                  </p>
                  <p className="mt-0.5 text-xs text-offwhite/55">
                    {service.category?.name} • <span dir="ltr">{service.price}</span> {service.unit && `/ ${service.unit}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingService(service)}
                    className="glass cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold text-offwhite/80 hover:text-neon"
                  >
                    تعديل
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(service.id)}
                    className="cursor-pointer rounded-xl border border-red-400/30 px-4 py-2 text-xs font-semibold text-red-300 hover:bg-red-400/10"
                  >
                    حذف
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ——— الأقسام ——— */}
      {tab === "categories" && (
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-offwhite/60">{categories.length} قسم</p>
            <button type="button" onClick={addCategory} className="btn-neon cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold">
              + إضافة قسم
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {categories.map((cat) => (
              <article key={cat.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4">
                <input
                  defaultValue={cat.name}
                  onBlur={(e) => e.target.value.trim() !== cat.name && updateCategory(cat.id, { name: e.target.value.trim() })}
                  className="font-display min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-bold text-offwhite focus:border-neon/50 focus:outline-none"
                  aria-label={`اسم القسم ${cat.name}`}
                />
                <div className="flex items-center gap-2">
                  <select
                    value={cat.icon}
                    onChange={(e) => updateCategory(cat.id, { icon: e.target.value })}
                    className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-offwhite/80 focus:outline-none"
                    aria-label="أيقونة القسم"
                  >
                    {Object.keys(categoryIcons).map((icon) => (
                      <option key={icon} value={icon} className="bg-brand-900">
                        {icon}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs text-offwhite/50">{cat._count?.services ?? 0} خدمة</span>
                  <button
                    type="button"
                    onClick={() => updateCategory(cat.id, { active: !cat.active })}
                    className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold ${cat.active ? "glass text-neon" : "border border-white/15 text-offwhite/50"}`}
                  >
                    {cat.active ? "ظاهر" : "مخفي"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id, cat._count?.services ?? 0)}
                    className="cursor-pointer rounded-xl border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-400/10"
                  >
                    حذف
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ——— آراء العملاء ——— */}
      {tab === "testimonials" && (
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-offwhite/60">{testimonials.length} رأي</p>
            <button type="button" onClick={addTestimonial} className="btn-neon cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold">
              + إضافة رأي
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {testimonials.map((t) => (
              <article key={t.id} className="glass rounded-2xl px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-sm font-bold text-offwhite">{t.name}</p>
                  <div className="flex items-center gap-2">
                    <select
                      value={t.rating}
                      onChange={(e) => updateTestimonial(t.id, { rating: Number(e.target.value) })}
                      className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-offwhite/80 focus:outline-none"
                      aria-label="التقييم"
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r} className="bg-brand-900">
                          {r} نجوم
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => updateTestimonial(t.id, { active: !t.active })}
                      className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold ${t.active ? "glass text-neon" : "border border-white/15 text-offwhite/50"}`}
                    >
                      {t.active ? "ظاهر" : "مخفي"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTestimonial(t.id)}
                      className="cursor-pointer rounded-xl border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-400/10"
                    >
                      حذف
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-sm text-offwhite/65">{t.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ——— الإعدادات ——— */}
      {tab === "settings" && (
        <form onSubmit={saveSettings} className="glass mt-6 grid gap-4 rounded-3xl p-6 sm:grid-cols-2">
          {settingsFields.map((field) => (
            <div key={field.key} className={field.key === "announcement" ? "sm:col-span-2" : ""}>
              <label htmlFor={`setting-${field.key}`} className="mb-1.5 block text-sm font-semibold text-offwhite/80">
                {field.label}
              </label>
              <input
                id={`setting-${field.key}`}
                type="text"
                dir={field.dir}
                value={settings[field.key] ?? ""}
                onChange={(e) => setSettings((prev) => ({ ...prev, [field.key]: e.target.value }))}
                className={inputCls}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <button type="submit" className="btn-neon cursor-pointer rounded-xl px-8 py-3 text-sm font-bold">
              حفظ الإعدادات
            </button>
          </div>
        </form>
      )}

      {/* ——— نافذة تعديل/إضافة خدمة ——— */}
      {editingService && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingService(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={editingService.id ? "تعديل خدمة" : "إضافة خدمة"}
        >
          <form
            onSubmit={saveService}
            className="glass max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-brand-900/95 p-6 sm:rounded-3xl"
          >
            <h2 className="font-display text-lg font-bold text-offwhite">
              {editingService.id ? "تعديل الخدمة" : "إضافة خدمة جديدة"}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="svc-name" className="mb-1.5 block text-sm font-semibold text-offwhite/80">اسم الخدمة</label>
                <input
                  id="svc-name"
                  required
                  value={editingService.name ?? ""}
                  onChange={(e) => setEditingService((p) => ({ ...p, name: e.target.value }))}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="svc-desc" className="mb-1.5 block text-sm font-semibold text-offwhite/80">الوصف</label>
                <textarea
                  id="svc-desc"
                  rows={2}
                  value={editingService.description ?? ""}
                  onChange={(e) => setEditingService((p) => ({ ...p, description: e.target.value }))}
                  className={`${inputCls} resize-none`}
                />
              </div>
              <div>
                <label htmlFor="svc-cat" className="mb-1.5 block text-sm font-semibold text-offwhite/80">القسم</label>
                <select
                  id="svc-cat"
                  value={editingService.categoryId ?? categories[0]?.id}
                  onChange={(e) => setEditingService((p) => ({ ...p, categoryId: Number(e.target.value) }))}
                  className={`${inputCls} cursor-pointer`}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id} className="bg-brand-900">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="svc-price" className="mb-1.5 block text-sm font-semibold text-offwhite/80">السعر</label>
                <input
                  id="svc-price"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  dir="ltr"
                  value={editingService.price ?? ""}
                  onChange={(e) => setEditingService((p) => ({ ...p, price: Number(e.target.value) }))}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="svc-unit" className="mb-1.5 block text-sm font-semibold text-offwhite/80">الوحدة (مثال: لكل 1000)</label>
                <input
                  id="svc-unit"
                  value={editingService.unit ?? ""}
                  onChange={(e) => setEditingService((p) => ({ ...p, unit: e.target.value }))}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="svc-badge" className="mb-1.5 block text-sm font-semibold text-offwhite/80">شارة مميزة (اختياري)</label>
                <input
                  id="svc-badge"
                  value={editingService.badge ?? ""}
                  onChange={(e) => setEditingService((p) => ({ ...p, badge: e.target.value }))}
                  placeholder="مثال: الأكثر طلباً"
                  className={inputCls}
                />
              </div>
              <div className="flex items-center gap-5 sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-offwhite/80">
                  <input
                    type="checkbox"
                    checked={Boolean(editingService.popular)}
                    onChange={(e) => setEditingService((p) => ({ ...p, popular: e.target.checked }))}
                    className="h-4 w-4 accent-[#22ff88]"
                  />
                  خدمة مطلوبة بكثرة
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-offwhite/80">
                  <input
                    type="checkbox"
                    checked={editingService.active !== false}
                    onChange={(e) => setEditingService((p) => ({ ...p, active: e.target.checked }))}
                    className="h-4 w-4 accent-[#22ff88]"
                  />
                  ظاهرة بالمتجر
                </label>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" className="btn-neon flex-1 cursor-pointer rounded-xl px-6 py-3 text-sm font-bold">
                حفظ
              </button>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="glass cursor-pointer rounded-xl px-6 py-3 text-sm font-semibold text-offwhite/80"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
