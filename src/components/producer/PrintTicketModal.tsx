"use client";

import React, { useState } from "react";
import {
  Code2,
  Download,
  FileText,
  Printer,
  Truck,
  X,
} from "lucide-react";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { GARMENT_LABELS } from "@/lib/garment-mockups";
import { formatINR } from "@/lib/commerce";
import { useApp } from "@/components/providers/AppProvider";
import type { Order, OrderStatus, RawAsset } from "@/lib/types";

const STATUS_OPTIONS: OrderStatus[] = [
  "Pending",
  "In Printing",
  "Quality Check",
  "Packaged",
  "Shipped",
];

function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function downloadJson(jsonString: string, filename: string) {
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename);
  URL.revokeObjectURL(url);
}

export function PrintTicketModal({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  const { updateOrder, notify } = useApp();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [tracking, setTracking] = useState(order.trackingNumber ?? "");
  const [saving, setSaving] = useState(false);

  const customItems = order.items.filter((i) => i.isCustom && i.customDesign);
  const primaryDesign = customItems[0]?.customDesign;

  const handleSaveStatus = async () => {
    setSaving(true);
    await updateOrder(order.id, status, tracking.trim() || undefined);
    setSaving(false);
  };

  const handleDownloadAsset = (asset: RawAsset) => {
    if (asset.url) {
      triggerDownload(asset.url, `${order.orderNumber}-${asset.side}-${asset.name}`);
      notify(`Downloaded ${asset.name}`, "accent");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] rounded-3xl bg-white dark:bg-[#121212] border border-black/10 dark:border-white/15 shadow-2xl overflow-hidden flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#F8F9FA] dark:bg-[#161616]">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#CCFF00] text-[#111111] flex items-center justify-center">
              <Printer className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display font-extrabold text-lg leading-none">
                Print Ticket · {order.orderNumber}
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                {order.customerName} ({order.customerEmail}) ·{" "}
                {order.orderType}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Split-Screen Content */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Exact Mockup Previews */}
          <div className="lg:col-span-6 p-6 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 space-y-5">
            {primaryDesign ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                    Placement Preview (Front & Back)
                  </h3>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/10">
                    {GARMENT_LABELS[primaryDesign.garmentType]} · Size{" "}
                    {primaryDesign.size}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#F4F5F7] dark:bg-[#1B1B1B] border border-black/8 dark:border-white/10 p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-mono uppercase font-bold text-neutral-500">
                      <span>Front View</span>
                      <span>
                        {primaryDesign.hasFrontPrint ? "PRINT" : "BLANK"}
                      </span>
                    </div>
                    <div className="aspect-[500/520]">
                      <GarmentPreview
                        type={primaryDesign.garmentType}
                        colorHex={primaryDesign.garmentColor.hex}
                        side="front"
                        customPreviewUrl={primaryDesign.frontPreviewUrl}
                      />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F7] dark:bg-[#1B1B1B] border border-black/8 dark:border-white/10 p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-mono uppercase font-bold text-neutral-500">
                      <span>Back View</span>
                      <span>
                        {primaryDesign.hasBackPrint ? "PRINT" : "BLANK"}
                      </span>
                    </div>
                    <div className="aspect-[500/520]">
                      <GarmentPreview
                        type={primaryDesign.garmentType}
                        colorHex={primaryDesign.garmentColor.hex}
                        side="back"
                        customPreviewUrl={primaryDesign.backPreviewUrl}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-neutral-500">Garment Blank</p>
                    <p className="font-bold mt-0.5">
                      {GARMENT_LABELS[primaryDesign.garmentType]}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Color Lot</p>
                    <div className="flex items-center gap-1.5 font-bold mt-0.5">
                      <span
                        className="w-3 h-3 rounded-full border border-black/25"
                        style={{
                          backgroundColor: primaryDesign.garmentColor.hex,
                        }}
                      />
                      {primaryDesign.garmentColor.name} (
                      {primaryDesign.garmentColor.hex})
                    </div>
                  </div>
                  <div>
                    <p className="text-neutral-500">Size / Qty</p>
                    <p className="font-bold mt-0.5">
                      {primaryDesign.size} · ×{customItems[0].quantity}
                    </p>
                  </div>
                </div>

                {(order.notes || primaryDesign.notes) && (
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs space-y-1">
                    <p className="font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      Customer Production Notes
                    </p>
                    <p className="text-amber-950 dark:text-amber-100 leading-relaxed">
                      {order.notes || primaryDesign.notes}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Standard Stock Line Items
                </h3>
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1B1B1B] flex items-center gap-4"
                  >
                    <div className="w-20 h-20 rounded-xl bg-white dark:bg-[#222] p-2">
                      <GarmentPreview
                        type={item.type}
                        colorHex={item.color.hex}
                      />
                    </div>
                    <div className="text-sm space-y-0.5">
                      <p className="font-bold">{item.title}</p>
                      <p className="text-xs text-neutral-500">
                        {item.color.name} · Size {item.size} · Qty{" "}
                        {item.quantity}
                      </p>
                      <p className="font-mono font-bold">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Production Assets Panel + Pipeline Status */}
          <div className="lg:col-span-6 p-6 space-y-6">
            {/* Pipeline Updater */}
            <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#181818] border border-black/10 dark:border-white/10 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  Production Pipeline Control
                </h3>
                <span className="text-[11px] font-mono text-neutral-500">
                  Syncs live to customer
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-500">
                    Order Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as OrderStatus)}
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] text-sm font-semibold"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-500">
                    Tracking Number
                  </label>
                  <input
                    value={tracking}
                    onChange={(e) => setTracking(e.target.value)}
                    placeholder="e.g. 1Z999AA10123..."
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] text-sm font-mono"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveStatus}
                disabled={saving}
                className="w-full py-2.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-xs hover:bg-[#B8E600] transition-colors"
              >
                {saving
                  ? "Updating Pipeline..."
                  : "Save Status & Notify Customer"}
              </button>
            </div>

            {/* Raw Print-Ready Assets */}
            {primaryDesign && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                    Production Assets Panel ({primaryDesign.rawAssets.length})
                  </h3>
                  <div className="flex gap-1.5">
                    {primaryDesign.frontCanvasJSON && (
                      <button
                        type="button"
                        onClick={() =>
                          downloadJson(
                            primaryDesign.frontCanvasJSON!,
                            `${order.orderNumber}-front-canvas.json`
                          )
                        }
                        className="px-2.5 py-1 rounded-lg border border-black/15 dark:border-white/15 text-[10px] font-mono font-bold flex items-center gap-1 hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Code2 className="w-3 h-3" />
                        Front JSON
                      </button>
                    )}
                    {primaryDesign.backCanvasJSON && (
                      <button
                        type="button"
                        onClick={() =>
                          downloadJson(
                            primaryDesign.backCanvasJSON!,
                            `${order.orderNumber}-back-canvas.json`
                          )
                        }
                        className="px-2.5 py-1 rounded-lg border border-black/15 dark:border-white/15 text-[10px] font-mono font-bold flex items-center gap-1 hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Code2 className="w-3 h-3" />
                        Back JSON
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {primaryDesign.rawAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="p-3.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#181818] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {asset.url ? (
                            <div className="w-12 h-12 rounded-xl bg-[repeating-conic-gradient(#e5e7eb_0%_25%,#fff_0%_50%)] dark:bg-[repeating-conic-gradient(#27272a_0%_25%,#18181b_0%_50%)] bg-[length:12px_12px] p-1 flex items-center justify-center flex-shrink-0 border border-black/10">
                              <img
                                src={asset.url}
                                alt={asset.name}
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-[#111111] text-[#CCFF00] flex items-center justify-center font-display font-bold text-lg flex-shrink-0">
                              Aa
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">
                              {asset.name}
                            </p>
                            <p className="text-[10px] font-mono uppercase text-neutral-500">
                              {asset.side} · {asset.type} · {asset.widthPx}×
                              {asset.heightPx}px
                            </p>
                          </div>
                        </div>

                        {asset.url && (
                          <button
                            type="button"
                            onClick={() => handleDownloadAsset(asset)}
                            className="px-3 py-2 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-[11px] font-bold flex items-center gap-1.5 flex-shrink-0 hover:opacity-90"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Raw File
                          </button>
                        )}
                      </div>

                      {/* Exact Production Spec Chips */}
                      <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                          POS X:{asset.position.left} Y:{asset.position.top}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                          SCALE {asset.position.scaleX}×
                        </span>
                        <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                          ROT {asset.position.angle}°
                        </span>
                        {asset.textSpec && (
                          <>
                            <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-300 font-bold">
                              &quot;{asset.textSpec.text}&quot;
                            </span>
                            <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                              FONT {asset.textSpec.fontFamily} (
                              {asset.textSpec.fontSize}px)
                            </span>
                            <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 flex items-center gap-1">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/20"
                                style={{ backgroundColor: asset.textSpec.fill }}
                              />
                              {asset.textSpec.fill}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-xs text-neutral-500 pt-2 border-t border-black/10 dark:border-white/10">
              <p className="font-semibold text-[#111111] dark:text-white mb-0.5">
                Ship To:
              </p>
              <p>{order.shippingAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
