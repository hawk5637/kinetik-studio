import type { GarmentType } from "./types";

export interface PrintZone {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  physicalSize: string;
}

export const GARMENT_PRINT_ZONES: Record<
  GarmentType,
  { front: PrintZone; back: PrintZone }
> = {
  tshirt: {
    front: { x: 165, y: 155, width: 170, height: 220, label: "Center Chest", physicalSize: "11\" × 14\"" },
    back: { x: 160, y: 145, width: 180, height: 240, label: "Full Back", physicalSize: "12\" × 16\"" },
  },
  hoodie: {
    front: { x: 175, y: 178, width: 150, height: 150, label: "Upper Chest", physicalSize: "10\" × 10\"" },
    back: { x: 162, y: 170, width: 176, height: 215, label: "Full Back", physicalSize: "12\" × 15\"" },
  },
  longsleeve: {
    front: { x: 170, y: 155, width: 160, height: 215, label: "Center Chest", physicalSize: "11\" × 14\"" },
    back: { x: 165, y: 145, width: 170, height: 235, label: "Full Back", physicalSize: "12\" × 16\"" },
  },
  tote: {
    front: { x: 155, y: 215, width: 190, height: 195, label: "Front Face", physicalSize: "11\" × 11\"" },
    back: { x: 155, y: 215, width: 190, height: 195, label: "Back Face", physicalSize: "11\" × 11\"" },
  },
  cap: {
    front: { x: 175, y: 190, width: 150, height: 95, label: "Crown Embroidery", physicalSize: "5\" × 2.5\"" },
    back: { x: 190, y: 235, width: 120, height: 60, label: "Rear Arch", physicalSize: "4\" × 1.8\"" },
  },
};

