import { NextResponse } from "next/server";
import { getServerStore, resetServerStore } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getServerStore());
}

export async function POST() {
  return NextResponse.json(resetServerStore());
}
