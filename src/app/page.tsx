"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Package,
  Printer,
  Shirt,
  Sparkles,
} from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import { BRAND_CONFIG } from "@/lib/brand";

const STEPS = [
  {
    num: "01",
    title: "Pick a Blank",
    desc: "Choose from 280 GSM tees, 480 GSM fleece hoodies, boxy long sleeves, or 14 oz canvas totes in curated garment-dyed tones.",
    icon: Shirt,
    metric: "5 silhouettes · 12+ dye lots",
  },
  {
    num: "02",
    title: "Design It Live",
    desc: "Upload PNG/SVG/JPG artwork, compose display typography, drop in studio vector badges, and control front & back layers inside our Fabric.js studio.",
    icon: Layers,
    metric: "JSON + high-res export",
  },
  {
    num: "03",
    title: "We Print & Ship",
    desc: "Every order generates a split-screen Print Ticket with raw transparent assets and exact placement coordinates straight to our production floor.",
    icon: Printer,
    metric: "48h floor turnaround",
  },
];

export default function HomePage() {
  const { products, addToCart } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      <main className="flex-1">
        {/* Full-Bleed Architectural Hero */}
        <section className="relative overflow-hidden bg-[#111111] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(204,255,0,0.18),transparent_42%),radial-gradient(circle_at_15%_80%,rgba(37,99,235,0.22),transparent_45%)]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                2026 DROP LIVE · CUSTOM PRINT FLOOR OPEN
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.98]">
                Wear the{" "}
                <span className="text-[#CCFF00]">Blueprint.</span>
                <br />
                Print It Exact.
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed">
                {BRAND_CONFIG.subTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/studio"
                  className="px-7 py-4 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-[#B8E600] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Launch Design Studio
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="px-7 py-4 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
                >
                  Shop Collection
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-6 max-w-lg border-t border-white/15">
                <div>
                  <p className="font-display font-extrabold text-2xl text-[#CCFF00]">
                    480
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    GSM Fleece
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl">1:1</p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Raw Print Export
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl">48h</p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Floor Dispatch
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-6 sm:p-8 relative overflow-hidden">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-4">
                  <span>SPEC // KNTK-TEE-280</span>
                  <span className="text-[#CCFF00]">● READY TO PRINT</span>
                </div>
                <div className="aspect-[5/5.1] w-full flex items-center justify-center relative">
                  <GarmentPreview
                    type="hoodie"
                    colorHex="#141414"
                    className="w-[92%] h-[92%] object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.03]"
                    alt="480 GSM Studio Fleece Hoodie"
                  />
                  <div className="absolute bottom-4 left-2 right-2 glass-strong rounded-2xl p-3.5 text-[#111111] dark:text-white flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                        Studio Blank 02
                      </p>
                      <p className="font-semibold text-sm">
                        480 GSM Fleece Hoodie
                      </p>
                    </div>
                    <Link
                      href="/studio?type=hoodie"
                      className="px-3.5 py-2 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-xs font-bold flex items-center gap-1"
                    >
                      Customize
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento-Grid Category Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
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

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Heavyweight Tees */}
            <Link
              href="/shop?category=tshirt"
              className="md:col-span-7 group rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden transition-all hover:border-black/25 dark:hover:border-[#CCFF00]/50"
            >
              <div className="space-y-3 sm:max-w-xs">
                <span className="inline-block px-3 py-1 rounded-full bg-[#CCFF00] text-[#111111] text-[10px] font-bold uppercase tracking-wider">
                  280 GSM Organic
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                  Heavyweight Tees
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Dropped shoulders, thick collar ribbing, and dense weave tuned
                  for high-opacity graphic prints.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold pt-2">
                  Explore Tees
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div className="w-52 h-52 flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview type="tshirt" colorHex="#141414" />
              </div>
            </Link>

            {/* Oversized Hoodies */}
            <Link
              href="/shop?category=hoodie"
              className="md:col-span-5 group rounded-3xl bg-[#111111] text-white border border-black/10 p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-all hover:border-[#CCFF00]/60"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#CCFF00]">
                    480 GSM Terry
                  </span>
                  <h3 className="font-display font-extrabold text-2xl mt-1">
                    Oversized Hoodies
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#CCFF00] transition-colors" />
              </div>
              <div className="h-44 mt-4 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview type="hoodie" colorHex="#D4D4D8" />
              </div>
            </Link>

            {/* Accessories */}
            <Link
              href="/shop?category=tote"
              className="md:col-span-5 group rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-all hover:border-black/25 dark:hover:border-[#CCFF00]/50"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                    Carry & Headwear
                  </span>
                  <h3 className="font-display font-extrabold text-2xl mt-1">
                    Totes & Accessories
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#111111] dark:group-hover:text-[#CCFF00] transition-colors" />
              </div>
              <div className="h-44 mt-4 flex items-center justify-center gap-4 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview
                  type="tote"
                  colorHex="#EDE8DD"
                  className="h-full w-auto object-contain"
                />
                <GarmentPreview
                  type="cap"
                  colorHex="#2563EB"
                  className="h-32 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Custom Bulk Orders */}
            <Link
              href="/studio"
              className="md:col-span-7 group rounded-3xl bg-[#CCFF00] text-[#111111] p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 transition-all hover:bg-[#C0F200]"
            >
              <div className="space-y-3 max-w-md">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-bold uppercase tracking-wider">
                  <Package className="w-3 h-3" />
                  Custom Studio & Bulk
                </span>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                  Design One or Drop Five Hundred.
                </h3>
                <p className="text-sm font-medium text-[#111111]/80">
                  Instant print-ready JSON specs, front/back mockups, and raw
                  vector exports wired straight to the Producer Queue.
                </p>
              </div>
              <span className="px-6 py-3.5 rounded-full bg-[#111111] text-white font-bold text-sm flex items-center gap-2 flex-shrink-0">
                Open Studio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </section>

        {/* Interactive 3-Step Visual Strip */}
        <section className="border-y border-black/8 dark:border-white/10 bg-white dark:bg-[#0F0F0F] py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Workflow
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                  How It Works
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-sm">
                Click any step to preview how your browser canvas becomes a
                real-world manufactured garment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const active = activeStep === i;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`text-left p-7 rounded-3xl border transition-all duration-300 ${
                      active
                        ? "bg-[#111111] text-white border-[#111111] dark:bg-[#CCFF00] dark:text-[#111111] dark:border-[#CCFF00] -translate-y-1 shadow-xl"
                        : "bg-[#F8F9FA] dark:bg-[#171717] border-black/8 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          active
                            ? "bg-[#CCFF00] text-[#111111] dark:bg-[#111111] dark:text-[#CCFF00]"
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
                        active ? "text-[#CCFF00] dark:text-[#111111]" : "text-neutral-500"
                      }`}
                    >
                      {step.metric}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Drops */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                Core Blanks
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                Ready to Wear or Customize
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold hover:underline hidden sm:inline"
            >
              Shop all {products.length} items →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => (
              <div
                key={product.id}
                className="group rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-5 flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <div>
                  <div className="aspect-square rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-5 flex items-center justify-center relative overflow-hidden">
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10">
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
                  <div className="mt-4 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-sm leading-snug">
                        {product.title}
                      </h3>
                      <span className="font-bold text-sm">
                        ${product.basePrice}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500">
                      {product.subtitle}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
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
                    className="flex-1 py-2.5 rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111] text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    Quick Add
                  </button>
                  {product.isCustomizable && (
                    <Link
                      href={`/studio?productId=${product.id}`}
                      className="px-3.5 py-2.5 rounded-full bg-[#CCFF00] text-[#111111] text-xs font-bold flex items-center justify-center hover:bg-[#B8E600] transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
