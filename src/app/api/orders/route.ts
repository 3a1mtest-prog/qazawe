import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { databaseConfigured } from "@/lib/store";
import { bodyTooLarge, clientIp, rateLimit, readJsonCapped } from "@/lib/rateLimit";

/** 6 طلبات لكل 5 دقائق لكل IP — يمنع رشق الطلبات الوهمية */
const ORDER_LIMIT = 6;
const ORDER_WINDOW_MS = 5 * 60 * 1000;

export async function POST(req: NextRequest) {
  if (bodyTooLarge(req)) {
    return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
  }

  const limit = rateLimit(`order:${clientIp(req)}`, ORDER_LIMIT, ORDER_WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "طلبات كثيرة جداً — تواصل معنا مباشرة على واتساب" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;

    const serviceName = String(body.serviceName ?? "").slice(0, 200).trim();
    if (!serviceName) {
      return NextResponse.json({ error: "اسم الخدمة مطلوب" }, { status: 400 });
    }

    // بدون قاعدة بيانات ما منقدر نحفظ الطلب، بس منخلي الزبون يكمل على
    // واتساب بدل ما يشوف خطأ — الطلب بيوصل، بس ما بينسجل بلوحة التحكم.
    if (!databaseConfigured()) {
      return NextResponse.json({ id: null, saved: false }, { status: 202 });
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

    return NextResponse.json({ id: order.id, saved: true }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "BODY_TOO_LARGE") {
      return NextResponse.json({ error: "الطلب كبير جداً" }, { status: 413 });
    }
    console.error("[orders] تعذّر حفظ الطلب:", error);
    return NextResponse.json({ error: "تعذّر حفظ الطلب" }, { status: 500 });
  }
}
