"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import { formatINR } from "@/lib/commerce";
import type { GarmentType, Product, ProductSize } from "@/lib/types";

type CategoryTab = "all" | "tshirt" | "hoodie" | "custom" | "accessories";

const CATEGORY_PILLS: { value: CategoryTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "tshirt", label: "Oversized Tees" },
  { value: "hoodie", label: "Hoodies" },
  { value: "custom", label: "Custom Blanks" },
  { value: "accessories", label: "Accessories" },
];

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useApp();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );

  const color = product.colors[selectedColorIdx] ?? product.colors[0];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="group rounded-2xl sm:rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-3 sm:p-5 flex flex-col justify-between transition-all hover:shadow-xl"
    >
      <div>
        <div className="aspect-square rounded-xl sm:rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-3 sm:p-5 relative flex items-center justify-center overflow-hidden">
          <div className="absolute top-2 left-2 flex flex-wrap gap-1 z-10">
            {product.isCustomizable && (
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide bg-[#CCFF00] text-[#0D0D0D] flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5" />
                Custom
              </span>
            )}
            {product.gsm && (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-white/90 dark:bg-[#0D0D0D]/90 border border-black/10 dark:border-white/10">
                {product.gsm}
              </span>
            )}
          </div>
          <GarmentPreview
            type={product.type}
            colorHex={color.hex}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            alt={`${product.title} in ${color.name}`}
          />

          {/* Slide-up Quick Add on Desktop Hover */}
          <button
            type="button"
            onClick={() => addToCart({ product, color, size: selectedSize })}
            className="hidden sm:flex items-center justify-center absolute inset-x-3 bottom-3 py-2.5 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] text-xs font-bold translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
          >
            Quick Add · {formatINR(product.basePrice)}
          </button>
        </div>

        <div className="mt-3 space-y-1.5">
          <h3 className="font-semibold text-xs sm:text-base leading-snug line-clamp-2">
            {product.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-bold text-sm sm:text-lg">
              {formatINR(product.basePrice)}
            </span>
            {product.customBasePrice && (
              <span className="text-[10px] font-mono text-neutral-500 hidden sm:inline">
                Custom {formatINR(product.customBasePrice)}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() => setSelectedColorIdx(idx)}
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border transition-all ${
                  selectedColorIdx === idx
                    ? "ring-2 ring-offset-1 ring-[#0D0D0D] dark:ring-[#CCFF00] dark:ring-offset-[#141414] scale-110"
                    : "border-black/20 dark:border-white/20"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          {/* Size Pills */}
          <div className="flex flex-wrap gap-1 pt-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border transition-colors ${
                  selectedSize === size
                    ? "bg-[#0D0D0D] text-white border-[#0D0D0D] dark:bg-white dark:text-[#0D0D0D]"
                    : "border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 flex gap-1.5">
        <button
          type="button"
          onClick={() => addToCart({ product, color, size: selectedSize })}
          className="flex-1 py-2.5 sm:py-3 rounded-full bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] text-[11px] sm:text-xs font-bold active:scale-[0.98] transition-all"
        >
          Add · {formatINR(product.basePrice)}
        </button>
        {product.isCustomizable && (
          <Link
            href={`/studio?productId=${product.id}&color=${encodeURIComponent(
              color.name
            )}`}
            className="px-3 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#CCFF00] text-[#0D0D0D] text-[11px] sm:text-xs font-bold flex items-center gap-1 hover:bg-[#B8E600]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Design</span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}

function ShopCatalogContent() {
  const params = useSearchParams();
  const catParam = params.get("category") as GarmentType | null;
  const initialTab: CategoryTab =
    catParam === "tshirt"
      ? "tshirt"
      : catParam === "hoodie"
      ? "hoodie"
      : catParam === "tote" || catParam === "cap"
      ? "accessories"
      : "all";

  const { products } = useApp();
  const [tab, setTab] = useState<CategoryTab>(initialTab);
  const [maxPrice, setMaxPrice] = useState(2500);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (tab === "tshirt" && p.type !== "tshirt" && p.type !== "longsleeve")
        return false;
      if (tab === "hoodie" && p.type !== "hoodie") return false;
      if (tab === "custom" && !p.isCustomizable) return false;
      if (tab === "accessories" && p.type !== "tote" && p.type !== "cap")
        return false;
      if (p.basePrice > maxPrice) return false;
      return true;
    });
  }, [products, tab, maxPrice]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 md:pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
            Collection 2026 · INR
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
            Shop Blanks &amp; Drops
          </h1>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-neutral-500">
            Max: <strong className="text-[#0D0D0D] dark:text-white">{formatINR(maxPrice)}</strong>
          </span>
          <input
            type="range"
            min={350}
            max={2500}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-[#0D0D0D] dark:accent-[#CCFF00] w-32"
          />
        </div>
      </div>

      {/* Swipeable Horizontal Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-4">
        {CATEGORY_PILLS.map((pill) => (
          <button
            key={pill.value}
            type="button"
            onClick={() => setTab(pill.value)}
            className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors min-h-[42px] ${
              tab === pill.value
                ? "bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D]"
                : "bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* 2-Column Mobile / 3-Column Desktop Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />
      <Suspense fallback={<div className="flex-1 p-12 text-center">Loading catalog...</div>}>
        <ShopCatalogContent />
      </Suspense>
      <StoreFooter />
      <MobileBottomNav />
    </div>
  );
}
