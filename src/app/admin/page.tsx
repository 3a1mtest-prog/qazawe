import type { Metadata } from "next";
import { isAdmin, isAdminConfigured } from "@/lib/adminAuth";
import { databaseConfigured } from "@/lib/store";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "لوحة التحكم | غزاوي ستور",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!databaseConfigured()) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-4">
        <div className="glass max-w-lg rounded-3xl p-8 text-center">
          <h1 className="font-display text-xl font-bold text-offwhite">
            قاعدة البيانات غير مربوطة
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-offwhite/75">
            المتجر شغال ويعرض الخدمات، وزر الواتساب يعمل — بس لوحة التحكم وحفظ
            الطلبات بحاجة قاعدة بيانات PostgreSQL.
          </p>
          <ol className="mt-5 flex flex-col gap-2 text-start text-sm text-offwhite/80">
            <li>
              <span className="font-bold text-neon">١.</span> أنشئ قاعدة بيانات PostgreSQL
              (Vercel Storage، أو مجاناً من neon.tech)
            </li>
            <li>
              <span className="font-bold text-neon">٢.</span> أضف رابطها كمتغير بيئة اسمه{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-neon">DATABASE_URL</code>{" "}
              لكل البيئات (Production و Preview)
            </li>
            <li>
              <span className="font-bold text-neon">٣.</span> أعد النشر — الجداول والخدمات
              بتتعبّى تلقائياً
            </li>
          </ol>
        </div>
      </main>
    );
  }

  if (!isAdminConfigured()) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-4">
        <div className="glass max-w-md rounded-3xl p-8 text-center">
          <h1 className="font-display text-xl font-bold text-offwhite">لوحة التحكم غير مهيّأة</h1>
          <p className="mt-3 text-sm leading-relaxed text-offwhite/75">
            عيّن المتغير <code className="rounded bg-white/10 px-1.5 py-0.5 text-neon">ADMIN_PASSWORD</code> في
            ملف <code className="rounded bg-white/10 px-1.5 py-0.5 text-neon">.env</code> بكلمة سر قوية
            (10 أحرف على الأقل)، بعدها أعد تشغيل الموقع.
          </p>
        </div>
      </main>
    );
  }

  const authed = await isAdmin();
  return authed ? <AdminDashboard /> : <AdminLogin />;
}
