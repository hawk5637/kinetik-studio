import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/brand";

export function StoreFooter() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0D0D0D] mt-20 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-[#CCFF00] text-[#CCFF00] dark:text-[#111111] flex items-center justify-center font-display font-extrabold text-sm">
              {BRAND_CONFIG.name.slice(0, 1)}
            </span>
            <span className="font-display font-extrabold text-lg tracking-wider">
              {BRAND_CONFIG.name}
            </span>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            {BRAND_CONFIG.subTagline}
          </p>
          <p className="text-xs font-mono text-neutral-500">
            {BRAND_CONFIG.location} · {BRAND_CONFIG.supportEmail}
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
            Customer
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/shop" className="hover:underline">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:underline">
                Custom Design Studio
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:underline">
                Orders & Saved Designs
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
            Production
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/producer/dashboard" className="hover:underline">
                Producer Dashboard
              </Link>
            </li>
            <li>
              <Link href="/producer/orders" className="hover:underline">
                Print Queue & Tickets
              </Link>
            </li>
            <li>
              <Link href="/producer/inventory" className="hover:underline">
                Catalog & Stock
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/8 dark:border-white/10 py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
        <span>© 2026 {BRAND_CONFIG.legalName}. All rights reserved.</span>
        <span>Built for direct-to-garment & screen-print fulfillment.</span>
      </div>
    </footer>
  );
}
