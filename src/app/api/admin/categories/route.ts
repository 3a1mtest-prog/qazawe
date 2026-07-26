import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";
import { readJsonCapped } from "@/lib/rateLimit";

export async function GET(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const categories = await prisma.category.findMany({
    orderBy: { sort: "asc" },
    include: { _count: { select: { services: true } } },
  });
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    if (!name) return NextResponse.json({ error: "اسم القسم مطلوب" }, { status: 400 });

    const slug = String(body.slug ?? "").trim() || `cat-${Date.now().toString(36)}`;
    const category = await prisma.category.create({
      data: {
        name,
        slug,
        icon: String(body.icon ?? "sparkles").trim() || "sparkles",
        sort: Number(body.sort) || 0,
        active: body.active === undefined ? true : Boolean(body.active),
      },
    });
    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "تعذّر إنشاء القسم (تأكد أن المعرّف slug غير مكرر)" },
      { status: 500 },
    );
  }
}
