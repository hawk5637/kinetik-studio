"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Home, ShoppingBag, ShoppingCart, Sparkles, User } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount } = useApp();

  const leftItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/shop", label: "Shop", icon: ShoppingBag },
  ];
  const rightItems = [
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge: cartCount },
    { href: "/account", label: "Account", icon: User },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pointer-events-none">
      <div className="pointer-events-auto h-16 rounded-3xl bg-white/85 dark:bg-[#111111]/85 backdrop-blur-xl border border-black/10 dark:border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.16)] flex items-center justify-around px-1">
        {leftItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`min-w-[56px] h-12 flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                active
                  ? "text-[#0D0D0D] dark:text-[#CCFF00]"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : ""}`} />
              <span className="text-[10px] font-semibold tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Center Floating Studio Pill */}
        <Link
          href="/studio"
          className="-mt-7 w-14 h-14 rounded-full bg-[#CCFF00] text-[#0D0D0D] shadow-[0_8px_24px_rgba(204,255,0,0.45)] border-4 border-[#F8F9FA] dark:border-[#0A0A0A] flex flex-col items-center justify-center active:scale-95 transition-transform"
          aria-label="Open Custom Design Studio"
        >
          <Sparkles className="w-5 h-5 stroke-[2.4]" />
          <span className="text-[8px] font-extrabold uppercase tracking-tighter leading-none mt-0.5">
            Studio
          </span>
        </Link>

        {rightItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative min-w-[56px] h-12 flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                active
                  ? "text-[#0D0D0D] dark:text-[#CCFF00]"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : ""}`} />
                <AnimatePresence>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <motion.span
                      key={item.badge}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                      className="absolute -top-2 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#0D0D0D] text-[#CCFF00] dark:bg-[#CCFF00] dark:text-[#0D0D0D] text-[9px] font-mono font-bold flex items-center justify-center"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="text-[10px] font-semibold tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
