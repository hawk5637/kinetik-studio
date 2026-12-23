"use client";

import React, { useState } from "react";
import { Minus, Plus, PlusCircle, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { formatINR } from "@/lib/commerce";
import type { GarmentType, Product, ProductSize } from "@/lib/types";

export default function ProducerInventoryPage() {
  const { products, upsertProduct } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("Heavyweight blank · Studio grade");
  const [type, setType] = useState<GarmentType>("tshirt");
  const [basePrice, setBasePrice] = useState(48);
  const [isCustomizable, setIsCustomizable] = useState(true);

  const adjustStock = async (product: Product, stockKey: string, delta: number) => {
    const nextQty = Math.max(0, (product.stock[stockKey] ?? 0) + delta);
    await upsertProduct({
      ...product,
      stock: { ...product.stock, [stockKey]: nextQty },
    });
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const sizes: ProductSize[] =
      type === "tote" || type === "cap" ? ["OS"] : ["S", "M", "L", "XL"];
    const stock: Record<string, number> = {};
    sizes.forEach((s) => {
      stock[`Obsidian:${s}`] = 20;
      stock[`Chalk:${s}`] = 15;
    });
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim(),
      type,
      basePrice: Number(basePrice) || 45,
      colors: [
        { name: "Obsidian", hex: "#141414" },
        { name: "Chalk", hex: "#F4F4F0" },
      ],
      sizes,
      stock,
      isCustomizable,
      badge: "New Blank",
      description: "Added from the Producer Inventory Manager.",
    };
    await upsertProduct(newProduct);
    setTitle("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
            Stock Control
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
            Catalog & Inventory Manager
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-xs flex items-center gap-2 self-start hover:bg-[#B8E600]"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      <div className="space-y-5">
        {products.map((product) => {
          const entries = Object.entries(product.stock);
          const totalUnits = entries.reduce((sum, [, qty]) => sum + qty, 0);
          return (
            <div
              key={product.id}
              className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] p-1.5 flex-shrink-0">
                    <GarmentPreview
                      type={product.type}
                      colorHex={product.colors[0].hex}
                    />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg">
                      {product.title}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      <span className="font-mono font-semibold">{formatINR(product.basePrice)}</span> · {product.type.toUpperCase()} ·{" "}
                      {product.isCustomizable
                        ? "Customizable Blank"
                        : "Ready-Made Only"}
                    </p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full font-mono text-xs font-bold bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]">
                  {totalUnits} units in stock
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 pt-2">
                {entries.map(([key, qty]) => {
                  const [colorName, size] = key.split(":");
                  return (
                    <div
                      key={key}
                      className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs ${
                        qty <= 8
                          ? "border-amber-300 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-500/30"
                          : "border-black/8 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#1B1B1B]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{colorName}</p>
                        <p className="text-[10px] font-mono text-neutral-500">
                          Size {size}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => adjustStock(product, key, -1)}
                          className="w-6 h-6 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:bg-black/5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustStock(product, key, 1)}
                          className="w-6 h-6 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:bg-black/5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleCreateProduct}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/15 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl">
                Add Catalog Product
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Product Title</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 300 GSM Pocket Tee"
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Subtitle</label>
              <input
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Garment Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as GarmentType)}
                  className="w-full px-3 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1B1B1B] text-sm"
                >
                  <option value="tshirt">T-Shirt</option>
                  <option value="hoodie">Hoodie</option>
                  <option value="longsleeve">Long Sleeve</option>
                  <option value="tote">Tote Bag</option>
                  <option value="cap">Cap</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Base Price (₹ INR)</label>
                <input
                  type="number"
                  min={5}
                  value={basePrice}
                  onChange={(e) => setBasePrice(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={isCustomizable}
                onChange={(e) => setIsCustomizable(e.target.checked)}
                className="accent-[#CCFF00] w-4 h-4"
              />
              Enable in Custom Design Studio
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-sm hover:bg-[#B8E600]"
            >
              Create Product & Seed Stock
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
