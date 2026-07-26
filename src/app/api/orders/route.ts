import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const serviceName = String(body.serviceName ?? "").slice(0, 200).trim();
    if (!serviceName) {
      return NextResponse.json({ error: "اسم الخدمة مطلوب" }, { status: 400 });
    }

    const serviceId = Number(body.serviceId);
    const service = Number.isInteger(serviceId)
      ? await prisma.service.findUnique({ where: { id: serviceId } })
      : null;

    const order = await prisma.order.create({
      data: {
        serviceId: service?.id ?? null,
        serviceName: service?.name ?? serviceName,
        customerName: String(body.customerName ?? "").slice(0, 120).trim(),
        phone: String(body.phone ?? "").slice(0, 40).trim(),
        link: String(body.link ?? "").slice(0, 500).trim(),
        quantity: String(body.quantity ?? "").slice(0, 120).trim(),
        notes: String(body.notes ?? "").slice(0, 1000).trim(),
      },
    });

    return NextResponse.json({ id: order.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذّر حفظ الطلب" }, { status: 500 });
  }
}