export const GARMENT_LABELS: Record<GarmentType, string> = {
  tshirt: "Heavyweight Tee",
  hoodie: "Oversized Hoodie",
  longsleeve: "Boxy Long Sleeve",
  tote: "Canvas Tote Bag",
  cap: "6-Panel Cap",
};

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function isLightColor(hex: string): boolean {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

/**
 * Generates a realistic layered vector SVG garment mockup with subtle shading,
 * seams, ribbing, and folds for any color. Works instantaneously offline and
 * renders razor-sharp in both storefront cards and the Fabric.js studio.
 */
export function buildGarmentSvg(
  type: GarmentType,
  colorHex: string,
  side: "front" | "back" = "front"
): string {
  const light = isLightColor(colorHex);
  const strokeColor = light ? "rgba(17,17,17,0.18)" : "rgba(255,255,255,0.14)";
  const seamColor = light ? "rgba(17,17,17,0.12)" : "rgba(255,255,255,0.1)";
  const shadowColor = light ? "rgba(0,0,0,0.12)" : "rgba(0,0,0,0.45)";
  const highlightColor = light ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)";
  const interiorShade = light ? "rgba(0,0,0,0.09)" : "rgba(0,0,0,0.55)";

  let body = "";

  if (type === "tshirt") {
    const neckPath =
      side === "front"
        ? `M194 74 C216 112, 284 112, 306 74 L298 68 C278 96, 222 96, 202 68 Z`
        : `M194 74 C216 90, 284 90, 306 74 L298 68 C278 80, 222 80, 202 68 Z`;
    const neckInner =
      side === "front"
        ? `M202 68 C222 96, 278 96, 298 68 C276 62, 224 62, 202 68 Z`
        : `M202 68 C222 80, 278 80, 298 68 C276 62, 224 62, 202 68 Z`;

    body = `
      <path d="M194 74 L126 98 L44 186 L104 236 L142 198 L142 468 L358 468 L358 198 L396 236 L456 186 L374 98 L306 74 C284 90 216 90 194 74 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M194 74 L126 98 L44 186 L104 236 L142 198 L142 468 L358 468 L358 198 L396 236 L456 186 L374 98 L306 74 Z"
            fill="url(#drape)" opacity="0.7"/>
      <path d="${neckInner}" fill="${interiorShade}"/>
      <path d="${neckPath}" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.5"/>
      <line x1="142" y1="454" x2="358" y2="454" stroke="${seamColor}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M142 198 C148 164, 150 132, 134 102" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M358 198 C352 164, 350 132, 366 102" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M62 200 L108 228" stroke="${seamColor}" stroke-width="1.4" stroke-dasharray="3 3"/>
      <path d="M438 200 L392 228" stroke="${seamColor}" stroke-width="1.4" stroke-dasharray="3 3"/>
      <path d="M180 260 Q186 355 174 452" fill="none" stroke="${highlightColor}" stroke-width="10" opacity="0.22" stroke-linecap="round"/>
      <path d="M322 250 Q314 345 330 450" fill="none" stroke="${shadowColor}" stroke-width="12" opacity="0.18" stroke-linecap="round"/>
      ${side === "front" ? `<rect x="234" y="88" width="32" height="12" rx="2" fill="${light ? "#111" : "#fff"}" opacity="0.14"/>` : ""}
    `;
  } else if (type === "hoodie") {
    body = `
      <!-- Hood -->
      <path d="M174 102 C170 46, 206 24, 250 24 C294 24, 330 46, 326 102 C310 120, 190 120, 174 102 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2"/>
      <path d="M192 98 C192 54, 218 40, 250 40 C282 40, 308 54, 308 98 C288 124, 212 124, 192 98 Z"
            fill="${side === "front" ? interiorShade : colorHex}" opacity="${side === "front" ? "1" : "0.9"}"/>
      <!-- Body + dropped sleeves -->
      <path d="M180 100 L118 118 L46 290 L66 420 L112 414 L132 238 L138 456 L362 456 L368 238 L388 414 L434 420 L454 290 L382 118 L320 100 C294 128, 206 128, 180 100 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M180 100 L118 118 L46 290 L66 420 L112 414 L132 238 L138 456 L362 456 L368 238 L388 414 L434 420 L454 290 L382 118 L320 100 Z"
            fill="url(#drape)" opacity="0.65"/>
      <!-- Waist & cuff ribbing -->
      <rect x="138" y="432" width="224" height="32" rx="6" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.6"/>
      <rect x="138" y="432" width="224" height="32" rx="6" fill="${shadowColor}" opacity="0.18"/>
      <path d="M64 402 L114 396 L112 422 L66 428 Z" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.4"/>
      <path d="M436 402 L386 396 L388 422 L434 428 Z" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.4"/>
      <!-- Shoulders & seam lines -->
      <path d="M132 238 C140 194, 140 156, 128 122" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M368 238 C360 194, 360 156, 372 122" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      ${
        side === "front"
          ? `
        <!-- Drawstrings -->
        <path d="M224 114 C220 144, 218 168, 222 188" fill="none" stroke="${light ? "#222" : "#eee"}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M276 114 C280 144, 282 168, 278 188" fill="none" stroke="${light ? "#222" : "#eee"}" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Kangaroo Pocket -->
        <path d="M174 338 L326 338 L342 422 L158 422 Z" fill="${shadowColor}" opacity="0.08" stroke="${seamColor}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M174 338 L158 422" stroke="${seamColor}" stroke-width="2"/>
        <path d="M326 338 L342 422" stroke="${seamColor}" stroke-width="2"/>
        `
          : `
        <!-- Back hood seam -->
        <path d="M250 26 L250 108" stroke="${seamColor}" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M180 100 C210 130, 290 130, 320 100" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
        `
      }
      <path d="M184 220 Q188 310 176 410" fill="none" stroke="${highlightColor}" stroke-width="10" opacity="0.18" stroke-linecap="round"/>
      <path d="M320 218 Q314 318 328 415" fill="none" stroke="${shadowColor}" stroke-width="12" opacity="0.16" stroke-linecap="round"/>
    `;
  } else if (type === "longsleeve") {
    const neckPath =
      side === "front"
        ? `M198 76 C218 110, 282 110, 302 76 L295 70 C276 96, 224 96, 205 70 Z`
        : `M198 76 C218 92, 282 92, 302 76 L295 70 C276 82, 224 82, 205 70 Z`;
    body = `
      <path d="M198 76 L124 102 L48 278 L66 430 L108 426 L138 228 L144 468 L356 468 L362 228 L392 426 L434 430 L452 278 L376 102 L302 76 C280 94, 220 94, 198 76 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M198 76 L124 102 L48 278 L66 430 L108 426 L138 228 L144 468 L356 468 L362 228 L392 426 L434 430 L452 278 L376 102 L302 76 Z"
            fill="url(#drape)" opacity="0.65"/>
      <path d="M205 70 C224 96, 276 96, 295 70 C276 62, 224 62, 205 70 Z" fill="${interiorShade}"/>
      <path d="${neckPath}" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.5"/>
      <path d="M64 410 L109 406 L108 430 L66 434 Z" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.3"/>
      <path d="M436 410 L391 406 L392 430 L434 434 Z" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.3"/>
      <line x1="144" y1="454" x2="356" y2="454" stroke="${seamColor}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M138 228 C144 188, 146 144, 134 108" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M362 228 C356 188, 354 144, 366 108" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M180 250 Q186 340 176 446" fill="none" stroke="${highlightColor}" stroke-width="10" opacity="0.2" stroke-linecap="round"/>
      <path d="M322 250 Q314 345 328 446" fill="none" stroke="${shadowColor}" stroke-width="12" opacity="0.16" stroke-linecap="round"/>
    `;
  } else if (type === "tote") {
    body = `
      <!-- Straps -->
      <path d="M180 198 C172 90, 198 48, 250 48 C302 48, 328 90, 320 198"
            fill="none" stroke="${colorHex}" stroke-width="22" stroke-linecap="round"/>
      <path d="M180 198 C172 90, 198 48, 250 48 C302 48, 328 90, 320 198"
            fill="none" stroke="${strokeColor}" stroke-width="2"/>
      <!-- Tote Body -->
      <path d="M114 182 L386 182 L374 468 L126 468 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M114 182 L386 182 L374 468 L126 468 Z" fill="url(#drape)" opacity="0.55"/>
      <!-- Top hem & gusset stitching -->
      <rect x="114" y="182" width="272" height="24" fill="${shadowColor}" opacity="0.1"/>
      <line x1="115" y1="206" x2="385" y2="206" stroke="${seamColor}" stroke-width="1.6" stroke-dasharray="5 3"/>
      <line x1="126" y1="452" x2="374" y2="452" stroke="${seamColor}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <path d="M168 182 L168 206 M192 182 L192 206 M308 182 L308 206 M332 182 L332 206" stroke="${seamColor}" stroke-width="1.5"/>
    `;
  } else {
    // 6-panel cap
    body = `
      <!-- Crown -->
      <path d="M112 288 C112 162, 174 114, 250 114 C326 114, 388 162, 388 288 Z"
            fill="${colorHex}" stroke="${strokeColor}" stroke-width="2"/>
      <path d="M112 288 C112 162, 174 114, 250 114 C326 114, 388 162, 388 288 Z" fill="url(#drape)" opacity="0.65"/>
      <!-- Panel seams -->
      <path d="M250 114 L250 288" stroke="${seamColor}" stroke-width="1.8"/>
      <path d="M250 114 C204 166, 174 226, 168 288" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <path d="M250 114 C296 166, 326 226, 332 288" fill="none" stroke="${seamColor}" stroke-width="1.6"/>
      <!-- Top button -->
      <circle cx="250" cy="114" r="9" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.6"/>
      ${
        side === "front"
          ? `
        <!-- Visor / Brim -->
        <path d="M108 284 C150 256, 350 256, 392 284 C416 332, 398 372, 250 374 C102 372, 84 332, 108 284 Z"
              fill="${colorHex}" stroke="${strokeColor}" stroke-width="2"/>
        <path d="M108 284 C150 256, 350 256, 392 284 C416 332, 398 372, 250 374 C102 372, 84 332, 108 284 Z"
              fill="${shadowColor}" opacity="0.14"/>
        <path d="M126 308 C176 286, 324 286, 374 308" fill="none" stroke="${seamColor}" stroke-width="1.4" stroke-dasharray="4 3"/>
        <path d="M138 332 C182 314, 318 314, 362 332" fill="none" stroke="${seamColor}" stroke-width="1.4" stroke-dasharray="4 3"/>
        `
          : `
        <!-- Rear arch cutout & strap -->
        <path d="M188 288 C188 232, 312 232, 312 288 Z" fill="${interiorShade}"/>
        <rect x="176" y="274" width="148" height="22" rx="4" fill="${colorHex}" stroke="${strokeColor}" stroke-width="1.6"/>
        <rect x="236" y="272" width="28" height="26" rx="4" fill="#A1A1AA" stroke="#52525B" stroke-width="1.2"/>
        `
      }
      <circle cx="194" cy="186" r="4" fill="${seamColor}"/>
      <circle cx="306" cy="186" r="4" fill="${seamColor}"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 520" width="1000" height="1040">
    <defs>
      <linearGradient id="drape" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="${light ? "0.25" : "0.10"}"/>
        <stop offset="48%" stop-color="#000000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="${light ? "0.11" : "0.35"}"/>
      </linearGradient>
    </defs>
    <g filter="drop-shadow(0 18px 26px rgba(0,0,0,0.14))">
      ${body}
    </g>
  </svg>`;
}

export function garmentSvgToDataUrl(
  type: GarmentType,
  colorHex: string,
  side: "front" | "back" = "front"
): string {
  const svg = buildGarmentSvg(type, colorHex, side);
  const encoded =
    typeof window !== "undefined"
      ? window.btoa(unescape(encodeURIComponent(svg)))
      : Buffer.from(svg, "utf-8").toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}
