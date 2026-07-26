import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const services = await prisma.service.findMany({
    orderBy: [{ categoryId: "asc" }, { sort: "asc" }],
    include: { category: { select: { name: true } } },
  });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const categoryId = Number(body.categoryId);
    const price = Number(body.price);
    if (!name || !Number.isInteger(categoryId) || !Number.isFinite(price)) {
      return NextResponse.json({ error: "الاسم والقسم والسعر مطلوبين" }, { status: 400 });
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
