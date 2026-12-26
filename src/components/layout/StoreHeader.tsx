"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Moon,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Truck,
  User as UserIcon,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { useApp } from "@/components/providers/AppProvider";
import { CartDrawer } from "./CartDrawer";
import { AuthModal } from "./AuthModal";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/studio", label: "Studio", badge: "LIVE" },
  { href: "/account", label: "Account" },
];

export function StoreHeader() {
  const pathname = usePathname();
  const {
    darkMode,
    toggleDarkMode,
    cartCount,
    setCartOpen,
    currentUser,
    setAuthModalOpen,
  } = useApp();

  return (
    <>
      {/* Slim Announcement Bar */}
      <div className="bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] text-[10px] sm:text-[11px] font-mono font-semibold tracking-wider uppercase">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-center gap-4 overflow-hidden whitespace-nowrap">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3 h-3 text-[#CCFF00] dark:text-[#0D0D0D]" />
            Free Shipping Above ₹999
          </span>
          <span className="opacity-35">·</span>
          <span className="hidden sm:inline">UPI (GPay / PhonePe / Paytm) &amp; COD</span>
          <span className="hidden sm:inline opacity-35">·</span>
          <span>12% GST Tax Invoice</span>
        </div>
      </div>

      {/* Main 3-Zone Sticky Glass Header */}
      <header className="sticky top-0 z-40 glass border-b border-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 grid grid-cols-2 md:grid-cols-3 items-center gap-4">
          {/* Left: Brand Mark */}
          <div className="flex items-center">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-xl bg-[#0D0D0D] dark:bg-[#CCFF00] text-[#CCFF00] dark:text-[#0D0D0D] flex items-center justify-center font-display font-extrabold text-sm transition-transform group-hover:scale-105">
                {BRAND_CONFIG.name.slice(0, 1)}
              </span>
              <span className="font-display font-extrabold text-lg tracking-wider">
                {BRAND_CONFIG.name}
              </span>
            </Link>
          </div>

          {/* Center: Floating Pill Nav */}
          <nav className="hidden md:flex items-center justify-center">
            <div className="inline-flex items-center p-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/10">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                      active
                        ? "text-white dark:text-[#0D0D0D]"
                        : "text-neutral-600 dark:text-neutral-300 hover:text-[#0D0D0D] dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-nav-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0D0D0D] dark:bg-[#CCFF00] -z-0"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {item.href === "/studio" && (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {item.label}
                      {item.badge && !active && (
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[#CCFF00] text-[#0D0D0D] leading-none">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center justify-end gap-2">
            <Link
              href="/producer/dashboard"
              className="hidden lg:inline-flex h-9 px-3.5 rounded-full items-center gap-1.5 text-[11px] font-mono font-semibold border border-black/12 dark:border-white/12 text-neutral-700 dark:text-neutral-300 hover:border-[#0D0D0D] dark:hover:border-[#CCFF00] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              OPS
            </Link>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-full flex items-center justify-center border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#CCFF00]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="h-9 px-3 rounded-full flex items-center gap-2 border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-xs font-semibold"
            >
              {currentUser ? (
                <>
                  <span className="w-5 h-5 rounded-full bg-[#CCFF00] text-[#0D0D0D] flex items-center justify-center text-[10px] font-bold">
                    {currentUser.avatarInitials}
                  </span>
                  <span className="hidden sm:inline max-w-[84px] truncate">
                    {currentUser.name.split(" ")[0]}
                  </span>
                </>
              ) : (
                <>
                  <UserIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              className="h-9 px-3.5 rounded-full bg-[#0D0D0D] text-white dark:bg-[#CCFF00] dark:text-[#0D0D0D] flex items-center gap-2 text-xs font-mono font-bold hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
      <CartDrawer />
      <AuthModal />
    </>
  );
}
