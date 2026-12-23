"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import {
  FREE_SHIPPING_THRESHOLD,
  calculateIndianTotals,
  formatINR,
} from "@/lib/commerce";

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQuantity,
    removeCartItem,
  } = useApp();

  const totals = calculateIndianTotals(cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex justify-end bg-black/50 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="w-full max-w-md h-full bg-white dark:bg-[#111111] border-l border-black/10 dark:border-white/10 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="font-display font-bold text-lg">Your Bag</h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-[#CCFF00] text-[#0D0D0D]">
                  {cart.reduce((s, c) => s + c.quantity, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="px-6 py-3 bg-[#F8F9FA] dark:bg-[#171717] border-b border-black/8 dark:border-white/8 space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Truck className="w-3.5 h-3.5 text-emerald-600 dark:text-[#CCFF00]" />
                  {totals.amountToFreeShipping > 0 ? (
                    <span>
                      Add{" "}
                      <strong className="font-mono">
                        {formatINR(totals.amountToFreeShipping)}
                      </strong>{" "}
                      more for <strong>FREE shipping</strong> across India
                    </span>
                  ) : (
                    <span className="text-emerald-700 dark:text-[#CCFF00] font-semibold">
                      Unlocked FREE pan-India shipping via Delhivery / BlueDart
                    </span>
                  )}
                </div>
                <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 28 }}
                    className="h-full bg-[#0D0D0D] dark:bg-[#CCFF00] rounded-full"
                  />
                </div>
              </div>
            )}

            {/* Body */}
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] dark:bg-[#1B1B1B] flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7 text-neutral-400" />
                </div>
                <div>
                  <p className="font-semibold">Your bag is empty</p>
                  <p className="text-sm text-neutral-500 mt-1">
                    Explore oversized tees & hoodies starting at{" "}
                    <span className="font-mono font-semibold">₹499</span> or
                    design your own piece live.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    router.push("/studio");
                  }}
                  className="px-5 py-3 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-xs tracking-wide"
                >
                  Launch Design Studio
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3.5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-black/10 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#171717] flex gap-3.5"
                    >
                      <div className="w-20 h-20 rounded-xl bg-white dark:bg-[#222] p-1.5 flex-shrink-0 flex items-center justify-center border border-black/5 dark:border-white/5">
                        <GarmentPreview
                          type={item.type}
                          colorHex={item.color.hex}
                          customPreviewUrl={
                            item.customDesign?.frontPreviewUrl ||
                            item.customDesign?.backPreviewUrl
                          }
                          alt={item.title}
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-sm leading-snug truncate">
                              {item.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeCartItem(item.id)}
                              className="text-neutral-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-neutral-500">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-black/20"
                              style={{ backgroundColor: item.color.hex }}
                            />
                            <span>{item.color.name}</span>
                            <span>·</span>
                            <span>Size {item.size}</span>
                          </div>
                          {item.isCustom && (
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#CCFF00]/25 text-[#0D0D0D] dark:text-[#CCFF00]">
                              <Sparkles className="w-2.5 h-2.5" />
                              Print-ready assets attached
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-2.5">
                          <div className="flex items-center gap-1 rounded-full border border-black/15 dark:border-white/15 px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-mono font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="font-mono font-bold text-sm">
                            {formatINR(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-black/10 dark:border-white/10 space-y-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-neutral-500">
                      <span>Subtotal (incl. 12% GST)</span>
                      <span className="font-mono font-semibold text-[#0D0D0D] dark:text-white">
                        {formatINR(totals.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>Estimated GST (12%)</span>
                      <span className="font-mono">{formatINR(totals.gstTotal)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>Shipping</span>
                      <span className="font-mono">
                        {totals.shipping === 0
                          ? "FREE"
                          : formatINR(totals.shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-base pt-2 border-t border-black/10 dark:border-white/10">
                      <span>Total</span>
                      <span className="font-mono">
                        {formatINR(totals.grandTotal)}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/cart"
                      onClick={() => setCartOpen(false)}
                      className="py-3.5 rounded-full border border-black/15 dark:border-white/15 font-bold text-xs text-center hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      View Bag
                    </Link>
                    <Link
                      href="/checkout"
                      onClick={() => setCartOpen(false)}
                      className="py-3.5 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      Checkout
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
