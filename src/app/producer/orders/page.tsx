"use client";

import React, { useMemo, useState } from "react";
import { Eye, Printer, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PrintTicketModal } from "@/components/producer/PrintTicketModal";
import { GarmentPreview } from "@/components/ui/GarmentPreview";
import { formatINR } from "@/lib/commerce";
import type { Order, OrderStatus } from "@/lib/types";

const STATUS_FILTERS: (OrderStatus | "all")[] = [
  "all",
  "Pending",
  "In Printing",
  "Quality Check",
  "Packaged",
  "Shipped",
];

export default function ProducerOrdersPage() {
  const { orders } = useApp();
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [typeFilter, setTypeFilter] = useState<
    "all" | "Custom Print" | "Standard Stock"
  >("all");
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (typeFilter !== "all" && o.orderType !== typeFilter) return false;
      return true;
    });
  }, [orders, statusFilter, typeFilter]);

  const activeOrder: Order | null = useMemo(
    () => orders.find((o) => o.id === activeOrderId) ?? null,
    [orders, activeOrderId]
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
          Manufacturing Floor
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
          Production Queue & Print Tickets
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          Click any custom order to open the split-screen Print Ticket and
          download raw transparent print files.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                statusFilter === s
                  ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                  : "bg-[#F8F9FA] dark:bg-[#202020] text-neutral-600 dark:text-neutral-300"
              }`}
            >
              {s === "all" ? "All Statuses" : s}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5">
          {(["all", "Custom Print", "Standard Stock"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                typeFilter === t
                  ? "bg-[#111111] text-white border-[#111111] dark:bg-white dark:text-[#111111]"
                  : "border-black/12 dark:border-white/12 text-neutral-500"
              }`}
            >
              {t === "all" ? "All Types" : t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8F9FA] dark:bg-[#1B1B1B] border-b border-black/8 dark:border-white/10 text-[11px] uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-5 py-3.5">Preview</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Total</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8">
              {filtered.map((order) => {
                const firstItem = order.items[0];
                return (
                  <tr
                    key={order.id}
                    onClick={() => setActiveOrderId(order.id)}
                    className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-4 font-mono font-bold">
                      {order.orderNumber}
                      <p className="text-[10px] font-sans font-normal text-neutral-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {firstItem && (
                        <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] dark:bg-[#222] p-1 border border-black/5">
                          <GarmentPreview
                            type={firstItem.type}
                            colorHex={firstItem.color.hex}
                            customPreviewUrl={
                              firstItem.customDesign?.frontPreviewUrl ||
                              firstItem.customDesign?.backPreviewUrl
                            }
                          />
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{order.customerName}</p>
                      <p className="text-xs text-neutral-500">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {order.orderType === "Custom Print" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#CCFF00] text-[#111111]">
                          <Sparkles className="w-3 h-3" />
                          Custom Print
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/5 dark:bg-white/10">
                          Standard Stock
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold border border-black/12 dark:border-white/15">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-mono font-bold">
                      {formatINR(order.totalAmount)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveOrderId(order.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111] text-xs font-bold hover:opacity-90"
                      >
                        {order.orderType === "Custom Print" ? (
                          <>
                            <Printer className="w-3.5 h-3.5" />
                            Inspect Ticket
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {activeOrder && (
        <PrintTicketModal
          order={activeOrder}
          onClose={() => setActiveOrderId(null)}
        />
      )}
    </div>
  );
}
