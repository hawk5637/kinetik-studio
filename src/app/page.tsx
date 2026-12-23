"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Package,
  Printer,
  Shirt,
  Sparkles,
  Truck,
} from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import { BRAND_CONFIG } from "@/lib/brand";
import { formatINR } from "@/lib/commerce";

const STEPS = [
  {
    num: "01",
    title: "Pick a Blank",
    desc: "Choose from 240 GSM oversized tees (₹899), 320 GSM drop-shoulder hoodies (₹2,099), or 14 oz canvas totes in curated dye lots.",
    icon: Shirt,
    metric: "Pan-India ready stock",
  },
  {
    num: "02",
    title: "Design It Live",
    desc: "Upload PNG/SVG/JPG artwork, compose display type, drop in studio vector badges, and add front (+₹200), back (+₹350 bundle), or sleeve (+₹100) prints.",
    icon: Layers,
    metric: "JSON + high-res export",
  },
  {
    num: "03",
    title: "We Print & Ship",
    desc: "Every custom order delivers a split-screen Print Ticket with raw print files to our Chennai floor, dispatched via Delhivery & BlueDart.",
    icon: Printer,
    metric: "Free shipping > ₹999",
  },
];

export default function HomePage() {
  const { products, addToCart } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  // Parallax mouse tracking for hero garment card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      <main className="flex-1">
        {/* Full-Bleed Kinetic Hero */}
        <section
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          className="relative overflow-hidden bg-[#0D0D0D] text-white"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(204,255,0,0.18),transparent_42%),radial-gradient(circle_at_15%_80%,rgba(37,99,235,0.22),transparent_45%)]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                FREE SHIPPING ABOVE ₹999 · UPI &amp; COD AVAILABLE
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.98]"
              >
                Wear the{" "}
                <span className="text-[#CCFF00]">Blueprint.</span>
                <br />
                Print It Exact.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="text-sm sm:text-lg text-neutral-300 max-w-xl leading-relaxed"
              >
                {BRAND_CONFIG.subTagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/studio"
                  className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-[#B8E600] active:scale-[0.98] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Launch Design Studio
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
                >
                  Shop Collection
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="pt-4 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg border-t border-white/15"
              >
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl text-[#CCFF00]">
                    ₹499+
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400">
                    Starting Price
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl">12%</p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400">
                    GST Invoiced
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl flex items-center gap-1">
                    4–6d
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400">
                    Pan-India ETA
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Parallax Hero Showcase Card */}
            <div className="lg:col-span-5 [perspective:1000px]">
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-6 sm:p-8 relative overflow-hidden"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-3">
                  <span>SPEC // KNTK-HD-320</span>
                  <span className="text-[#CCFF00]">● READY TO PRINT</span>
                </div>
                <div className="aspect-[5/5.1] w-full flex items-center justify-center relative">
                  <GarmentPreview
                    type="hoodie"
                    colorHex="#141414"
                    className="w-[90%] h-[90%] object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)]"
                    alt="320 GSM Drop-Shoulder Hoodie"
                  />
                  <div className="absolute bottom-3 left-1 right-1 glass-strong rounded-2xl p-3.5 text-[#0D0D0D] dark:text-white flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                        Custom Base {formatINR(2099)}
                      </p>
                      <p className="font-semibold text-sm truncate">
                        320 GSM Drop-Shoulder Hoodie
                      </p>
                    </div>
                    <Link
                      href="/studio?type=hoodie"
                      className="px-3.5 py-2 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] text-xs font-bold flex items-center gap-1 flex-shrink-0"
                    >
                      Design
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Indian Dispatch Strip */}
        <div className="bg-[#CCFF00] text-[#0D0D0D] py-2.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-6 text-[11px] font-mono font-bold uppercase tracking-wider whitespace-nowrap overflow-x-auto no-scrollbar">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              Free Shipping Above ₹999
            </span>
            <span>•</span>
            <span>UPI (GPay / PhonePe / Paytm) &amp; COD</span>
            <span>•</span>
            <span>12% GST Tax Invoice</span>
            <span>•</span>
            <span>240 &amp; 320 GSM Heavyweight Blanks</span>
          </div>
        </div>

        {/* Bento-Grid Category Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                Curated Architecture
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                Shop by Silhouette
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold flex items-center gap-1.5 hover:underline"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            <Link
              href="/shop?category=tshirt"
              className="md:col-span-7 group rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden transition-all hover:border-black/30 dark:hover:border-[#CCFF00]/50"
            >
              <div className="space-y-3 sm:max-w-xs">
                <span className="inline-block px-3 py-1 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-[10px] font-mono font-bold uppercase tracking-wider">
                  From {formatINR(499)} · 180–240 GSM
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                  Oversized Heavy Tees
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Dropped shoulders, thick collar ribbing, and dense combed
                  cotton tuned for vivid Indian streetwear prints.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold pt-1">
                  Explore Tees
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div className="w-44 h-44 sm:w-52 sm:h-52 flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview type="tshirt" colorHex="#141414" />
              </div>
            </Link>

            <Link
              href="/shop?category=hoodie"
              className="md:col-span-5 group rounded-3xl bg-[#0D0D0D] text-white border border-black/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all hover:border-[#CCFF00]/60"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#CCFF00]">
                    {formatINR(1899)} · 320 GSM Terry
                  </span>
                  <h3 className="font-display font-extrabold text-2xl mt-1">
                    Drop-Shoulder Hoodies
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#CCFF00] transition-colors" />
              </div>
              <div className="h-44 mt-4 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview type="hoodie" colorHex="#D4D4D8" />
              </div>
            </Link>

            <Link
              href="/shop?category=tote"
              className="md:col-span-5 group rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all hover:border-black/30 dark:hover:border-[#CCFF00]/50"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                    From {formatINR(349)}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl mt-1">
                    Totes &amp; Caps
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#0D0D0D] dark:group-hover:text-[#CCFF00]" />
              </div>
              <div className="h-40 mt-4 flex items-center justify-center gap-4 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview
                  type="tote"
                  colorHex="#EDE8DD"
                  className="h-full w-auto object-contain"
                />
                <GarmentPreview
                  type="cap"
                  colorHex="#2563EB"
                  className="h-28 w-auto object-contain"
                />
              </div>
            </Link>

            <Link
              href="/studio"
              className="md:col-span-7 group rounded-3xl bg-[#CCFF00] text-[#0D0D0D] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 transition-all hover:bg-[#C0F200]"
            >
              <div className="space-y-3 max-w-md">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D0D0D] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Package className="w-3 h-3" />
                  Custom Studio · Bulk Drops
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
                  Front +₹200. Both Sides +₹350.
                </h3>
                <p className="text-sm font-medium text-[#0D0D0D]/80">
                  Design one piece or launch a college/brand drop across India
                  with raw print-ready files straight to our Producer Queue.
                </p>
              </div>
              <span className="px-6 py-3.5 rounded-full bg-[#0D0D0D] text-white font-bold text-sm flex items-center gap-2 flex-shrink-0">
                Open Studio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </motion.section>

        {/* Interactive 3-Step Visual Strip */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="border-y border-black/10 dark:border-white/10 bg-white dark:bg-[#0F0F0F] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                  Workflow
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                  How It Works
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-sm">
                Tap any step to preview how your browser canvas becomes a
                manufactured streetwear garment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const active = activeStep === i;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`text-left p-6 sm:p-7 rounded-3xl border transition-all duration-300 ${
                      active
                        ? "bg-[#0D0D0D] text-white border-[#0D0D0D] dark:bg-[#CCFF00] dark:text-[#0D0D0D] dark:border-[#CCFF00] -translate-y-1 shadow-xl"
                        : "bg-[#F8F9FA] dark:bg-[#171717] border-black/10 dark:border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          active
                            ? "bg-[#CCFF00] text-[#0D0D0D] dark:bg-[#0D0D0D] dark:text-[#CCFF00]"
                            : "bg-white dark:bg-[#242424]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs font-bold opacity-60">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl">
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        active
                          ? "opacity-85"
                          : "text-neutral-600 dark:text-neutral-400"
                      }`}
                    >
                      {step.desc}
                    </p>
                    <p
                      className={`mt-5 text-[11px] font-mono font-bold uppercase tracking-wider ${
                        active
                          ? "text-[#CCFF00] dark:text-[#0D0D0D]"
                          : "text-neutral-500"
                      }`}
                    >
                      {step.metric}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Featured Drops — 2-column on mobile */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                Core Blanks · INR
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-1">
                Ready to Wear or Customize
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-semibold hover:underline"
            >
              Shop all →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featured.map((product) => (
              <div
                key={product.id}
                className="group rounded-2xl sm:rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-3 sm:p-5 flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <div>
                  <div className="aspect-square rounded-xl sm:rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-3 sm:p-5 flex items-center justify-center relative overflow-hidden">
                    {product.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-white/90 dark:bg-[#0D0D0D]/90 border border-black/10 dark:border-white/10">
                        {product.badge}
                      </span>
                    )}
                    <GarmentPreview
                      type={product.type}
                      colorHex={product.colors[0].hex}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      alt={product.title}
                    />
                  </div>
                  <div className="mt-3 space-y-0.5">
                    <h3 className="font-semibold text-xs sm:text-sm leading-snug line-clamp-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="font-mono font-bold text-sm sm:text-base">
                        {formatINR(product.basePrice)}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500 hidden sm:inline">
                        {product.gsm}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        product,
                        color: product.colors[0],
                        size: product.sizes.includes("M")
                          ? "M"
                          : product.sizes[0],
                      })
                    }
                    className="flex-1 py-2.5 rounded-full bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] text-[11px] font-bold hover:opacity-90 active:scale-[0.98] transition-all"
                  >
                    Quick Add
                  </button>
                  {product.isCustomizable && (
                    <Link
                      href={`/studio?productId=${product.id}`}
                      className="px-3 py-2.5 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-xs font-bold flex items-center justify-center"
                      aria-label={`Customize ${product.title}`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </main>

      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
