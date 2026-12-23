import React, { Suspense } from "react";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { DesignStudio } from "@/components/studio/DesignStudio";

export default function StudioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="p-16 text-center text-sm text-neutral-500">
              Initializing Fabric.js Design Studio...
            </div>
          }
        >
          <DesignStudio />
        </Suspense>
      </main>
      <MobileBottomNav />
    </div>
  );
}
