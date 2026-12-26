"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Package,
  Printer,
  ShieldCheck,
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
import type { GarmentType, Product } from "@/lib/types";

const HERO_SHOWCASE: {
  type: GarmentType;
  label: string;
  spec: string;
  price: number;
  hex: string;
  name: string;
}[] = [
  {
    type: "hoodie",
    label: "Hoodie",
    spec: "KNTK-HD-320",
    price: 2099,
    hex: "#141414",
    name: "320 GSM Drop-Shoulder Hoodie",
  },
  {
    type: "tshirt",
    label: "Tee",
    spec: "KNTK-TS-240",
    price: 899,
    hex: "#F4F4F0",
    name: "240 GSM Oversized Heavy Tee",
  },
  {
    type: "tote",
    label: "Tote",
    spec: "KNTK-TT-14OZ",
    price: 399,
    hex: "#EDE8DD",
    name: "14 oz Heavy Canvas Carryall",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Pick a Blank",
    desc: "Select from 240 GSM oversized tees (₹899), 320 GSM drop-shoulder hoodies (₹2,099), or 14 oz canvas totes in curated dye lots.",
    icon: Shirt,
    metric: "Pan-India ready stock",
    previewTitle: "Blank Specification",
    previewRows: [
      ["Fabric Weight", "240–320 GSM Combed Cotton"],
      ["Dye Lots", "Obsidian · Chalk · Acid Lime · Cobalt"],
      ["Fit Profile", "Boxy Drop-Shoulder Silhouette"],
      ["Base Price", "₹399 – ₹2,099 (incl. GST)"],
    ],
  },
  {
    num: "02",
    title: "Design It Live",
    desc: "Upload PNG/SVG/JPG artwork, compose display typography, drop in studio vector badges, and add front (+₹200), back (+₹350 bundle), or sleeve (+₹100) prints.",
    icon: Layers,
    metric: "JSON + high-res export",
    previewTitle: "Captured Print Package",
    previewRows: [
      ["Front Print", "+₹200 (11\" × 14\" zone)"],
      ["Front + Back", "+₹350 Bundle Save"],
      ["Sleeve Print", "+₹100 Optional Add-on"],
      ["Export Output", "Composite PNG + Raw Assets + JSON"],
    ],
  },
  {
    num: "03",
    title: "We Print & Ship",
    desc: "Every custom order creates a split-screen Print Ticket with raw print files on our Chennai floor, dispatched via Delhivery & BlueDart.",
    icon: Printer,
    metric: "Free shipping > ₹999",
    previewTitle: "Dispatch & SLA",
    previewRows: [
      ["Production Hub", "Chennai Print Floor 02"],
      ["Couriers", "Delhivery Air / BlueDart"],
      ["Metro ETA", "2–5 Business Days"],
      ["Invoice", "12% GST (CGST/SGST or IGST)"],
    ],
  },
];

