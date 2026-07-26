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
      if (!name) return NextResponse.json({ error: "الاسم مطلوب" }, { status: 400 });
      data.name = name;
    }
    if (body.text !== undefined) {
      const text = String(body.text).trim();
      if (!text) return NextResponse.json({ error: "نص الرأي مطلوب" }, { status: 400 });
      data.text = text;
    }
    if (body.rating !== undefined) data.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    if (body.sort !== undefined) data.sort = Number(body.sort) || 0;
    if (body.active !== undefined) data.active = Boolean(body.active);

    const testimonial = await prisma.testimonial.update({ where: { id: Number(id) }, data });
    return NextResponse.json(testimonial);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل الرأي" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  try {
    await prisma.testimonial.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف الرأي" }, { status: 500 });
  }
}
