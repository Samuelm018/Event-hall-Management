import { NextResponse } from "next/server";
import { halls } from "@/constants/halls";

export async function GET() {
  return NextResponse.json(halls);
}
