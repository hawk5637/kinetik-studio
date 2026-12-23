"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  DollarSign,
  PackageCheck,
  Printer,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PrintTicketModal } from "@/components/producer/PrintTicketModal";
import { formatINR } from "@/lib/commerce";
import type { Order } from "@/lib/types";

export default function ProducerDashboardPage() {
  const { orders, products } = useApp();
  const [inspectOrder, setInspectOrder] = useState<Order | null>(null);

  const metrics = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + o.totalAmount, 0);
    const pendingCustom = orders.filter(
      (o) => o.orderType === "Custom Print" && o.status === "Pending"
    ).length;
    const readyMadeCount = orders.filter(
      (o) => o.orderType === "Standard Stock"
    ).length;
    const activePrintJobs = orders.filter(
      (o) => o.status === "In Printing" || o.status === "Quality Check"
    ).length;

    const lowStockAlerts: { productTitle: string; variant: string; qty: number }[] = [];
    for (const prod of products) {
      for (const [key, qty] of Object.entries(prod.stock)) {
        if (qty <= 8) {
          lowStockAlerts.push({
            productTitle: prod.title,
            variant: key.replace(":", " · "),
            qty,
          });
        }
      }
    }

    return {
      totalRevenue,
      pendingCustom,
      readyMadeCount,
      activePrintJobs,
      lowStockAlerts,
    };
  }, [orders, products]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
            Floor Telemetry · Live
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
            Producer Dashboard
          </h1>
        </div>
        <Link
          href="/producer/orders"
          className="px-5 py-2.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] text-xs font-bold flex items-center gap-2 self-start"
        >
          Open Print Queue
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Revenue",
            value: formatINR(metrics.totalRevenue),
            sub: `${orders.length} total orders`,
            icon: DollarSign,
            highlight: true,
          },
          {
            label: "Pending Custom Orders",
            value: String(metrics.pendingCustom),
            sub: "Awaiting prepress",
            icon: Sparkles,
          },
          {
            label: "Ready-Made Orders",
            value: String(metrics.readyMadeCount),
            sub: "Standard stock dispatch",
            icon: PackageCheck,
          },
          {
            label: "Active Print Jobs",
            value: String(metrics.activePrintJobs),
            sub: "In Printing / QC",
            icon: Printer,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className={`rounded-3xl p-6 border space-y-4 ${
                kpi.highlight
                  ? "bg-[#111111] text-white border-[#111111] dark:bg-[#CCFF00] dark:text-[#111111] dark:border-[#CCFF00]"
                  : "bg-white dark:bg-[#141414] border-black/8 dark:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold opacity-75">{kpi.label}</p>
                <Icon className="w-4 h-4 opacity-80" />
              </div>
              <div>
                <p className="font-display font-extrabold text-3xl">
                  {kpi.value}
                </p>
                <p className="text-[11px] opacity-65 mt-1">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders + Bottleneck Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">
              Recent Production Orders
            </h2>
            <Link
              href="/producer/orders"
              className="text-xs font-bold hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-2.5">
            {orders.slice(0, 6).map((order) => (
              <div
                key={order.id}
                onClick={() => setInspectOrder(order)}
                className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1B1B1B] border border-transparent hover:border-black/15 dark:hover:border-[#CCFF00]/50 flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm">
                      {order.orderNumber}
                    </span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">
                      {order.orderType}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">
                    {order.customerName} · {order.items.length} item(s)
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#CCFF00]/30 text-[#111111] dark:text-[#CCFF00]">
                    {order.status}
                  </span>
                  <span className="font-mono font-bold text-sm text-right">
                    {formatINR(order.totalAmount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/10 p-6 space-y-4">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Bottleneck & Stock Alerts
          </h2>

          {metrics.lowStockAlerts.length === 0 ? (
            <p className="text-xs text-neutral-500">
              All blank garment stock levels are healthy.
            </p>
          ) : (
            <div className="space-y-2.5">
              {metrics.lowStockAlerts.slice(0, 5).map((alert, i) => (
                <div
                  key={`${alert.productTitle}-${i}`}
                  className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold truncate">{alert.productTitle}</p>
                    <p className="text-amber-700 dark:text-amber-300">
                      {alert.variant}
                    </p>
                  </div>
                  <span className="font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500 text-white">
                    {alert.qty} left
                  </span>
                </div>
              ))}
            </div>
          )}

          <Link
            href="/producer/inventory"
            className="block w-full py-2.5 text-center rounded-full border border-black/15 dark:border-white/15 text-xs font-bold hover:bg-black/5 dark:hover:bg-white/5"
          >
            Restock Blank Inventory
          </Link>
        </div>
      </div>

      {inspectOrder && (
        <PrintTicketModal
          order={inspectOrder}
          onClose={() => setInspectOrder(null)}
        />
      )}
    </div>
  );
}
