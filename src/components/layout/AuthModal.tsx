"use client";

import React, { useState } from "react";
import { LogOut, ShieldCheck, User as UserIcon, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { BRAND_CONFIG } from "@/lib/brand";

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    currentUser,
    loginAsRole,
    loginWithEmail,
    registerCustomer,
    logout,
  } = useApp();

  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "signin") {
      const ok = loginWithEmail(email);
      if (!ok) {
        setError(
          "No account found for that email. Try maya@customer.demo or ops@producer.demo."
        );
      }
    } else {
      if (!name.trim() || !email.trim()) {
        setError("Please enter your name and email.");
        return;
      }
      registerCustomer(name, email);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
              {BRAND_CONFIG.name} Access
            </p>
            <h2 className="font-display font-bold text-2xl mt-1">
              {currentUser ? "Active Session" : "Sign In to Continue"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser && (
          <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] border border-black/8 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#CCFF00] text-[#111111] flex items-center justify-center font-bold text-sm">
                {currentUser.avatarInitials}
              </span>
              <div>
                <p className="font-semibold text-sm">{currentUser.name}</p>
                <p className="text-xs text-neutral-500">{currentUser.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#111111] text-white dark:bg-white dark:text-[#111111]">
                  {currentUser.role}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="px-3 py-2 rounded-full text-xs font-semibold border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Out
            </button>
          </div>
        )}

        {/* Instant Role Demo Buttons */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
            One-Click Demo Accounts
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => loginAsRole("customer")}
              className="p-3.5 rounded-2xl border border-black/10 dark:border-white/10 hover:border-[#111111] dark:hover:border-[#CCFF00] text-left transition-all bg-[#F8F9FA] dark:bg-[#1A1A1A]"
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <UserIcon className="w-4 h-4" />
                Customer
              </div>
              <p className="text-[11px] text-neutral-500 mt-1">
                maya@customer.demo
              </p>
            </button>
            <button
              type="button"
              onClick={() => loginAsRole("producer")}
              className="p-3.5 rounded-2xl border border-[#111111] dark:border-[#CCFF00]/60 text-left transition-all bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <ShieldCheck className="w-4 h-4" />
                Producer / Admin
              </div>
              <p className="text-[11px] opacity-75 mt-1">ops@producer.demo</p>
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-black/10 dark:border-white/10" />
          </div>
          <div className="relative flex justify-center text-[11px] uppercase tracking-widest">
            <span className="bg-white dark:bg-[#141414] px-3 text-neutral-500">
              or with email
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "register" && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
          />
          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111] font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            {mode === "signin" ? "Sign In" : "Create Customer Account"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode(mode === "signin" ? "register" : "signin");
              setError("");
            }}
            className="w-full text-xs text-neutral-500 hover:underline pt-1"
          >
            {mode === "signin"
              ? "Need a customer account? Register"
              : "Already have an account? Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
