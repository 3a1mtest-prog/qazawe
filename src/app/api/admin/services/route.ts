import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";
import { readJsonCapped } from "@/lib/rateLimit";

export async function GET(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const services = await prisma.service.findMany({
    orderBy: [{ categoryId: "asc" }, { sort: "asc" }],
    include: { category: { select: { name: true } } },
  });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const categoryId = Number(body.categoryId);
    const price = Number(body.price);
    if (!name || !Number.isInteger(categoryId) || !Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { error: "يرجى تعبئة الاسم والقسم والسعر بشكل صحيح" },
        { status: 400 },
      );
    }
    const service = await prisma.service.create({
      data: {
        name,
        categoryId,
        price,
        description: String(body.description ?? "").trim(),
        unit: String(body.unit ?? "").trim(),
        badge: String(body.badge ?? "").trim(),
        popular: Boolean(body.popular),
        active: body.active === undefined ? true : Boolean(body.active),
        sort: Number(body.sort) || 0,
      },
    });
    return NextResponse.json(service, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذّر إنشاء الخدمة" }, { status: 500 });
  }
}
