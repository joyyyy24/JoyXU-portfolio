import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { fallbackSocials } from "@/lib/fallback-data";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(fallbackSocials);
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const data = await prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json(data);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
