import { NextResponse } from "next/server";
import { halls } from "@/constants/halls";

export async function GET() {
  const featuredHalls = halls.filter((hall) => hall.featured);
  return NextResponse.json(featuredHalls);
}
