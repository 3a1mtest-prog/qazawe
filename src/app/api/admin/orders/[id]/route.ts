import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

type Params = { params: Promise<{ id: string }> };

const allowedStatuses = ["pending", "processing", "completed", "canceled"];

export async function PATCH(req: NextRequest, { params }: Params) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const status = String(body.status ?? "");
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json({ error: "حالة غير صالحة" }, { status: 400 });
    }
    const order = await prisma.order.update({ where: { id: Number(id) }, data: { status } });
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: "تعذّر تعديل الطلب" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { id } = await params;
  try {
    await prisma.order.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تعذّر حذف الطلب" }, { status: 500 });
  }
}
