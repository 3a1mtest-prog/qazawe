#!/usr/bin/env node
/**
 * تهيئة قاعدة البيانات قبل البناء:
 *  1) يلاقي رابط قاعدة البيانات مهما كان اسم المتغير (Vercel/Neon/Supabase
 *     بيسمّوه بأسماء مختلفة)، وبيصدّره كـ DATABASE_URL لـ Prisma
 *  2) ينشئ الجداول (migrate deploy)
 *  3) يعبّي البيانات الأولية (seed) — آمن التكرار، ما بيكرر ولا بيكسر البناء
 *
 * لو ما في رابط قاعدة بيانات، يطبع رسالة واضحة تشرح شو ناقص بدل خطأ غامض.
 */
import { execSync } from "node:child_process";

// أسماء المتغيرات المحتملة بالترتيب — أول واحد موجود هو اللي منستخدمه.
// ملاحظة: منفضّل الرابط المباشر (unpooled) للترحيلات لأن بعض مزودي
// الاتصال المجمّع (PgBouncer) ما بيدعموا أوامر تعديل الجداول بشكل موثوق.
const MIGRATION_URL_KEYS = [
  "DIRECT_DATABASE_URL",
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL_NON_POOLING",
  "DATABASE_URL",
  "POSTGRES_PRISMA_URL",
  "POSTGRES_URL",
];

const RUNTIME_URL_KEYS = [
  "DATABASE_URL",
  "POSTGRES_PRISMA_URL",
  "POSTGRES_URL",
  "DATABASE_URL_UNPOOLED",
];

function pick(keys) {
  for (const key of keys) {
    const value = process.env[key];
    if (value && value.trim()) return { key, value: value.trim() };
  }
  return null;
}

const runtime = pick(RUNTIME_URL_KEYS);
const migration = pick(MIGRATION_URL_KEYS);

if (!runtime || !migration) {
  // ما منوقف البناء: المتجر بيشتغل بالكتالوج المدمج وزر الواتساب يعمل.
  // اللي بيتعطّل هو حفظ الطلبات ولوحة التحكم — وهاد مكتوب صريح بصفحة /admin.
  console.warn(`
╭──────────────────────────────────────────────────────────────╮
│  تنبيه: ما في رابط قاعدة بيانات                               │
╰──────────────────────────────────────────────────────────────╯

الموقع رح ينشر ويشتغل بالكتالوج المدمج (الخدمات تظهر وزر الواتساب يعمل)،
بس حفظ الطلبات ولوحة التحكم /admin رح يكونوا معطّلين.

لتفعيلهم:
  1) أنشئ قاعدة بيانات PostgreSQL
     • Vercel: تبويب Storage → Create Database → اربطها بالمشروع
     • أو مجاناً: neon.tech / supabase.com
  2) أضف رابطها كمتغير DATABASE_URL — ومهم: فعّله لكل البيئات
     (Production و Preview و Development). نشر أي فرع غير الفرع
     الرئيسي بيُحسب Preview، فمتغير محدود على Production بس ما بيوصله.
  3) أعد النشر — الجداول والخدمات بتتعبّى تلقائياً

الأسماء اللي بفحصها: ${RUNTIME_URL_KEYS.join(", ")}
`);
  process.exit(0);
}

function run(label, command, env, { tolerate = false } = {}) {
  console.log(`\n▸ ${label}`);
  try {
    execSync(command, { stdio: "inherit", env: { ...process.env, ...env } });
    return true;
  } catch (error) {
    if (tolerate) {
      console.warn(`  ⚠ ${label} — تم التجاوز: ${error.message}`);
      return false;
    }
    console.error(`  ✖ ${label} — فشل`);
    throw error;
  }
}

console.log(`استخدام ${migration.key} للترحيلات، و${runtime.key} للتشغيل.`);

run("إنشاء جداول قاعدة البيانات", "npx prisma migrate deploy", {
  DATABASE_URL: migration.value,
});

// التعبئة آمنة التكرار: لو الداتا موجودة بتتجاهل. وما بنكسر البناء لو فشلت.
run("تعبئة الخدمات والبيانات الأولية", "npx prisma db seed", {
  DATABASE_URL: migration.value,
}, { tolerate: true });

console.log("\n✓ قاعدة البيانات جاهزة\n");
