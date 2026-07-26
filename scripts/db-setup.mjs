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
  console.error(`
╭──────────────────────────────────────────────────────────────╮
│  ما في رابط قاعدة بيانات — البناء ما بيكمل بدونه              │
╰──────────────────────────────────────────────────────────────╯

المطلوب: متغير بيئة اسمه DATABASE_URL فيه رابط PostgreSQL.

على Vercel:
  1) Storage → Create Database → Postgres → اربطها بالمشروع
  2) تأكد إن المتغير ظهر بـ Settings → Environment Variables
  3) أعد النشر (Redeploy)

محلياً: خذ رابط مجاني من neon.tech أو supabase.com وحطه بملف .env

الأسماء اللي بفحصها: ${RUNTIME_URL_KEYS.join(", ")}
`);
  process.exit(1);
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
