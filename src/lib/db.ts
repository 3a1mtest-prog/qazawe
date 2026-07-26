import { PrismaClient } from "@prisma/client";

/**
 * مزودو الاستضافة بيسمّوا رابط قاعدة البيانات بأسماء مختلفة
 * (Vercel Postgres، Neon، Supabase...). منلاقي أول واحد موجود
 * ومنعطيه لـ Prisma حتى ما يفشل التشغيل بسبب اختلاف الاسم فقط.
 */
function resolveDatabaseUrl(): string | undefined {
  const keys = ["DATABASE_URL", "POSTGRES_PRISMA_URL", "POSTGRES_URL", "DATABASE_URL_UNPOOLED"];
  for (const key of keys) {
    const value = process.env[key];
    if (value && value.trim()) return value.trim();
  }
  return undefined;
}

function createClient(): PrismaClient {
  const url = resolveDatabaseUrl();
  return url ? new PrismaClient({ datasources: { db: { url } } }) : new PrismaClient();
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
