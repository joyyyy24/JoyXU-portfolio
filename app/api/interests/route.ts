import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { fallbackInterests } from "@/lib/fallback-data";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(fallbackInterests);
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const data = await prisma.interest.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json(data);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
