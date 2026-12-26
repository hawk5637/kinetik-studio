"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bold,
  Check,
  ImagePlus,
  Italic,
  Layers,
  Lock,
  RotateCcw,
  Save,
  Shirt,
  ShoppingBag,
  Sparkles,
  Trash2,
  Type,
  Unlock,
  Upload,
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import {
  GARMENT_LABELS,
  GARMENT_PRINT_ZONES,
  garmentSvgToDataUrl,
} from "@/lib/garment-mockups";
import { STICKER_LIBRARY } from "@/lib/stickers";
import { useApp } from "@/components/providers/AppProvider";
import { formatINR } from "@/lib/commerce";
import type {
  ColorOption,
  CustomDesign,
  GarmentType,
  ProductSize,
  RawAsset,
} from "@/lib/types";

type FabricModule = typeof import("fabric");

interface LayerEntry {
  uid: string;
  label: string;
  kind: "text" | "upload" | "sticker";
  locked: boolean;
}

const STUDIO_GARMENTS: GarmentType[] = ["tshirt", "hoodie", "longsleeve", "tote"];

const GARMENT_BASE_PRICES: Record<GarmentType, number> = {
  tshirt: 899,
  hoodie: 2099,
  longsleeve: 1099,
  tote: 399,
  cap: 449,
};

const STUDIO_COLORS: ColorOption[] = [
  { name: "Obsidian", hex: "#141414" },
  { name: "Chalk", hex: "#F4F4F0" },
  { name: "Acid Lime", hex: "#CCFF00" },
  { name: "Cobalt", hex: "#2563EB" },
  { name: "Washed Ash", hex: "#D4D4D8" },
  { name: "Forest", hex: "#1F3D31" },
  { name: "Raw Ecru", hex: "#EDE8DD" },
  { name: "Rust", hex: "#9A3412" },
];

const FONT_OPTIONS = [
  { label: "Syne Display", value: "Syne" },
  { label: "Plus Jakarta", value: "Plus Jakarta Sans" },
  { label: "Inter Clean", value: "Inter" },
  { label: "Mono Industrial", value: "Courier New" },
  { label: "Editorial Serif", value: "Georgia" },
];

const CANVAS_W = 500;
const CANVAS_H = 520;

