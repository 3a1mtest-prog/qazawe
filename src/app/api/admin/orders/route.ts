import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { guardAdmin } from "@/lib/adminGuard";

const PAGE_SIZE = 100;

export async function GET(req: NextRequest) {
  const denied = await guardAdmin(req);
  if (denied) return denied;

  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page")) || 1);
  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.order.count(),
  ]);

  return NextResponse.json({ orders, total, page, pageSize: PAGE_SIZE });
}
