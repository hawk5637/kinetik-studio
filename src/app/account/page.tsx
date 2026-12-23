"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Package,
  Printer,
  RotateCcw,
  Sparkles,
  Truck,
} from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import { formatINR } from "@/lib/commerce";
import type { OrderStatus } from "@/lib/types";

const STATUS_STYLE: Record<OrderStatus, string> = {
  Pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
  "In Printing":
    "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",
  "Quality Check":
    "bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-300",
  Packaged:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
  Shipped:
    "bg-[#CCFF00] text-[#111111]",
};

const PIPELINE: { status: OrderStatus; icon: React.ElementType }[] = [
  { status: "Pending", icon: Clock },
  { status: "In Printing", icon: Printer },
  { status: "Quality Check", icon: CheckCircle2 },
  { status: "Packaged", icon: Package },
  { status: "Shipped", icon: Truck },
];

export default function AccountPage() {
  const {
    currentUser,
    setAuthModalOpen,
    orders,
    customDesigns,
    addCustomDesignToCart,
  } = useApp();
  const [tab, setTab] = useState<"orders" | "designs">("orders");

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              Customer Portal
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
              {currentUser ? currentUser.name : "Your Account"}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              {currentUser
                ? `${currentUser.email} · Live production status updates synced with our print floor.`
                : "Viewing demo customer orders & saved designs. Sign in to manage your personal profile."}
            </p>
          </div>
          {!currentUser && (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-xs font-bold self-start"
            >
              Sign In / Switch Account
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="inline-flex p-1 rounded-full bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
              tab === "orders"
                ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                : "text-neutral-600 dark:text-neutral-400"
            }`}
          >
            Order History ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("designs")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
              tab === "designs"
                ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                : "text-neutral-600 dark:text-neutral-400"
            }`}
          >
            My Saved Designs ({customDesigns.length})
          </button>
        </div>

        {tab === "orders" ? (
          <div className="space-y-5">
            {orders.map((order) => {
              const currentIdx = PIPELINE.findIndex(
                (p) => p.status === order.status
              );
              return (
                <div
                  key={order.id}
                  className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-base">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLE[order.status]}`}
                      >
                        {order.status}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-black/10 dark:border-white/10">
                        {order.orderType}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-lg">
                        {formatINR(order.totalAmount)}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        {order.paymentMethod ? order.paymentMethod.toUpperCase() : "UPI"} ·{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>

                  {/* Live Production Pipeline */}
                  <div className="grid grid-cols-5 gap-2">
                    {PIPELINE.map((step, i) => {
                      const Icon = step.icon;
                      const done = i <= currentIdx;
                      return (
                        <div key={step.status} className="space-y-1.5">
                          <div
                            className={`h-1.5 rounded-full transition-colors ${
                              done
                                ? "bg-[#111111] dark:bg-[#CCFF00]"
                                : "bg-black/10 dark:bg-white/10"
                            }`}
                          />
                          <div
                            className={`flex items-center gap-1 text-[10px] font-semibold ${
                              done
                                ? "text-[#111111] dark:text-[#CCFF00]"
                                : "text-neutral-400"
                            }`}
                          >
                            <Icon className="w-3 h-3 hidden sm:inline" />
                            <span className="truncate">{step.status}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {order.trackingNumber && (
                    <p className="text-xs font-mono bg-[#F8F9FA] dark:bg-[#1D1D1D] px-3.5 py-2 rounded-xl inline-block">
                      Tracking: <strong>{order.trackingNumber}</strong>
                    </p>
                  )}

                  {/* Line items */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-2xl bg-[#F8F9FA] dark:bg-[#1A1A1A] flex items-center gap-3"
                      >
                        <div className="w-16 h-16 rounded-xl bg-white dark:bg-[#222] p-1 flex-shrink-0">
                          <GarmentPreview
                            type={item.type}
                            colorHex={item.color.hex}
                            customPreviewUrl={
                              item.customDesign?.frontPreviewUrl ||
                              item.customDesign?.backPreviewUrl
                            }
                          />
                        </div>
                        <div className="min-w-0 text-xs space-y-0.5">
                          <p className="font-semibold truncate">{item.title}</p>
                          <p className="text-neutral-500">
                            {item.color.name} · {item.size} · Qty{" "}
                            {item.quantity}
                          </p>
                          <p className="font-mono font-bold">
                            {formatINR(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customDesigns.map((design) => (
              <div
                key={design.id}
                className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="aspect-square rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-2 relative">
                      <span className="absolute top-2 left-2 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-black/70 text-white">
                        Front
                      </span>
                      <GarmentPreview
                        type={design.garmentType}
                        colorHex={design.garmentColor.hex}
                        side="front"
                        customPreviewUrl={design.frontPreviewUrl}
                      />
                    </div>
                    <div className="aspect-square rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-2 relative">
                      <span className="absolute top-2 left-2 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-black/70 text-white">
                        Back
                      </span>
                      <GarmentPreview
                        type={design.garmentType}
                        colorHex={design.garmentColor.hex}
                        side="back"
                        customPreviewUrl={design.backPreviewUrl}
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-base">{design.name}</h3>
                      <span className="font-mono font-bold text-sm">
                        {formatINR(design.unitPrice)}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {design.garmentColor.name} · Size {design.size} ·{" "}
                      {design.rawAssets.length} layer asset(s)
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => addCustomDesignToCart(design, 1)}
                    className="flex-1 py-2.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Re-Order
                  </button>
                  <Link
                    href={`/studio?designId=${design.id}`}
                    className="px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 text-xs font-bold flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