export function DesignStudio() {
  const searchParams = useSearchParams();
  const { products, customDesigns, saveDesign, addCustomDesignToCart, currentUser, notify } =
    useApp();

  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<FabricModule | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fcRef = useRef<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Per-side persisted JSON + raw asset metadata map
  const sideJsonRef = useRef<{ front: string | null; back: string | null }>({
    front: null,
    back: null,
  });
  const assetMetaRef = useRef<
    Map<
      string,
      {
        name: string;
        type: "upload" | "sticker" | "text";
        url?: string;
        mimeType?: string;
        widthPx: number;
        heightPx: number;
      }
    >
  >(new Map());

  const [garmentType, setGarmentType] = useState<GarmentType>("tshirt");
  const [garmentColor, setGarmentColor] = useState<ColorOption>(STUDIO_COLORS[0]);
  const [size, setSize] = useState<ProductSize>("L");
  const [side, setSide] = useState<"front" | "back">("front");
  const [designName, setDesignName] = useState("Untitled Drop 01");
  const [notes, setNotes] = useState("");

  const [activeToolTab, setActiveToolTab] = useState<
    "garment" | "upload" | "text" | "stickers" | "layers"
  >("garment");

  // Text editor controls
  const [textInput, setTextInput] = useState("KINETIK 26");
  const [fontFamily, setFontFamily] = useState("Syne");
  const [textColor, setTextColor] = useState("#CCFF00");
  const [fontSize, setFontSize] = useState(28);
  const [isBold, setIsBold] = useState(true);
  const [isItalic, setIsItalic] = useState(false);
  const [textAlign, setTextAlign] = useState<"left" | "center" | "right">("center");

  // Canvas inspection state
  const [layers, setLayers] = useState<LayerEntry[]>([]);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [hasFrontObjects, setHasFrontObjects] = useState(false);
  const [hasBackObjects, setHasBackObjects] = useState(false);
  const [hasSleevePrint, setHasSleevePrint] = useState(false);
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);

  // Initialize query params
  useEffect(() => {
    const typeParam = searchParams.get("type") as GarmentType | null;
    const productIdParam = searchParams.get("productId");
    const colorParam = searchParams.get("color");
    const designIdParam = searchParams.get("designId");

    if (designIdParam) {
      const found = customDesigns.find((d) => d.id === designIdParam);
      if (found) {
        setGarmentType(found.garmentType);
        setGarmentColor(found.garmentColor);
        setSize(found.size);
        setDesignName(`${found.name} (Edit)`);
        setNotes(found.notes ?? "");
        return;
      }
    }

    if (productIdParam) {
      const prod = products.find((p) => p.id === productIdParam);
      if (prod && STUDIO_GARMENTS.includes(prod.type)) {
        setGarmentType(prod.type);
        if (colorParam) {
          const match = prod.colors.find(
            (c) => c.name.toLowerCase() === colorParam.toLowerCase()
          );
          if (match) setGarmentColor(match);
          else if (prod.colors[0]) setGarmentColor(prod.colors[0]);
        } else if (prod.colors[0]) {
          setGarmentColor(prod.colors[0]);
        }
      }
    } else if (typeParam && STUDIO_GARMENTS.includes(typeParam)) {
      setGarmentType(typeParam);
    }
  }, [searchParams, products, customDesigns]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const syncLayers = useCallback((canvas?: any) => {
    const fc = canvas ?? fcRef.current;
    if (!fc) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const objs: any[] = fc.getObjects();
    const list: LayerEntry[] = objs
      .map((obj) => ({
        uid: obj.customUid ?? "unknown",
        label: obj.customLabel ?? (obj.type === "i-text" ? obj.text : "Artwork"),
        kind: (obj.customKind ?? (obj.type === "i-text" ? "text" : "upload")) as
          | "text"
          | "upload"
          | "sticker",
        locked: Boolean(obj.lockMovementX && obj.lockMovementY),
      }))
      .reverse();
    setLayers(list);

    const hasObj = objs.length > 0;
    setSideFlag(hasObj);
  }, []);

  const sideRef = useRef<"front" | "back">("front");
  sideRef.current = side;

  const setSideFlag = (hasObj: boolean) => {
    if (sideRef.current === "front") setHasFrontObjects(hasObj);
    else setHasBackObjects(hasObj);
  };

  // Initialize Fabric.js Canvas
  useEffect(() => {
    let disposed = false;

    async function init() {
      const fabric = await import("fabric");
      if (disposed || !canvasElRef.current) return;
      fabricRef.current = fabric;

      const fc = new fabric.Canvas(canvasElRef.current, {
        width: CANVAS_W,
        height: CANVAS_H,
        preserveObjectStacking: true,
        selection: true,
      });
      fcRef.current = fc;

      const handleSelect = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const active: any = fc.getActiveObject();
        if (!active) {
          setSelectedUid(null);
          return;
        }
        setSelectedUid(active.customUid ?? null);
        if (active.type === "i-text" || active.type === "text") {
          setTextInput(active.text ?? "");
          setFontFamily(active.fontFamily ?? "Syne");
          setTextColor(active.fill ?? "#111111");
          setFontSize(active.fontSize ?? 28);
          setIsBold(active.fontWeight === "bold" || active.fontWeight === "700" || active.fontWeight === "800");
          setIsItalic(active.fontStyle === "italic");
          setTextAlign(active.textAlign ?? "center");
        }
      };

      fc.on("selection:created", handleSelect);
      fc.on("selection:updated", handleSelect);
      fc.on("selection:cleared", () => setSelectedUid(null));
      fc.on("object:added", () => syncLayers(fc));
      fc.on("object:removed", () => syncLayers(fc));
      fc.on("object:modified", () => syncLayers(fc));

      setReady(true);
    }

    init();

    return () => {
      disposed = true;
      if (fcRef.current) {
        fcRef.current.dispose();
        fcRef.current = null;
      }
    };
  }, [syncLayers]);

  // Save current side JSON and switch side cleanly
  const handleSwitchSide = async (nextSide: "front" | "back") => {
    if (nextSide === side || !fcRef.current) return;
    const fc = fcRef.current;
    // Serialize custom properties alongside native Fabric fields
    sideJsonRef.current[side] = JSON.stringify(
      fc.toObject(["customUid", "customLabel", "customKind"])
    );
    if (side === "front") setHasFrontObjects(fc.getObjects().length > 0);
    else setHasBackObjects(fc.getObjects().length > 0);

    fc.clear();
    setSelectedUid(null);
    setSide(nextSide);
    sideRef.current = nextSide;

    const saved = sideJsonRef.current[nextSide];
    if (saved) {
      await fc.loadFromJSON(JSON.parse(saved));
      fc.renderAll();
    }
    syncLayers(fc);
  };

  // Add Text Layer
  const handleAddText = () => {
    const fabric = fabricRef.current;
    const fc = fcRef.current;
    if (!fabric || !fc) return;
    const zone = GARMENT_PRINT_ZONES[garmentType][side];
    const uid = `txt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;

    const textObj = new fabric.IText(textInput.trim() || "YOUR TEXT", {
      left: zone.x + zone.width / 2,
      top: zone.y + zone.height / 2,
      originX: "center",
      originY: "center",
      fontFamily,
      fontSize,
      fontWeight: isBold ? "800" : "400",
      fontStyle: isItalic ? "italic" : "normal",
      fill: textColor,
      textAlign,
      cornerColor: "#CCFF00",
      cornerStrokeColor: "#111111",
      borderColor: "#CCFF00",
      cornerStyle: "circle",
      transparentCorners: false,
      cornerSize: 10,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (textObj as any).customUid = uid;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (textObj as any).customLabel = textInput.trim().slice(0, 18) || "Text Layer";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (textObj as any).customKind = "text";

    assetMetaRef.current.set(uid, {
      name: textInput.trim().slice(0, 24) || "Text Layer",
      type: "text",
      widthPx: Math.round(textObj.width ?? 240),
      heightPx: Math.round(textObj.height ?? 60),
    });

    fc.add(textObj);
    fc.setActiveObject(textObj);
    fc.renderAll();
    syncLayers(fc);
  };

  // Live update currently selected text object
  const applyTextStyle = (
    patch: Partial<{
      text: string;
      fontFamily: string;
      fill: string;
      fontSize: number;
      fontWeight: string;
      fontStyle: string;
      textAlign: string;
    }>
  ) => {
    const fc = fcRef.current;
    if (!fc) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const active: any = fc.getActiveObject();
    if (!active || (active.type !== "i-text" && active.type !== "text")) return;
    active.set(patch);
    if (patch.text) active.customLabel = patch.text.slice(0, 18);
    fc.renderAll();
    syncLayers(fc);
  };

  // Add image (uploaded PNG/JPG/SVG or sticker)
  const addImageToCanvas = async (
    dataUrl: string,
    label: string,
    kind: "upload" | "sticker",
    mimeType = "image/png"
  ) => {
    const fabric = fabricRef.current;
    const fc = fcRef.current;
    if (!fabric || !fc) return;

    const img = await fabric.FabricImage.fromURL(dataUrl);
    const zone = GARMENT_PRINT_ZONES[garmentType][side];
    const maxW = zone.width * 0.78;
    const maxH = zone.height * 0.78;
    const natW = img.width || 400;
    const natH = img.height || 400;
    const scale = Math.min(maxW / natW, maxH / natH, 1);

    const uid = `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    img.set({
      left: zone.x + zone.width / 2,
      top: zone.y + zone.height / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
      cornerColor: "#CCFF00",
      cornerStrokeColor: "#111111",
      borderColor: "#CCFF00",
      cornerStyle: "circle",
      transparentCorners: false,
      cornerSize: 10,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (img as any).customUid = uid;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (img as any).customLabel = label;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (img as any).customKind = kind;

    assetMetaRef.current.set(uid, {
      name: label,
      type: kind,
      url: dataUrl,
      mimeType,
      widthPx: natW,
      heightPx: natH,
    });

    fc.add(img);
    fc.setActiveObject(img);
    fc.renderAll();
    syncLayers(fc);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl === "string") {
        await addImageToCanvas(dataUrl, file.name, "upload", file.type || "image/png");
        notify(`Uploaded ${file.name}`, "accent");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Layer Actions
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const findObjectByUid = (uid: string): any | null => {
    const fc = fcRef.current;
    if (!fc) return null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return fc.getObjects().find((o: any) => o.customUid === uid) ?? null;
  };

  const selectLayer = (uid: string) => {
    const obj = findObjectByUid(uid);
    if (!obj || !fcRef.current) return;
    fcRef.current.setActiveObject(obj);
    fcRef.current.renderAll();
    setSelectedUid(uid);
  };

  const bringForward = (uid: string) => {
    const obj = findObjectByUid(uid);
    if (!obj || !fcRef.current) return;
    fcRef.current.bringObjectForward(obj);
    fcRef.current.renderAll();
    syncLayers();
  };

  const sendBackward = (uid: string) => {
    const obj = findObjectByUid(uid);
    if (!obj || !fcRef.current) return;
    fcRef.current.sendObjectBackwards(obj);
    fcRef.current.renderAll();
    syncLayers();
  };

  const toggleLock = (uid: string) => {
    const obj = findObjectByUid(uid);
    if (!obj || !fcRef.current) return;
    const nextLocked = !(obj.lockMovementX && obj.lockMovementY);
    obj.set({
      lockMovementX: nextLocked,
      lockMovementY: nextLocked,
      lockRotation: nextLocked,
      lockScalingX: nextLocked,
      lockScalingY: nextLocked,
      hasControls: !nextLocked,
    });
    fcRef.current.renderAll();
    syncLayers();
  };

  const deleteLayer = (uid: string) => {
    const obj = findObjectByUid(uid);
    if (!obj || !fcRef.current) return;
    fcRef.current.remove(obj);
    assetMetaRef.current.delete(uid);
    fcRef.current.discardActiveObject();
    fcRef.current.renderAll();
    setSelectedUid(null);
    syncLayers();
  };

  const clearCurrentSide = () => {
    if (!fcRef.current) return;
    fcRef.current.clear();
    sideJsonRef.current[side] = null;
    setSelectedUid(null);
    syncLayers();
  };

  // Render composite preview (Garment SVG + Fabric artwork PNG)
  const renderCompositePreview = async (
    targetSide: "front" | "back",
    canvasJson: string | null
  ): Promise<string | null> => {
    const baseDataUrl = garmentSvgToDataUrl(garmentType, garmentColor.hex, targetSide);

    const out = document.createElement("canvas");
    out.width = CANVAS_W * 2;
    out.height = CANVAS_H * 2;
    const ctx = out.getContext("2d");
    if (!ctx) return baseDataUrl;

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = src;
      });

    try {
      const baseImg = await loadImg(baseDataUrl);
      ctx.drawImage(baseImg, 0, 0, out.width, out.height);

      if (targetSide === side && fcRef.current) {
        fcRef.current.discardActiveObject();
        fcRef.current.renderAll();
        const artUrl = fcRef.current.toDataURL({
          format: "png",
          multiplier: 2,
          enableRetinaScaling: false,
        });
        const artImg = await loadImg(artUrl);
        ctx.drawImage(artImg, 0, 0, out.width, out.height);
      } else if (canvasJson && fabricRef.current) {
        const offEl = document.createElement("canvas");
        offEl.width = CANVAS_W;
        offEl.height = CANVAS_H;
        const offCanvas = new fabricRef.current.StaticCanvas(offEl, {
          width: CANVAS_W,
          height: CANVAS_H,
        });
        await offCanvas.loadFromJSON(JSON.parse(canvasJson));
        offCanvas.renderAll();
        const artUrl = offCanvas.toDataURL({
          format: "png",
          multiplier: 2,
        });
        offCanvas.dispose();
        const artImg = await loadImg(artUrl);
        ctx.drawImage(artImg, 0, 0, out.width, out.height);
      }
    } catch {
      return baseDataUrl;
    }

    return out.toDataURL("image/png");
  };

  // Extract raw printable assets (without garment mockup background)
  const extractRawAssets = (
    targetSide: "front" | "back",
    canvasJson: string | null
  ): RawAsset[] => {
    if (!canvasJson) return [];
    try {
      const parsed = JSON.parse(canvasJson);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const objs: any[] = parsed.objects ?? [];
      return objs.map((obj, idx) => {
        const uid: string = obj.customUid ?? `obj-${targetSide}-${idx}`;
        const meta = assetMetaRef.current.get(uid);
        const isText = obj.type === "i-text" || obj.type === "text" || obj.type === "IText";
        return {
          id: uid,
          name: meta?.name ?? obj.customLabel ?? (isText ? `Text ${idx + 1}` : `Layer ${idx + 1}.png`),
          side: targetSide,
          type: isText ? "text" : meta?.type ?? obj.customKind ?? "upload",
          url: isText ? undefined : meta?.url ?? obj.src,
          mimeType: meta?.mimeType ?? (isText ? undefined : "image/png"),
          widthPx: meta?.widthPx ?? Math.round((obj.width ?? 200) * (obj.scaleX ?? 1)),
          heightPx: meta?.heightPx ?? Math.round((obj.height ?? 200) * (obj.scaleY ?? 1)),
          position: {
            left: Math.round(obj.left ?? 0),
            top: Math.round(obj.top ?? 0),
            scaleX: Number((obj.scaleX ?? 1).toFixed(2)),
            scaleY: Number((obj.scaleY ?? 1).toFixed(2)),
            angle: Math.round(obj.angle ?? 0),
          },
          textSpec: isText
            ? {
                text: obj.text ?? "",
                fontFamily: obj.fontFamily ?? "Syne",
                fontSize: Math.round(obj.fontSize ?? 28),
                fontWeight: String(obj.fontWeight ?? "700"),
                fontStyle: String(obj.fontStyle ?? "normal"),
                fill: String(obj.fill ?? "#111111"),
                textAlign: String(obj.textAlign ?? "center"),
              }
            : undefined,
        };
      });
    } catch {
      return [];
    }
  };

  // Live Pricing (INR)
  const basePrice = GARMENT_BASE_PRICES[garmentType];
  const printBundleFee =
    hasFrontObjects && hasBackObjects
      ? BRAND_CONFIG.printFees.frontAndBackPrint
      : hasFrontObjects
      ? BRAND_CONFIG.printFees.frontPrint
      : hasBackObjects
      ? BRAND_CONFIG.printFees.backOnlyPrint
      : 0;
  const sleeveFee = hasSleevePrint ? BRAND_CONFIG.printFees.sleevePrint : 0;
  const totalUnitPrice = basePrice + printBundleFee + sleeveFee;

  const handleSaveAndAdd = async () => {
    if (!fcRef.current) return;
    setSaving(true);

    // Sync active side JSON
    const activeJson = JSON.stringify(
      fcRef.current.toObject(["customUid", "customLabel", "customKind"])
    );
    sideJsonRef.current[side] =
      fcRef.current.getObjects().length > 0 ? activeJson : null;

    const frontJson = sideJsonRef.current.front;
    const backJson = sideJsonRef.current.back;
    const frontHas = Boolean(frontJson && (JSON.parse(frontJson).objects?.length ?? 0) > 0);
    const backHas = Boolean(backJson && (JSON.parse(backJson).objects?.length ?? 0) > 0);

    if (!frontHas && !backHas) {
      notify("Add at least one text, upload, or sticker layer first.", "error");
      setSaving(false);
      return;
    }

    const frontPreviewUrl = await renderCompositePreview("front", frontJson);
    const backPreviewUrl = await renderCompositePreview("back", backJson);
    const rawAssets = [
      ...extractRawAssets("front", frontJson),
      ...extractRawAssets("back", backJson),
    ];

    const matchingProduct = products.find((p) => p.type === garmentType);
    const design: CustomDesign = {
      id: `dsn-${Date.now()}`,
      name: designName.trim() || `${GARMENT_LABELS[garmentType]} Custom`,
      userId: currentUser?.id ?? "usr-customer-1",
      productId: matchingProduct?.id ?? "prod-tee-01",
      garmentType,
      garmentColor,
      size,
      frontCanvasJSON: frontJson,
      backCanvasJSON: backJson,
      frontPreviewUrl,
      backPreviewUrl,
      rawAssets,
      hasFrontPrint: frontHas,
      hasBackPrint: backHas,
      hasSleevePrint,
      unitPrice:
        basePrice +
        (frontHas && backHas
          ? BRAND_CONFIG.printFees.frontAndBackPrint
          : frontHas
          ? BRAND_CONFIG.printFees.frontPrint
          : backHas
          ? BRAND_CONFIG.printFees.backOnlyPrint
          : 0) +
        (hasSleevePrint ? BRAND_CONFIG.printFees.sleevePrint : 0),
      notes: notes.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    await saveDesign(design);
    addCustomDesignToCart(design, 1);
    setSaving(false);
  };

  const zone = GARMENT_PRINT_ZONES[garmentType][side];
  const activeBgUrl = garmentSvgToDataUrl(garmentType, garmentColor.hex, side);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-24 md:pb-12">
      {/* Studio Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFF00] text-[#111111] text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3" />
            Live Studio
          </span>
          <input
            value={designName}
            onChange={(e) => setDesignName(e.target.value)}
            aria-label="Design name"
            className="font-display font-bold text-xl sm:text-2xl bg-transparent border-b border-transparent hover:border-black/20 dark:hover:border-white/20 focus:border-[#CCFF00] focus:outline-none px-1 py-0.5"
          />
        </div>

        {/* Front / Back Toggle + Price */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 rounded-full bg-white dark:bg-[#161616] border border-black/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => handleSwitchSide("front")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 ${
                side === "front"
                  ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                  : "text-neutral-500"
              }`}
            >
              Front
              {hasFrontObjects && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] dark:bg-[#111111]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSide("back")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 ${
                side === "back"
                  ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                  : "text-neutral-500"
              }`}
            >
              Back
              {hasBackObjects && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] dark:bg-[#111111]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleSaveAndAdd}
            disabled={saving || !ready}
            className="px-5 py-2.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-xs tracking-wide flex items-center gap-2 hover:bg-[#B8E600] transition-colors shadow-md disabled:opacity-60"
          >
            <ShoppingBag className="w-4 h-4" />
            {saving
              ? "Exporting Print Files..."
              : `Save & Add to Bag · ${formatINR(totalUnitPrice)}`}
          </button>
        </div>
      </div>

      {/* Main 3-Column Studio Grid (Canvas first on mobile!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: Glassmorphism Tools Toolbar */}
        <div className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 glass-strong rounded-3xl overflow-hidden flex flex-col">
          {/* Tool Tabs */}
          <div className="grid grid-cols-5 border-b border-black/10 dark:border-white/10 p-1.5 gap-1">
            {(
              [
                ["garment", Shirt, "Blank"],
                ["upload", Upload, "Upload"],
                ["text", Type, "Text"],
                ["stickers", ImagePlus, "Art"],
                ["layers", Layers, "Layers"],
              ] as const
            ).map(([key, Icon, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveToolTab(key)}
                className={`py-2.5 rounded-2xl flex flex-col items-center gap-1 text-[10px] font-bold transition-colors ${
                  activeToolTab === key
                    ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                    : "text-neutral-500 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Active Tool Panel */}
          <div className="p-5 space-y-5 max-h-[540px] overflow-y-auto">
            {activeToolTab === "garment" && (
              <>
                <div className="space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                    Garment Silhouette
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {STUDIO_GARMENTS.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setGarmentType(type)}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          garmentType === type
                            ? "border-[#111111] bg-[#111111] text-white dark:border-[#CCFF00] dark:bg-[#CCFF00] dark:text-[#111111]"
                            : "border-black/10 dark:border-white/10 hover:border-black/30"
                        }`}
                      >
                        <p className="text-xs font-bold leading-snug">
                          {GARMENT_LABELS[type]}
                        </p>
                        <p className="text-[10px] font-mono opacity-75 mt-0.5">
                          Base {formatINR(GARMENT_BASE_PRICES[type])}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                      Base Color
                    </p>
                    <span className="text-[11px] font-mono">
                      {garmentColor.name}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {STUDIO_COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        onClick={() => setGarmentColor(c)}
                        className={`h-10 rounded-xl border flex items-center justify-center transition-transform ${
                          garmentColor.name === c.name
                            ? "ring-2 ring-offset-2 ring-[#111111] dark:ring-[#CCFF00] dark:ring-offset-[#141414] scale-105"
                            : "border-black/15 dark:border-white/15"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {garmentColor.name === c.name && (
                          <Check
                            className={`w-4 h-4 ${
                              c.hex === "#141414" ||
                              c.hex === "#1F3D31" ||
                              c.hex === "#2563EB" ||
                              c.hex === "#9A3412"
                                ? "text-white"
                                : "text-[#111111]"
                            }`}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                    Garment Size
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(garmentType === "tote"
                      ? (["OS"] as ProductSize[])
                      : (["XS", "S", "M", "L", "XL", "XXL"] as ProductSize[])
                    ).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                          size === s
                            ? "bg-[#111111] text-white border-[#111111] dark:bg-[#CCFF00] dark:text-[#111111] dark:border-[#CCFF00]"
                            : "border-black/12 dark:border-white/12"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeToolTab === "upload" && (
              <div className="space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  Upload Print Artwork
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-10 px-4 rounded-2xl border-2 border-dashed border-black/20 dark:border-white/20 hover:border-[#CCFF00] transition-colors flex flex-col items-center gap-2 text-center bg-[#F8F9FA]/60 dark:bg-white/[0.03]"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#CCFF00] text-[#111111] flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-bold">
                    Drop PNG, SVG, or JPG
                  </span>
                  <span className="text-xs text-neutral-500">
                    Original high-res file is preserved separately for the
                    Producer Print Ticket.
                  </span>
                </button>
              </div>
            )}

            {activeToolTab === "text" && (
              <div className="space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  Typography Tool
                </p>
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    applyTextStyle({ text: e.target.value });
                  }}
                  placeholder="Enter custom text..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-transparent text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500">
                    Font Family
                  </label>
                  <select
                    value={fontFamily}
                    onChange={(e) => {
                      setFontFamily(e.target.value);
                      applyTextStyle({ fontFamily: e.target.value });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1A1A1A] text-sm"
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">Font Size</span>
                    <span className="font-mono">{fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={64}
                    value={fontSize}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setFontSize(val);
                      applyTextStyle({ fontSize: val });
                    }}
                    className="w-full accent-[#111111] dark:accent-[#CCFF00]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <label className="text-xs font-semibold text-neutral-500">
                      Color
                    </label>
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => {
                        setTextColor(e.target.value);
                        applyTextStyle({ fill: e.target.value });
                      }}
                      className="w-9 h-8 rounded-lg cursor-pointer border border-black/15"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isBold;
                        setIsBold(next);
                        applyTextStyle({ fontWeight: next ? "800" : "400" });
                      }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                        isBold
                          ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                          : "border-black/15 dark:border-white/15"
                      }`}
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isItalic;
                        setIsItalic(next);
                        applyTextStyle({
                          fontStyle: next ? "italic" : "normal",
                        });
                      }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                        isItalic
                          ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                          : "border-black/15 dark:border-white/15"
                      }`}
                    >
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ["left", AlignLeft],
                      ["center", AlignCenter],
                      ["right", AlignRight],
                    ] as const
                  ).map(([val, Icon]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setTextAlign(val);
                        applyTextStyle({ textAlign: val });
                      }}
                      className={`py-2 rounded-lg flex items-center justify-center border ${
                        textAlign === val
                          ? "bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111]"
                          : "border-black/15 dark:border-white/15"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddText}
                  className="w-full py-3 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] font-bold text-xs"
                >
                  + Add Text to {side === "front" ? "Front" : "Back"}
                </button>
              </div>
            )}

            {activeToolTab === "stickers" && (
              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  Studio Graphic Library
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {STICKER_LIBRARY.map((stk) => (
                    <button
                      key={stk.id}
                      type="button"
                      onClick={() =>
                        addImageToCanvas(
                          stk.dataUrl,
                          `${stk.id}.svg`,
                          "sticker",
                          "image/svg+xml"
                        )
                      }
                      className="p-3 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1E1E1E] hover:border-[#CCFF00] transition-all flex flex-col items-center gap-2 group"
                    >
                      <div className="w-full h-20 flex items-center justify-center bg-[#F8F9FA] dark:bg-[#2A2A2A] rounded-xl p-2">
                        <img
                          src={stk.dataUrl}
                          alt={stk.label}
                          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <span className="text-[11px] font-semibold truncate w-full text-center">
                        {stk.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeToolTab === "layers" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                    {side === "front" ? "Front" : "Back"} Layers ({layers.length})
                  </p>
                  {layers.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCurrentSide}
                      className="text-[11px] font-semibold text-red-500 flex items-center gap-1 hover:underline"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Clear
                    </button>
                  )}
                </div>

                {layers.length === 0 ? (
                  <p className="text-xs text-neutral-500 py-8 text-center">
                    No layers on the {side} print zone yet. Upload art, add
                    text, or pick a sticker.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {layers.map((layer) => (
                      <div
                        key={layer.uid}
                        onClick={() => selectLayer(layer.uid)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          selectedUid === layer.uid
                            ? "border-[#111111] bg-[#CCFF00]/20 dark:border-[#CCFF00]"
                            : "border-black/10 dark:border-white/10"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">
                            {layer.label}
                          </p>
                          <p className="text-[10px] uppercase font-mono text-neutral-500">
                            {layer.kind}
                          </p>
                        </div>
                        <div
                          className="flex items-center gap-0.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            title="Bring Forward"
                            onClick={() => bringForward(layer.uid)}
                            className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Send Backward"
                            onClick={() => sendBackward(layer.uid)}
                            className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title={layer.locked ? "Unlock" : "Lock"}
                            onClick={() => toggleLock(layer.uid)}
                            className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10"
                          >
                            {layer.locked ? (
                              <Lock className="w-3.5 h-3.5 text-amber-500" />
                            ) : (
                              <Unlock className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            onClick={() => deleteLayer(layer.uid)}
                            className="p-1.5 rounded hover:bg-red-500/15 text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* CENTER: Interactive Fabric.js Canvas Workspace */}
        <div className="order-1 lg:order-2 lg:col-span-5 xl:col-span-6 lg:sticky lg:top-24 flex flex-col items-center">
          <div className="w-full rounded-3xl bg-[#ECEEF1] dark:bg-[#121212] border border-black/10 dark:border-white/10 p-4 sm:p-6 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Subtle Studio Grid */}
            <div
              className="absolute inset-0 opacity-40 dark:opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(17,17,17,0.18) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 w-full flex items-center justify-between mb-3 text-[11px] font-mono text-neutral-500">
              <span>
                {GARMENT_LABELS[garmentType].toUpperCase()} · {side.toUpperCase()} VIEW
              </span>
              <span>
                PRINT ZONE: {zone.label.toUpperCase()} ({zone.physicalSize})
              </span>
            </div>

            {/* Layered Mockup + Fabric Canvas */}
            <div className="relative z-10 w-full max-w-[500px] aspect-[500/520] flex items-center justify-center select-none">
              <img
                src={activeBgUrl}
                alt="Garment mockup"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                draggable={false}
              />

              {/* Dashed Safe Print Area Guide */}
              <div
                className="absolute border border-dashed border-[#CCFF00]/80 rounded-lg pointer-events-none shadow-[0_0_0_1px_rgba(17,17,17,0.25)]"
                style={{
                  left: `${(zone.x / CANVAS_W) * 100}%`,
                  top: `${(zone.y / CANVAS_H) * 100}%`,
                  width: `${(zone.width / CANVAS_W) * 100}%`,
                  height: `${(zone.height / CANVAS_H) * 100}%`,
                }}
              />

              {/* Fabric Interactive Layer */}
              <div className="absolute inset-0 flex items-center justify-center [&_.canvas-container]:!w-full [&_.canvas-container]:!h-full [&_canvas]:!w-full [&_canvas]:!h-full">
                <canvas ref={canvasElRef} width={CANVAS_W} height={CANVAS_H} />
              </div>
            </div>

            <div className="relative z-10 mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-neutral-500">
              <span>Drag, resize & rotate inside the dashed print zone</span>
              {selectedUid && (
                <button
                  type="button"
                  onClick={() => deleteLayer(selectedUid)}
                  className="px-2.5 py-1 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete Selected
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Live Price Calculator & Production Notes */}
        <div className="order-3 lg:col-span-3 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-5 space-y-4">
            <h3 className="font-display font-bold text-lg">Print Spec &amp; Price</h3>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">
                  {GARMENT_LABELS[garmentType]} ({size})
                </span>
                <span className="font-mono font-semibold">{formatINR(basePrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">
                  {hasFrontObjects && hasBackObjects
                    ? "Front + Back Bundle"
                    : hasFrontObjects
                    ? "Front Print"
                    : hasBackObjects
                    ? "Back Print"
                    : "Print Add-on"}
                </span>
                <span className="font-mono font-semibold">
                  {printBundleFee > 0 ? `+${formatINR(printBundleFee)}` : "₹0"}
                </span>
              </div>

              <label className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F8F9FA] dark:bg-[#1D1D1D] cursor-pointer text-xs">
                <span className="flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={hasSleevePrint}
                    onChange={(e) => setHasSleevePrint(e.target.checked)}
                    className="accent-[#CCFF00] w-4 h-4"
                  />
                  Sleeve Print Add-on
                </span>
                <span className="font-mono font-bold">+{formatINR(100)}</span>
              </label>

              <div className="pt-3 border-t border-black/10 dark:border-white/10 flex justify-between items-baseline">
                <span className="font-bold">Unit Total</span>
                <span className="font-mono font-extrabold text-2xl">
                  {formatINR(totalUnitPrice)}
                </span>
              </div>
              <p className="text-[10px] text-neutral-500 text-right">
                Inclusive of 12% GST · Free shipping &gt; ₹999
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">
                Production Notes for Printer
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Soft-hand water-based ink, center 2 inches below collar..."
                className="w-full px-3 py-2 rounded-xl border border-black/12 dark:border-white/12 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveAndAdd}
              disabled={saving || !ready}
              className="w-full py-3.5 rounded-full bg-[#111111] text-white dark:bg-[#CCFF00] dark:text-[#111111] font-bold text-xs tracking-wide flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? "Capturing Print Assets..." : "Save Design & Add to Cart"}
            </button>

            <div className="p-3 rounded-2xl bg-[#F8F9FA] dark:bg-[#1D1D1D] text-[11px] text-neutral-500 space-y-1 leading-relaxed">
              <p className="font-bold text-[#111111] dark:text-white">
                Captured on Save:
              </p>
              <p>✓ Front & Back composite mockup PNGs</p>
              <p>✓ Raw Fabric.js JSON coordinates</p>
              <p>✓ Standalone print-ready asset files</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
