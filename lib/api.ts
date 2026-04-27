import { NextResponse } from "next/server";

export function apiErrorResponse(error: unknown) {
  console.error(error);
  return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
}
