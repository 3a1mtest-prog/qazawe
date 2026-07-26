import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";
import { readJsonCapped } from "@/lib/rateLimit";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;
    const data: Record<string, unknown> = {};

    if (body.name !== undefined) {
      const name = String(body.name).trim();
      if (!name) return NextResponse.json({ error: "اسم الخدمة مطلوب" }, { status: 400 });
      data.name = name;
    }
    if (body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price < 0) {
        return NextResponse.json({ error: "السعر غير صالح" }, { status: 400 });
      }
      data.price = price;
    }
    if (body.description !== undefined) data.description = String(body.description).trim();
    if (body.unit !== undefined) data.unit = String(body.unit).trim();
    if (body.badge !== undefined) data.badge = String(body.badge).trim();
    if (body.popular !== undefined) data.popular = Boolean(body.popular);
    if (body.active !== undefined) data.active = Boolean(body.active);
    if (body.sort !== undefined) data.sort = Number(body.sort) || 0;
    if (body.categoryId !== undefined) {
      const categoryId = Number(body.categoryId);
      if (!Number.isInteger(categoryId)) {
        return NextResponse.json({ error: "القسم غير صالح" }, { status: 400 });
      }
      data.categoryId = categoryId;
    }

    const service = await prisma.service.update({ where: { id: Number(id) }, data });
    return NextResponse.json(service);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل الخدمة" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  try {
    await prisma.service.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف الخدمة" }, { status: 500 });
  }
}
