import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const testimonials = await prisma.testimonial.findMany({ orderBy: { sort: "asc" } });
  return NextResponse.json(testimonials);
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const text = String(body.text ?? "").trim();
    if (!name || !text) return NextResponse.json({ error: "الاسم والنص مطلوبين" }, { status: 400 });
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    const testimonial = await prisma.testimonial.create({
      data: { name, text, rating, sort: Number(body.sort) || 0, active: true },
    });
    return NextResponse.json(testimonial, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذّر إنشاء الرأي" }, { status: 500 });
  }
}
