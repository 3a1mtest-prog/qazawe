"use client";

import { useState } from "react";
import Logo from "@/components/Logo";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.reload();
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "كلمة السر غير صحيحة");
    } catch {
      setError("تعذّر الاتصال بالخادم");
    }
    setLoading(false);
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="glass w-full max-w-sm rounded-3xl p-8">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-16 text-4xl" />
          <h1 className="font-display mt-4 text-xl font-bold text-offwhite">لوحة تحكم غزاوي ستور</h1>
          <p className="mt-1 text-sm text-offwhite/70">أدخل كلمة السر للمتابعة</p>
        </div>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-offwhite/85">
              كلمة السر
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "login-error" : undefined}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-offwhite focus:border-neon/60 focus:outline-none focus:ring-2 focus:ring-neon/30"
            />
          </div>
          {error && (
            <p id="login-error" role="alert" className="text-sm font-semibold text-red-300">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="btn-neon min-h-12 cursor-pointer rounded-xl px-6 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "جارٍ الدخول..." : "دخول"}
          </button>
        </form>
      </div>
    </main>
  );
}
