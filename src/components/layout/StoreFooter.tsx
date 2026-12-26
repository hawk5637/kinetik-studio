"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";

export function StoreFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B0B] mt-20 pb-28 md:pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Newsletter */}
        <div className="md:col-span-5 space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#0D0D0D] dark:bg-[#CCFF00] text-[#CCFF00] dark:text-[#0D0D0D] flex items-center justify-center font-display font-extrabold text-sm">
              {BRAND_CONFIG.name.slice(0, 1)}
            </span>
            <span className="font-display font-extrabold text-lg tracking-wider">
              {BRAND_CONFIG.name}
            </span>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-sm leading-relaxed">
            {BRAND_CONFIG.subTagline}
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex items-center gap-2 max-w-sm"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Drop alerts · enter email"
              className="flex-1 h-11 px-4 rounded-full border border-black/15 dark:border-white/15 bg-[#F8F9FA] dark:bg-[#141414] text-xs focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
            />
            <button
              type="submit"
              className="h-11 px-5 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] text-xs font-bold flex items-center gap-1.5 flex-shrink-0 hover:opacity-90"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Joined
                </>
              ) : (
                <>
                  Notify
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Navigation Columns */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
            Shop
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/shop?category=tshirt" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Oversized Tees
              </Link>
            </li>
            <li>
              <Link href="/shop?category=hoodie" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Hoodies
              </Link>
            </li>
            <li>
              <Link href="/shop?category=tote" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Totes &amp; Caps
              </Link>
            </li>
            <li>
              <Link href="/studio" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Design Studio
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
            Account
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/cart" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Shopping Bag
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                India Checkout
              </Link>
            </li>
            <li>
              <Link href="/account" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Orders &amp; Designs
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
            Production Floor
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/producer/dashboard" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Producer Dashboard
              </Link>
            </li>
            <li>
              <Link href="/producer/orders" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Print Queue &amp; Tickets
              </Link>
            </li>
            <li>
              <Link href="/producer/inventory" className="text-neutral-600 dark:text-neutral-300 hover:underline">
                Catalog &amp; Stock
              </Link>
            </li>
          </ul>
          <p className="text-[11px] font-mono text-neutral-500 pt-2">
            {BRAND_CONFIG.location}
          </p>
        </div>
      </div>

      {/* Subtle Bottom Wordmark Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
        <span>© 2026 {BRAND_CONFIG.legalName}. All rights reserved.</span>
        <span className="font-mono text-[11px]">
          Pan-India Dispatch · 12% GST Invoiced · {BRAND_CONFIG.supportEmail}
        </span>
      </div>
    </footer>
  );
}
