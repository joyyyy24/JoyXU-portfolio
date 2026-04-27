import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const data = await prisma.profile.findFirst();
    return NextResponse.json(data);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
