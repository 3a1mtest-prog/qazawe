import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";
import { readJsonCapped } from "@/lib/rateLimit";
import { getSettings, settingKeys } from "@/lib/settings";

export async function GET(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  return NextResponse.json(await getSettings());
}

export async function PUT(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;
    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400 });
    }

    // فقط المفاتيح المعروفة، وبطول محدود
    const entries = Object.entries(body).filter(
      ([key, value]) => settingKeys.includes(key) && typeof value === "string",
    ) as [string, string][];

    if (entries.some(([, value]) => value.length > 500)) {
      return NextResponse.json({ error: "قيمة أطول من المسموح" }, { status: 400 });
    }

    // رقم الواتساب لازم يكون أرقام فقط وبطول منطقي
    const whatsapp = entries.find(([key]) => key === "whatsapp")?.[1];
    if (whatsapp !== undefined) {
      const digits = whatsapp.replace(/[^\d]/g, "");
      if (digits.length < 8 || digits.length > 15) {
        return NextResponse.json(
          { error: "رقم الواتساب غير صالح — أدخله بالصيغة الدولية بدون +" },
          { status: 400 },
        );
      }
    }

    await prisma.$transaction(
      entries.map(([key, value]) =>
        prisma.setting.upsert({
          where: { key },
          update: { value: value.trim() },
          create: { key, value: value.trim() },
        }),
      ),
    );

    return NextResponse.json(await getSettings());
  } catch {
    return NextResponse.json({ error: "تعذّر حفظ الإعدادات" }, { status: 500 });
  }
}
