"use client";

import React from "react";
import { garmentSvgToDataUrl } from "@/lib/garment-mockups";
import type { GarmentType } from "@/lib/types";

interface GarmentPreviewProps {
  type: GarmentType;
  colorHex: string;
  side?: "front" | "back";
  customPreviewUrl?: string | null;
  className?: string;
  alt?: string;
}

export function GarmentPreview({
  type,
  colorHex,
  side = "front",
  customPreviewUrl,
  className = "w-full h-full object-contain",
  alt = "Apparel preview",
}: GarmentPreviewProps) {
  const src = customPreviewUrl || garmentSvgToDataUrl(type, colorHex, side);
  return <img src={src} alt={alt} className={className} draggable={false} />;
}
