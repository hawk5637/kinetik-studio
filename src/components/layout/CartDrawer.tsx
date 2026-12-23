"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { GarmentPreview } from "@/components/ui/GarmentPreview";

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQuantity,
    removeCartItem,
    placeOrder,
    currentUser,
  } = useApp();

  const [checkoutStep, setCheckoutStep] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? "Maya Lin");
  const [email, setEmail] = useState(
    currentUser?.email ?? "maya@customer.demo"
  );
  const [address, setAddress] = useState(
    "742 Arts District Way, Apt 4B, Los Angeles, CA 90013"
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!cartOpen) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !address.trim()) return;
    setSubmitting(true);
    await placeOrder({
      customerName: name,
      customerEmail: email,
      shippingAddress: address,
      notes,
    });
    setSubmitting(false);
    setCheckoutStep(false);
    router.push("/account");
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={() => setCartOpen(false)}
    >
      <aside
        className="w-full max-w-md h-full bg-white dark:bg-[#111111] border-l border-black/10 dark:border-white/10 shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="font-display font-bold text-lg">
              {checkoutStep ? "Express Checkout" : "Your Bag"}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#CCFF00] text-[#111111]">
              {cart.reduce((s, c) => s + c.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setCartOpen(false);
              setCheckoutStep(false);
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] dark:bg-[#1B1B1B] flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-neutral-400" />
            </div>
            <div>
              <p className="font-semibold">Your bag is empty</p>
              <p className="text-sm text-neutral-500 mt-1">
                Explore ready-made silhouettes or customize your own in the
                Design Studio.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                router.push("/studio");
              }}
              className="px-5 py-2.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-xs tracking-wide"
            >
              Launch Design Studio
            </button>
          </div>
        ) : checkoutStep ? (
          <form
            onSubmit={handleCheckout}
            className="flex-1 overflow-y-auto p-6 space-y-4"
          >
            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 text-xs space-y-1">
              <p className="font-bold uppercase tracking-wider text-neutral-500">
                Production Summary
              </p>
              <p className="text-neutral-700 dark:text-neutral-300">
                {cart.length} line item(s) ·{" "}
                {cart.some((c) => c.isCustom)
                  ? "Includes custom print ticket(s) sent directly to Producer Ops."
                  : "Standard stock order ready for dispatch."}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">Shipping Address</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold">
                Print / Fulfillment Notes (optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g., matte finish ink, gift pack, exact collar alignment..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
              />
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setCheckoutStep(false)}
                className="px-4 py-3 rounded-full border border-black/15 dark:border-white/15 text-xs font-semibold"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-sm hover:bg-[#B8E600] transition-colors"
              >
                {submitting
                  ? "Submitting..."
                  : `Place Order · $${cartSubtotal.toFixed(2)}`}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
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
                        <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#CCFF00]/25 text-[#111111] dark:text-[#CCFF00]">
                          <Sparkles className="w-2.5 h-2.5" />
                          Print-ready files attached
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
                        <span className="w-6 text-center text-xs font-bold">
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
                      <p className="font-bold text-sm">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-black/10 dark:border-white/10 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-500">
                  <span>Shipping</span>
                  <span>Calculated free</span>
                </div>
                <div className="flex justify-between font-bold text-base">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutStep(true)}
                className="w-full py-3.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