function HomeProductCard({ product }: { product: Product }) {
  const { addToCart } = useApp();
  const [colorIdx, setColorIdx] = useState(0);
  const color = product.colors[colorIdx] ?? product.colors[0];

  return (
    <div className="group rounded-2xl sm:rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-3 sm:p-4 flex flex-col justify-between transition-all hover:shadow-xl hover:border-black/25 dark:hover:border-white/25">
      <div>
        <div className="aspect-square rounded-xl sm:rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-3 sm:p-5 flex items-center justify-center relative overflow-hidden">
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-white/95 dark:bg-[#0D0D0D]/90 border border-black/10 dark:border-white/10">
              {product.badge}
            </span>
          )}
          <GarmentPreview
            type={product.type}
            colorHex={color.hex}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            alt={product.title}
          />
        </div>

        <div className="mt-3.5 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-xs sm:text-sm leading-snug line-clamp-1">
              {product.title}
            </h3>
            <span className="font-mono font-bold text-xs sm:text-sm flex-shrink-0">
              {formatINR(product.basePrice)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 4).map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setColorIdx(idx)}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    colorIdx === idx
                      ? "ring-2 ring-offset-1 ring-[#0D0D0D] dark:ring-[#CCFF00] dark:ring-offset-[#141414] scale-110"
                      : "border-black/20 dark:border-white/20"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            {product.gsm && (
              <span className="text-[10px] font-mono text-neutral-500">
                {product.gsm}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex gap-1.5">
        <button
          type="button"
          onClick={() =>
            addToCart({
              product,
              color,
              size: product.sizes.includes("M") ? "M" : product.sizes[0],
            })
          }
          className="flex-1 py-2.5 rounded-full bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] text-[11px] font-bold hover:opacity-90 active:scale-[0.98] transition-all"
        >
          Quick Add
        </button>
        {product.isCustomizable && (
          <Link
            href={`/studio?productId=${product.id}&color=${encodeURIComponent(
              color.name
            )}`}
            className="px-3 py-2.5 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-xs font-bold flex items-center justify-center hover:bg-[#B8E600]"
            aria-label={`Customize ${product.title}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { products } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const activeHero = HERO_SHOWCASE[heroIdx];
  const currentStep = STEPS[activeStep];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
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
        {/* Full-Bleed Architectural Hero */}
        <section
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          className="relative overflow-hidden bg-[#0D0D0D] text-white"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_28%,rgba(204,255,0,0.18),transparent_42%),radial-gradient(circle_at_12%_85%,rgba(37,99,235,0.22),transparent_46%)]" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#CCFF00]"
              >
                {BRAND_CONFIG.name} // 2026 STREETWEAR &amp; PRINT LAB
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="font-display font-extrabold text-4xl sm:text-6xl xl:text-[4.75rem] tracking-[-0.03em] leading-[0.96]"
              >
                Wear the{" "}
                <span className="text-[#CCFF00]">Blueprint.</span>
                <br />
                Print It Exact.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="text-sm sm:text-lg text-neutral-300 max-w-lg leading-relaxed"
              >
                {BRAND_CONFIG.subTagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <Link
                  href="/studio"
                  className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-[#B8E600] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(204,255,0,0.28)]"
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

              <div className="pt-6 grid grid-cols-3 gap-5 max-w-md border-t border-white/12">
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl text-[#CCFF00]">
                    ₹499+
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mt-0.5">
                    Starting Price
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl">12%</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mt-0.5">
                    GST Invoiced
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl">4–6d</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mt-0.5">
                    Pan-India ETA
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Parallax Showcase Card */}
            <div className="lg:col-span-5 [perspective:1000px]">
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="rounded-3xl bg-white/[0.06] border border-white/15 backdrop-blur-xl p-5 sm:p-6 space-y-4"
              >
                {/* Silhouette Switcher Pills */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-neutral-400">
                    SPEC // {activeHero.spec}
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-black/40 border border-white/10">
                    {HERO_SHOWCASE.map((item, idx) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-colors ${
                          heroIdx === idx
                            ? "bg-[#CCFF00] text-[#0D0D0D]"
                            : "text-neutral-300 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Animated Preview */}
                <div className="aspect-[5/4.7] w-full rounded-2xl bg-black/25 border border-white/10 flex items-center justify-center p-5 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHero.type}
                      initial={{ opacity: 0, scale: 0.92, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <GarmentPreview
                        type={activeHero.type}
                        colorHex={activeHero.hex}
                        className="w-[88%] h-[88%] object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)]"
                        alt={activeHero.name}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Card Footer CTA */}
                <div className="rounded-2xl bg-white text-[#0D0D0D] p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                      Custom Base {formatINR(activeHero.price)}
                    </p>
                    <p className="font-semibold text-sm truncate">
                      {activeHero.name}
                    </p>
                  </div>
                  <Link
                    href={`/studio?type=${activeHero.type}`}
                    className="px-4 py-2 rounded-full bg-[#0D0D0D] text-[#CCFF00] text-xs font-bold flex items-center gap-1 flex-shrink-0 hover:opacity-90"
                  >
                    Customize
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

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
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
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

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:auto-rows-[272px]">
            {/* Heavyweight Tees */}
            <Link
              href="/shop?category=tshirt"
              className="md:col-span-7 group rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden transition-all hover:border-black/30 dark:hover:border-[#CCFF00]/50"
            >
              <div className="space-y-2.5 sm:max-w-xs">
                <span className="inline-block px-3 py-1 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-[10px] font-mono font-bold uppercase tracking-wider">
                  From {formatINR(499)} · 180–240 GSM
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                  Oversized Heavy Tees
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Dropped shoulders and dense combed cotton tuned for vivid
                  screen &amp; DTG prints.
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

            {/* Drop-Shoulder Hoodies */}
            <Link
              href="/shop?category=hoodie"
              className="md:col-span-5 group rounded-3xl bg-[#0D0D0D] text-white border border-black/10 p-6 sm:p-7 flex items-center justify-between gap-4 overflow-hidden transition-all hover:border-[#CCFF00]/60"
            >
              <div className="space-y-2 max-w-[190px]">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#CCFF00]">
                  {formatINR(1899)} · 320 GSM
                </span>
                <h3 className="font-display font-extrabold text-2xl leading-tight">
                  Drop-Shoulder Hoodies
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-300 group-hover:text-[#CCFF00] pt-1">
                  Shop Hoodies <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="w-36 h-44 sm:w-40 sm:h-48 flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview type="hoodie" colorHex="#D4D4D8" />
              </div>
            </Link>

            {/* Totes & Caps */}
            <Link
              href="/shop?category=tote"
              className="md:col-span-5 group rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all hover:border-black/30 dark:hover:border-[#CCFF00]/50"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                    From {formatINR(349)}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl mt-0.5">
                    Totes &amp; Caps
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#0D0D0D] dark:group-hover:text-[#CCFF00]" />
              </div>
              <div className="h-36 flex items-center justify-center gap-4 transition-transform duration-500 group-hover:scale-105">
                <GarmentPreview
                  type="tote"
                  colorHex="#EDE8DD"
                  className="h-full w-auto object-contain"
                />
                <GarmentPreview
                  type="cap"
                  colorHex="#2563EB"
                  className="h-24 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Custom Studio Promo */}
            <Link
              href="/studio"
              className="md:col-span-7 group rounded-3xl bg-[#CCFF00] text-[#0D0D0D] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 transition-all hover:bg-[#C0F200]"
            >
              <div className="space-y-2.5 max-w-md">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D0D0D] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Package className="w-3 h-3" />
                  Custom Studio · Bulk Drops
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
                  Front +₹200. Both Sides +₹350.
                </h3>
                <p className="text-sm font-medium text-[#0D0D0D]/80">
                  Raw print-ready files &amp; exact placement specs delivered
                  straight to our Producer Queue.
                </p>
              </div>
              <span className="px-6 py-3.5 rounded-full bg-[#0D0D0D] text-white font-bold text-sm flex items-center gap-2 flex-shrink-0">
                Open Studio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </motion.section>

        {/* Featured Drops — Clean 4-col Desktop / 2-col Mobile */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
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
              <HomeProductCard key={product.id} product={product} />
            ))}
          </div>
        </motion.section>

        {/* Interactive 3-Step Workflow + Live Spec Sheet Split */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="border-y border-black/10 dark:border-white/10 bg-white dark:bg-[#0F0F0F] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="mb-6">
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                  Workflow
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
                  How It Works
                </h2>
              </div>

              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const active = activeStep === i;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-250 flex items-start gap-4 ${
                      active
                        ? "bg-[#0D0D0D] text-white border-[#0D0D0D] dark:bg-[#CCFF00] dark:text-[#0D0D0D] dark:border-[#CCFF00] shadow-lg"
                        : "bg-[#F8F9FA] dark:bg-[#171717] border-black/8 dark:border-white/10 hover:border-black/25"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        active
                          ? "bg-[#CCFF00] text-[#0D0D0D] dark:bg-[#0D0D0D] dark:text-[#CCFF00]"
                          : "bg-white dark:bg-[#242424]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-lg">
                          {step.title}
                        </h3>
                        <span className="font-mono text-[11px] font-bold opacity-60">
                          {step.num}
                        </span>
                      </div>
                      <p
                        className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                          active
                            ? "opacity-85"
                            : "text-neutral-600 dark:text-neutral-400"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Print Spec Sheet */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0D0D0D] text-white dark:bg-[#161616] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 border-b border-white/10 pb-4">
                  <span>STEP {currentStep.num} // SPEC SHEET</span>
                  <span className="text-[#CCFF00]">● ACTIVE</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <h3 className="font-display font-extrabold text-2xl">
                      {currentStep.previewTitle}
                    </h3>
                    <div className="divide-y divide-white/10 border-t border-b border-white/10">
                      {currentStep.previewRows.map(([label, val]) => (
                        <div
                          key={label}
                          className="py-3 flex items-center justify-between gap-4 text-xs"
                        >
                          <span className="text-neutral-400">{label}</span>
                          <span className="font-mono font-semibold text-right text-white">
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <Link
                  href="/studio"
                  className="w-full py-3.5 rounded-full bg-[#CCFF00] text-[#0D0D0D] font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#B8E600]"
                >
                  Try the Live Studio
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4-Column Trust Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: CheckCircle2, title: "Heavyweight GSM", sub: "180, 240 & 320 GSM combed cotton" },
              { icon: Truck, title: "Pan-India Dispatch", sub: "Delhivery & BlueDart · Free > ₹999" },
              { icon: ShieldCheck, title: "12% GST Invoice", sub: "CGST/SGST or IGST auto-calculated" },
              { icon: Package, title: "UPI, Card & COD", sub: "GPay, PhonePe, Paytm & Cash on Delivery" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 space-y-2"
                >
                  <Icon className="w-5 h-5 text-[#0D0D0D] dark:text-[#CCFF00]" />
                  <h4 className="font-semibold text-sm">{item.title}</h4>
                  <p className="text-xs text-neutral-500">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
