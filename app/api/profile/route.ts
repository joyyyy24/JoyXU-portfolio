import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { fallbackProfile } from "@/lib/fallback-data";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(fallbackProfile);
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const data = await prisma.profile.findFirst();
    return NextResponse.json(data);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
