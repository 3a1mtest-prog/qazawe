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

    // الاسم والمعرّف ما بيقبلوا قيمة فاضية — بتخرّب عرض القسم بالمتجر
    if (body.name !== undefined) {
      const name = String(body.name).trim();
      if (!name) return NextResponse.json({ error: "اسم القسم مطلوب" }, { status: 400 });
      data.name = name;
    }
    if (body.slug !== undefined) {
      const slug = String(body.slug).trim();
      if (!slug) return NextResponse.json({ error: "معرّف القسم مطلوب" }, { status: 400 });
      data.slug = slug;
    }
    if (body.icon !== undefined) data.icon = String(body.icon).trim() || "sparkles";
    if (body.sort !== undefined) data.sort = Number(body.sort) || 0;
    if (body.active !== undefined) data.active = Boolean(body.active);

    const category = await prisma.category.update({ where: { id: Number(id) }, data });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل القسم" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  try {
    await prisma.category.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف القسم" }, { status: 500 });
  }
}
