"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import {
  COD_HANDLING_FEE,
  INDIAN_STATES,
  calculateIndianTotals,
  checkIndianPincode,
  formatINR,
} from "@/lib/commerce";
import type { PaymentMethod } from "@/lib/types";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  sub: string;
  icon: React.ElementType;
}[] = [
  { id: "upi", label: "UPI", sub: "GPay · PhonePe · Paytm", icon: Smartphone },
  { id: "card", label: "Card", sub: "Visa · Mastercard · RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", sub: "HDFC · ICICI · SBI", icon: Building2 },
  {
    id: "cod",
    label: "Cash on Delivery",
    sub: `+${formatINR(COD_HANDLING_FEE)} handling fee`,
    icon: Banknote,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, placeOrder, currentUser } = useApp();

  const [name, setName] = useState(currentUser?.name ?? "Ananya Krishnan");
  const [email, setEmail] = useState(currentUser?.email ?? "maya@customer.demo");
  const [address, setAddress] = useState("14 Indiranagar 100ft Rd, HAL 2nd Stage");
  const [city, setCity] = useState("Bengaluru");
  const [state, setState] = useState<string>("Karnataka");
  const [pincode, setPincode] = useState("560038");
  const [notes, setNotes] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiApp, setUpiApp] = useState<"GPay" | "PhonePe" | "Paytm">("GPay");
  const [upiId, setUpiId] = useState("name@okaxis");
  const [submitting, setSubmitting] = useState(false);
  const [completedOrderNum, setCompletedOrderNum] = useState<string | null>(null);

  const pinEstimate = checkIndianPincode(pincode);
  const totals = calculateIndianTotals(cartSubtotal, { state, paymentMethod });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinEstimate.serviceable || cart.length === 0) return;
    setSubmitting(true);
    const created = await placeOrder({
      customerName: name,
      customerEmail: email,
      shippingAddress: `${address}, ${city}, ${state} - ${pincode}`,
      city,
      state,
      pincode,
      paymentMethod,
      upiId: paymentMethod === "upi" ? upiId : undefined,
      notes,
    });
    setSubmitting(false);
    setCompletedOrderNum(created.orderNumber);
  };

  if (completedOrderNum) {
    return (
      <div className="min-h-screen flex flex-col">
        <StoreHeader />
        <main className="flex-1 flex items-center justify-center p-6 pb-28">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="max-w-md w-full rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-8 text-center space-y-5 shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 400 }}
              className="w-16 h-16 mx-auto rounded-full bg-[#CCFF00] text-[#0D0D0D] flex items-center justify-center"
            >
              <CheckCircle2 className="w-9 h-9" />
            </motion.div>
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                Order Confirmed
              </p>
              <h1 className="font-display font-extrabold text-3xl mt-1">
                {completedOrderNum}
              </h1>
              <p className="text-sm text-neutral-500 mt-2">
                Your order and print-ready files are now live in our Chennai
                Producer Queue. Estimated delivery via {pinEstimate.courier}:{" "}
                <strong>{pinEstimate.eta}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/account")}
              className="w-full h-12 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] font-bold text-sm"
            >
              Track Order in Account
            </button>
          </motion.div>
        </main>
        <MobileBottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 md:pb-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
              India Express Checkout
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
              Shipping &amp; Payment
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-[#CCFF00]">
            <ShieldCheck className="w-4 h-4" />
            12% GST Tax Invoice Included
          </span>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-12 text-center space-y-4">
            <p className="font-display font-bold text-xl">No items to checkout</p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-xs"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* LEFT: Address + Payment */}
            <div className="lg:col-span-7 space-y-6">
              {/* Shipping Address Card */}
              <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 sm:p-6 space-y-4">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Delivery Address (India)
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email for GST invoice"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                  />
                </div>

                <textarea
                  required
                  rows={2}
                  placeholder="Flat / House No., Street, Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <input
                    required
                    maxLength={6}
                    placeholder="6-digit Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                    className="h-12 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-transparent font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                  />
                  <input
                    required
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-12 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                  />
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="h-12 px-3 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1B1B1B] text-sm"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {pinEstimate.valid && (
                  <div
                    className={`p-3.5 rounded-2xl text-xs flex items-center gap-2 ${
                      pinEstimate.serviceable
                        ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-[#CCFF00] border border-emerald-200 dark:border-emerald-500/30"
                        : "bg-red-50 dark:bg-red-500/10 text-red-600 border border-red-200"
                    }`}
                  >
                    <Truck className="w-4 h-4 flex-shrink-0" />
                    {pinEstimate.serviceable ? (
                      <span>
                        Estimated delivery in <strong>{pinEstimate.eta}</strong>{" "}
                        via <strong>{pinEstimate.courier}</strong> ({pinEstimate.regionHint})
                      </span>
                    ) : (
                      <span>This pincode is currently not serviceable.</span>
                    )}
                  </div>
                )}

                <textarea
                  rows={2}
                  placeholder="Optional print or delivery instructions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                />
              </div>

              {/* Payment Methods Card */}
              <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 sm:p-6 space-y-4">
                <h2 className="font-display font-bold text-lg">Payment Method</h2>

                <div className="grid grid-cols-2 gap-3">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`p-4 rounded-2xl border text-left transition-all min-h-[76px] ${
                          active
                            ? "border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-[#CCFF00] dark:bg-[#CCFF00] dark:text-[#0D0D0D]"
                            : "border-black/12 dark:border-white/12 hover:border-black/30"
                        }`}
                      >
                        <Icon className="w-4 h-4 mb-1.5" />
                        <p className="text-xs font-bold">{opt.label}</p>
                        <p className="text-[10px] opacity-75">{opt.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === "upi" && (
                  <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1B1B1B] space-y-3">
                    <div className="flex gap-2">
                      {(["GPay", "PhonePe", "Paytm"] as const).map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiApp(app)}
                          className={`px-3.5 py-2 rounded-full text-xs font-bold border ${
                            upiApp === app
                              ? "bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D]"
                              : "border-black/15 dark:border-white/15"
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                    <input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter UPI ID (e.g. name@okaxis)"
                      className="w-full h-11 px-4 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] font-mono text-xs"
                    />
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3 rounded-xl">
                    Cash on Delivery includes a {formatINR(COD_HANDLING_FEE)}{" "}
                    courier handling fee. Pay in cash or UPI upon doorstep
                    delivery.
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT: GST Breakdown & Submit */}
            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 sm:p-6 space-y-5 sticky top-24">
              <h2 className="font-display font-bold text-lg">
                Invoice &amp; GST Summary
              </h2>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-xs">
                    <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] dark:bg-[#1E1E1E] p-1 flex-shrink-0">
                      <GarmentPreview
                        type={item.type}
                        colorHex={item.color.hex}
                        customPreviewUrl={item.customDesign?.frontPreviewUrl}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{item.title}</p>
                      <p className="text-neutral-500">
                        {item.color.name} · {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono font-bold">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs border-t border-black/10 dark:border-white/10 pt-4">
                <div className="flex justify-between text-neutral-500">
                  <span>Taxable Value</span>
                  <span className="font-mono">{formatINR(totals.taxableValue)}</span>
                </div>
                {totals.isIntraState ? (
                  <>
                    <div className="flex justify-between text-neutral-500">
                      <span>CGST (6% — Tamil Nadu)</span>
                      <span className="font-mono">{formatINR(totals.cgst)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>SGST (6% — Tamil Nadu)</span>
                      <span className="font-mono">{formatINR(totals.sgst)}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between text-neutral-500">
                    <span>IGST (12% — Inter-State)</span>
                    <span className="font-mono">{formatINR(totals.igst)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500">
                  <span>Shipping</span>
                  <span className="font-mono">
                    {totals.shipping === 0 ? "FREE" : formatINR(totals.shipping)}
                  </span>
                </div>
                {totals.codFee > 0 && (
                  <div className="flex justify-between text-neutral-500">
                    <span>COD Handling Fee</span>
                    <span className="font-mono">{formatINR(totals.codFee)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg pt-3 border-t border-black/10 dark:border-white/10">
                  <span>Total Payable</span>
                  <span className="font-mono">{formatINR(totals.grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !pinEstimate.serviceable}
                className="w-full h-14 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-sm hover:bg-[#B8E600] transition-colors disabled:opacity-50"
              >
                {submitting
                  ? "Sending to Print Floor..."
                  : `Pay ${formatINR(totals.grandTotal)} · Place Order`}
              </button>
            </div>
          </form>
        )}
      </main>

      <MobileBottomNav />
    </div>
  );
}
