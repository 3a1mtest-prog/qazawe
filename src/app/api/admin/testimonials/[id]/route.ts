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
    if (body.text !== undefined) data.text = String(body.text).trim();
    if (body.rating !== undefined) data.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    if (body.sort !== undefined) data.sort = Number(body.sort) || 0;
    if (body.active !== undefined) data.active = Boolean(body.active);
    const testimonial = await prisma.testimonial.update({ where: { id: Number(id) }, data });
    return NextResponse.json(testimonial);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل الرأي" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { id } = await params;
  try {
    await prisma.testimonial.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف الرأي" }, { status: 500 });
  }
}
