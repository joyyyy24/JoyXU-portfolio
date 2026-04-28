import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { fallbackLately } from "@/lib/fallback-data";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(fallbackLately);
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const data = await prisma.lifeUpdate.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json(data);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
