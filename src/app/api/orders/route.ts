import { NextResponse } from "next/server";
import { createOrder, getServerStore, updateOrderStatus } from "@/lib/db";
import type { Order, OrderStatus } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getServerStore().orders);
}

export async function POST(req: Request) {
  const order = (await req.json()) as Order;
  if (!order?.id) {
    return NextResponse.json({ error: "Order id required" }, { status: 400 });
  }
  const orders = createOrder(order);
  return NextResponse.json(orders, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = (await req.json()) as {
    orderId: string;
    status: OrderStatus;
    trackingNumber?: string;
  };
  if (!body?.orderId || !body?.status) {
    return NextResponse.json(
      { error: "orderId and status required" },
      { status: 400 }
    );
  }
  const updated = updateOrderStatus(
    body.orderId,
    body.status,
    body.trackingNumber
  );
  if (!updated) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}
