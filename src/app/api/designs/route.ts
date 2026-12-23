import { NextResponse } from "next/server";
import { getServerStore, saveCustomDesign } from "@/lib/db";
import type { CustomDesign } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getServerStore().customDesigns);
}

export async function POST(req: Request) {
  const design = (await req.json()) as CustomDesign;
  if (!design?.id) {
    return NextResponse.json({ error: "Design id required" }, { status: 400 });
  }
  const designs = saveCustomDesign(design);
  return NextResponse.json(designs, { status: 201 });
}
