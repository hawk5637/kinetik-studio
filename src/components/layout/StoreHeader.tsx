"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  User as UserIcon,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { useApp } from "@/components/providers/AppProvider";
import { CartDrawer } from "./CartDrawer";
import { AuthModal } from "./AuthModal";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/studio", label: "Design Studio", badge: "LIVE" },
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
      <header className="sticky top-0 z-40 glass border-b border-black/8 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-[#CCFF00] text-[#CCFF00] dark:text-[#111111] flex items-center justify-center font-display font-extrabold text-sm tracking-tight transition-transform group-hover:scale-105">
              {BRAND_CONFIG.name.slice(0, 1)}
            </span>
            <span className="font-display font-extrabold text-lg tracking-wider">
              {BRAND_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    active
                      ? "bg-[#111111] text-white dark:bg-white dark:text-[#111111]"
                      : "text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  {item.href === "/studio" && (
                    <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#CCFF00]" />
                  )}
                  {item.label}
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#CCFF00] text-[#111111] leading-none">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/producer/dashboard"
              className="ml-2 px-3.5 py-2 rounded-full text-xs font-semibold border border-black/15 dark:border-white/15 text-neutral-700 dark:text-neutral-200 hover:border-[#111111] dark:hover:border-[#CCFF00] transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Producer Ops
            </Link>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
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
                  <span className="w-5 h-5 rounded-full bg-[#CCFF00] text-[#111111] flex items-center justify-center text-[10px] font-bold">
                    {currentUser.avatarInitials}
                  </span>
                  <span className="hidden sm:inline max-w-[90px] truncate">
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
              className="h-9 px-3.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] flex items-center gap-2 text-xs font-bold hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-4 h-4" />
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
