"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
} from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import {
  FREE_SHIPPING_THRESHOLD,
  calculateIndianTotals,
  checkIndianPincode,
  formatINR,
} from "@/lib/commerce";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeCartItem } = useApp();
  const [pincode, setPincode] = useState("");
  const pinResult = checkIndianPincode(pincode);
  const totals = calculateIndianTotals(cartSubtotal);

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 md:pb-16">
        <div className="mb-8">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
            Shopping Bag
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
            Your Cart ({cart.reduce((s, c) => s + c.quantity, 0)})
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-12 text-center space-y-4">
            <ShoppingBag className="w-10 h-10 mx-auto text-neutral-400" />
            <h2 className="font-display font-bold text-xl">Your bag is empty</h2>
            <p className="text-sm text-neutral-500 max-w-sm mx-auto">
              Add heavyweight tees, hoodies, or launch the Custom Design Studio
              to build your own piece.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/shop"
                className="px-6 py-3 rounded-full border border-black/15 dark:border-white/15 text-xs font-bold"
              >
                Shop Collection
              </Link>
              <Link
                href="/studio"
                className="px-6 py-3 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-xs font-bold"
              >
                Launch Design Studio
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Items */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-4 rounded-2xl bg-[#CCFF00]/20 border border-[#CCFF00]/50 flex items-center gap-2.5 text-xs font-semibold">
                <Truck className="w-4 h-4 flex-shrink-0" />
                {totals.amountToFreeShipping > 0 ? (
                  <span>
                    Add{" "}
                    <strong className="font-mono">
                      {formatINR(totals.amountToFreeShipping)}
                    </strong>{" "}
                    more for FREE pan-India shipping (free above{" "}
                    {formatINR(FREE_SHIPPING_THRESHOLD)}).
                  </span>
                ) : (
                  <span>
                    Your order qualifies for FREE shipping across India via
                    Delhivery / BlueDart.
                  </span>
                )}
              </div>

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 flex gap-4"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#F8F9FA] dark:bg-[#1E1E1E] p-2 flex-shrink-0 flex items-center justify-center">
                    <GarmentPreview
                      type={item.type}
                      colorHex={item.color.hex}
                      customPreviewUrl={
                        item.customDesign?.frontPreviewUrl ||
                        item.customDesign?.backPreviewUrl
                      }
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm sm:text-base truncate">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item.id)}
                          className="p-1.5 text-neutral-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {item.color.name} · Size {item.size}
                      </p>
                      {item.isCustom && (
                        <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#CCFF00]/30 text-[#0D0D0D] dark:text-[#CCFF00]">
                          <Sparkles className="w-3 h-3" />
                          Custom Print Files Ready
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-black/15 dark:border-white/15 px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-mono font-bold text-base">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 space-y-5 sticky top-24">
              <h2 className="font-display font-bold text-xl">Order Summary</h2>

              {/* Pincode ETA Check */}
              <div className="space-y-2">
                <label className="text-xs font-semibold flex items-center gap-1.5 text-neutral-500">
                  <MapPin className="w-3.5 h-3.5" />
                  Check Delivery Pincode
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit pincode (e.g., 600040)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  className="w-full h-12 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-transparent font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                />
                {pinResult.valid && (
                  <p
                    className={`text-xs font-medium ${
                      pinResult.serviceable
                        ? "text-emerald-700 dark:text-[#CCFF00]"
                        : "text-red-500"
                    }`}
                  >
                    {pinResult.serviceable
                      ? `✓ Estimated delivery in ${pinResult.eta} via ${pinResult.courier}`
                      : "Sorry, this pincode is currently not serviceable."}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 text-sm border-t border-black/10 dark:border-white/10 pt-4">
                <div className="flex justify-between text-neutral-500">
                  <span>Taxable Value</span>
                  <span className="font-mono">{formatINR(totals.taxableValue)}</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>GST (12% Included)</span>
                  <span className="font-mono">{formatINR(totals.gstTotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Pan-India Shipping</span>
                  <span className="font-mono">
                    {totals.shipping === 0 ? "FREE" : formatINR(totals.shipping)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-3 border-t border-black/10 dark:border-white/10">
                  <span>Grand Total</span>
                  <span className="font-mono">{formatINR(totals.grandTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full h-12 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Proceed to Indian Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-[11px] text-center text-neutral-500">
                Supports UPI (GPay, PhonePe, Paytm), Cards, Net Banking &amp; COD
              </p>
            </div>
          </div>
        )}
      </main>

      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
