"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { useApp } from "@/components/providers/AppProvider";
import type { GarmentType, Product, ProductSize } from "@/lib/types";

const CATEGORIES: { value: GarmentType | "all"; label: string }[] = [
  { value: "all", label: "All Apparel" },
  { value: "tshirt", label: "T-Shirts" },
  { value: "hoodie", label: "Hoodies" },
  { value: "longsleeve", label: "Long Sleeves" },
  { value: "tote", label: "Totes" },
  { value: "cap", label: "Caps" },
];

const ALL_SIZES: (ProductSize | "all")[] = [
  "all",
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "OS",
];

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useApp();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );

  const color = product.colors[selectedColorIdx] ?? product.colors[0];

  return (
    <div className="group rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:border-black/20 dark:hover:border-white/20">
      <div>
        <div className="aspect-[1/1.02] rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-5 relative flex items-center justify-center overflow-hidden">
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {product.badge && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-white/90 dark:bg-[#111111]/90 border border-black/10 dark:border-white/10">
                {product.badge}
              </span>
            )}
            {product.isCustomizable && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#CCFF00] text-[#111111] flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Custom
              </span>
            )}
          </div>
          <GarmentPreview
            type={product.type}
            colorHex={color.hex}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            alt={`${product.title} in ${color.name}`}
          />
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-base leading-snug">
                {product.title}
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                {product.subtitle}
              </p>
            </div>
            <span className="font-display font-bold text-lg">
              ${product.basePrice}
            </span>
          </div>

          {/* Instant Color Swatch Switching */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`w-6 h-6 rounded-full border transition-transform ${
                    selectedColorIdx === idx
                      ? "ring-2 ring-offset-2 ring-[#111111] dark:ring-[#CCFF00] dark:ring-offset-[#141414] scale-110"
                      : "border-black/20 dark:border-white/20 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <span className="text-[11px] font-mono text-neutral-500">
              {color.name}
            </span>
          </div>

          {/* Size Selector */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                  selectedSize === size
                    ? "bg-[#111111] text-white border-[#111111] dark:bg-white dark:text-[#111111]"
                    : "border-black/12 dark:border-white/12 text-neutral-600 dark:text-neutral-300 hover:border-black/40"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        <button
          type="button"
          onClick={() => addToCart({ product, color, size: selectedSize })}
          className="flex-1 py-3 rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111] text-xs font-bold tracking-wide hover:opacity-90 transition-opacity"
        >
          Add to Bag · ${product.basePrice}
        </button>
        {product.isCustomizable && (
          <Link
            href={`/studio?productId=${product.id}&color=${encodeURIComponent(
              color.name
            )}`}
            className="px-4 py-3 rounded-full bg-[#CCFF00] text-[#111111] text-xs font-bold flex items-center gap-1.5 hover:bg-[#B8E600] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Design
          </Link>
        )}
      </div>
    </div>
  );
}

function ShopCatalogContent() {
  const params = useSearchParams();
  const initialCat = (params.get("category") as GarmentType) || "all";
  const { products } = useApp();

  const [category, setCategory] = useState<GarmentType | "all">(initialCat);
  const [sizeFilter, setSizeFilter] = useState<ProductSize | "all">("all");
  const [customFilter, setCustomFilter] = useState<
    "all" | "custom" | "ready"
  >("all");
  const [maxPrice, setMaxPrice] = useState(120);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.type !== category) return false;
      if (sizeFilter !== "all" && !p.sizes.includes(sizeFilter)) return false;
      if (customFilter === "custom" && !p.isCustomizable) return false;
      if (customFilter === "ready" && p.isCustomizable) return false;
      if (p.basePrice > maxPrice) return false;
      return true;
    });
  }, [products, category, sizeFilter, customFilter, maxPrice]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">
            Collection 2026
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-1">
            Shop Blanks & Drops
          </h1>
        </div>
        <p className="text-sm text-neutral-500">
          Showing <span className="font-bold text-[#111111] dark:text-white">{filtered.length}</span>{" "}
          garment{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Category
          </span>
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCategory(c.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === c.value
                  ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                  : "bg-[#F8F9FA] dark:bg-[#202020] text-neutral-700 dark:text-neutral-300 hover:bg-black/5"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-black/8 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mr-1">
              Type:
            </span>
            {(
              [
                ["all", "All"],
                ["custom", "Customizable"],
                ["ready", "Ready-Made"],
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setCustomFilter(val)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  customFilter === val
                    ? "bg-[#111111] text-white border-[#111111] dark:bg-white dark:text-[#111111]"
                    : "border-black/12 dark:border-white/12 text-neutral-600 dark:text-neutral-300"
                }`}
              >
                {lbl}
              </button>
            ))}

            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 ml-3 mr-1">
              Size:
            </span>
            <select
              value={sizeFilter}
              onChange={(e) =>
                setSizeFilter(e.target.value as ProductSize | "all")
              }
              className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F8F9FA] dark:bg-[#202020] border border-black/12 dark:border-white/12 focus:outline-none"
            >
              {ALL_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s === "all" ? "Any Size" : s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-neutral-500 whitespace-nowrap">
              Max Price: <strong className="text-[#111111] dark:text-white">${maxPrice}</strong>
            </span>
            <input
              type="range"
              min={25}
              max={120}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-[#111111] dark:accent-[#CCFF00] w-36"
            />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-black/20 dark:border-white/20 p-16 text-center space-y-3">
          <p className="font-display font-bold text-xl">No matching apparel</p>
          <p className="text-sm text-neutral-500">
            Try clearing your price or category filter to view all silhouettes.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSizeFilter("all");
              setCustomFilter("all");
              setMaxPrice(120);
            }}
            className="px-5 py-2 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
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
