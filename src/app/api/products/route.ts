import { NextResponse } from "next/server";
import { addOrUpdateProduct, getServerStore } from "@/lib/db";
import type { Product } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getServerStore().products);
}

export async function POST(req: Request) {
  const product = (await req.json()) as Product;
  if (!product?.title) {
    return NextResponse.json({ error: "Invalid product" }, { status: 400 });
  }
  const products = addOrUpdateProduct(product);
  return NextResponse.json(products, { status: 201 });
}

export async function PATCH(req: Request) {
  const product = (await req.json()) as Product;
  if (!product?.id) {
    return NextResponse.json({ error: "Product id required" }, { status: 400 });
  }
  const products = addOrUpdateProduct(product);
  return NextResponse.json(products);
}
