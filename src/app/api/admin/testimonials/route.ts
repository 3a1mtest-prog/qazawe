import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";
import { readJsonCapped } from "@/lib/rateLimit";

export async function GET(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const testimonials = await prisma.testimonial.findMany({ orderBy: { sort: "asc" } });
  return NextResponse.json(testimonials);
}

export async function POST(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  try {
    const body = (await readJsonCapped(req)) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const text = String(body.text ?? "").trim();
    if (!name || !text) {
      return NextResponse.json({ error: "الاسم والنص مطلوبان" }, { status: 400 });
    }
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    const testimonial = await prisma.testimonial.create({
      data: { name, text, rating, sort: Number(body.sort) || 0, active: true },
    });
    return NextResponse.json(testimonial, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذّر إضافة الرأي" }, { status: 500 });
  }
}
