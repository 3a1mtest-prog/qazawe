import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const data: Record<string, unknown> = {};
    if (body.name !== undefined) data.name = String(body.name).trim();
    if (body.description !== undefined) data.description = String(body.description).trim();
    if (body.price !== undefined) data.price = Number(body.price);
    if (body.unit !== undefined) data.unit = String(body.unit).trim();
    if (body.badge !== undefined) data.badge = String(body.badge).trim();
    if (body.popular !== undefined) data.popular = Boolean(body.popular);
    if (body.active !== undefined) data.active = Boolean(body.active);
    if (body.sort !== undefined) data.sort = Number(body.sort) || 0;
    if (body.categoryId !== undefined) data.categoryId = Number(body.categoryId);
    const service = await prisma.service.update({ where: { id: Number(id) }, data });
    return NextResponse.json(service);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل الخدمة" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { id } = await params;
  try {
    await prisma.service.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف الخدمة" }, { status: 500 });
  }
}
