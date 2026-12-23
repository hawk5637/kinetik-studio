"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { useApp } from "@/components/providers/AppProvider";

const OPS_NAV = [
  { href: "/producer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/producer/orders", label: "Print Queue", icon: ClipboardList },
  { href: "/producer/inventory", label: "Inventory", icon: Boxes },
];

export function ProducerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    hydrated,
    currentUser,
    loginAsRole,
    darkMode,
    toggleDarkMode,
    logout,
  } = useApp();

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
        Loading Producer Portal...
      </div>
    );
  }

  // Strict role-based route protection
  if (!currentUser || currentUser.role !== "producer") {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-[#141414] border border-white/10 p-8 text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#CCFF00] text-[#111111] flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#CCFF00]">
              Protected Route · Role Guard
            </p>
            <h1 className="font-display font-extrabold text-2xl">
              Producer Access Required
            </h1>
            <p className="text-sm text-neutral-400">
              {currentUser
                ? `You are signed in as a Customer (${currentUser.email}). Switch to a Producer / Admin account to inspect print tickets and manage inventory.`
                : "Sign in with a Producer / Admin account to access the manufacturing dashboard, raw print assets, and stock controls."}
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => loginAsRole("producer")}
              className="w-full py-3.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#B8E600] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Enter as Producer Demo (ops@producer.demo)
            </button>
            <Link
              href="/"
              className="block w-full py-3 rounded-full border border-white/15 text-xs font-semibold text-neutral-300 hover:bg-white/5 transition-colors"
            >
              ← Return to Customer Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F4F5F7] dark:bg-[#0A0A0A] text-[#111111] dark:text-[#F4F4F5]">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] p-5 justify-between sticky top-0 h-screen">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Link href="/producer/dashboard" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#CCFF00] text-[#111111] flex items-center justify-center font-display font-extrabold text-sm">
                {BRAND_CONFIG.name.slice(0, 1)}
              </span>
              <div>
                <p className="font-display font-extrabold text-sm tracking-wider leading-none">
                  {BRAND_CONFIG.name}
                </p>
                <p className="text-[10px] font-mono text-neutral-500 mt-1">
                  PRODUCER OPS
                </p>
              </div>
            </Link>
          </div>

          <nav className="space-y-1.5">
            {OPS_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between px-2">
            <div className="min-w-0">
              <p className="text-xs font-bold truncate">{currentUser.name}</p>
              <p className="text-[10px] text-neutral-500 truncate">
                {currentUser.email}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-3.5 h-3.5 text-[#CCFF00]" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex-1 py-2 rounded-xl border border-black/12 dark:border-white/12 text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <ArrowLeft className="w-3 h-3" />
              Store
            </Link>
            <button
              type="button"
              onClick={logout}
              className="px-3 py-2 rounded-xl border border-black/12 dark:border-white/12 text-[11px] font-semibold text-neutral-500 hover:text-red-500"
            >
              Exit
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Producer Header */}
        <header className="md:hidden sticky top-0 z-30 glass border-b border-black/10 dark:border-white/10 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#CCFF00] text-[#111111] flex items-center justify-center font-display font-extrabold text-xs">
              {BRAND_CONFIG.name.slice(0, 1)}
            </span>
            <span className="font-mono text-xs font-bold">PRODUCER OPS</span>
          </div>
          <div className="flex items-center gap-1.5">
            {OPS_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`p-2 rounded-lg ${
                    active
                      ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                      : "text-neutral-500"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </Link>
              );
            })}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="p-2 rounded-lg border border-black/10 dark:border-white/10"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#CCFF00]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
