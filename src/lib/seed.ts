import { garmentSvgToDataUrl } from "./garment-mockups";
import { STICKER_LIBRARY } from "./stickers";
import type { CustomDesign, Order, Product, StoreSnapshot, User } from "./types";

function svgToDataUrl(svg: string): string {
  const encoded =
    typeof window !== "undefined"
      ? window.btoa(unescape(encodeURIComponent(svg)))
      : Buffer.from(svg, "utf-8").toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}

export const SEED_USERS: User[] = [
  {
    id: "usr-customer-1",
    name: "Maya Lin",
    email: "maya@customer.demo",
    role: "customer",
    avatarInitials: "ML",
  },
  {
    id: "usr-producer-1",
    name: "Devon Brooks",
    email: "ops@producer.demo",
    role: "producer",
    avatarInitials: "DB",
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-tee-01",
    title: "280 GSM Heavyweight Boxy Tee",
    subtitle: "Combed organic cotton · Dropped shoulder",
    type: "tshirt",
    basePrice: 42,
    colors: [
      { name: "Obsidian", hex: "#141414" },
      { name: "Chalk", hex: "#F4F4F0" },
      { name: "Acid Lime", hex: "#CCFF00" },
      { name: "Slate", hex: "#64748B" },
      { name: "Cobalt", hex: "#2563EB" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: {
      "Obsidian:S": 24,
      "Obsidian:M": 38,
      "Obsidian:L": 42,
      "Obsidian:XL": 18,
      "Chalk:M": 29,
      "Chalk:L": 33,
      "Chalk:XL": 14,
      "Acid Lime:M": 12,
      "Acid Lime:L": 9,
      "Slate:M": 20,
      "Slate:L": 22,
      "Cobalt:M": 16,
      "Cobalt:L": 15,
    },
    isCustomizable: true,
    badge: "Bestseller",
    gsm: "280 GSM",
    description:
      "Knitted from tight-spun 280 GSM organic jersey with a thick 1.2\" collar rib. Engineered to hold crisp DTG and screen-print inks without warping.",
    featured: true,
  },
  {
    id: "prod-hoodie-01",
    title: "480 GSM Studio Fleece Hoodie",
    subtitle: "French terry · Double-lined hood",
    type: "hoodie",
    basePrice: 88,
    colors: [
      { name: "Obsidian", hex: "#141414" },
      { name: "Washed Ash", hex: "#D4D4D8" },
      { name: "Forest", hex: "#1F3D31" },
      { name: "Cobalt", hex: "#2563EB" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: {
      "Obsidian:M": 26,
      "Obsidian:L": 31,
      "Obsidian:XL": 16,
      "Washed Ash:M": 18,
      "Washed Ash:L": 21,
      "Forest:M": 8,
      "Forest:L": 6,
      "Cobalt:L": 14,
    },
    isCustomizable: true,
    badge: "Flagship",
    gsm: "480 GSM",
    description:
      "Architectural oversized silhouette with zero side-seam twisting and flatlock seams. Heavy brushed interior tuned for chest and full-back prints.",
    featured: true,
  },
  {
    id: "prod-ls-01",
    title: "260 GSM Architectural Long Sleeve",
    subtitle: "Ribbed cuffs · Relaxed fit",
    type: "longsleeve",
    basePrice: 54,
    colors: [
      { name: "Chalk", hex: "#F4F4F0" },
      { name: "Obsidian", hex: "#141414" },
      { name: "Sand", hex: "#D6CEC2" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: {
      "Chalk:S": 12,
      "Chalk:M": 24,
      "Chalk:L": 19,
      "Obsidian:M": 22,
      "Obsidian:L": 20,
      "Sand:M": 11,
      "Sand:L": 7,
    },
    isCustomizable: true,
    badge: "New Drop",
    gsm: "260 GSM",
    description:
      "Substantial year-round jersey with extended ribbed cuffs and a structured chest panel ideal for bold typography or studio badges.",
    featured: true,
  },
  {
    id: "prod-tote-01",
    title: "14 oz Heavy Canvas Carryall Tote",
    subtitle: "Reinforced gusset · Cross-stitched straps",
    type: "tote",
    basePrice: 28,
    colors: [
      { name: "Raw Ecru", hex: "#EDE8DD" },
      { name: "Obsidian", hex: "#141414" },
      { name: "Acid Lime", hex: "#CCFF00" },
    ],
    sizes: ["OS"],
    stock: {
      "Raw Ecru:OS": 64,
      "Obsidian:OS": 42,
      "Acid Lime:OS": 15,
    },
    isCustomizable: true,
    badge: "Studio Ready",
    gsm: "14 OZ",
    description:
      "100% unbleached cotton duck canvas built to carry laptops and vinyl. Generous 11\" × 11\" print zone on both front and back faces.",
    featured: true,
  },
  {
    id: "prod-cap-01",
    title: "Structured 6-Panel Twill Cap",
    subtitle: "Low profile · Brushed metal clasp",
    type: "cap",
    basePrice: 32,
    colors: [
      { name: "Obsidian", hex: "#141414" },
      { name: "Cobalt", hex: "#2563EB" },
      { name: "Bone", hex: "#EAE6DC" },
    ],
    sizes: ["OS"],
    stock: {
      "Obsidian:OS": 35,
      "Cobalt:OS": 19,
      "Bone:OS": 22,
    },
    isCustomizable: false,
    badge: "Ready-Made",
    gsm: "320 GSM",
    description:
      "Curved visor 6-panel cap crafted in crisp brushed cotton twill with tonal eyelet stitching and subtle woven interior tape.",
  },
  {
    id: "prod-tee-02",
    title: "Core Garment-Dyed Utility Tee",
    subtitle: "Pre-shrunk · Vintage pigment wash",
    type: "tshirt",
    basePrice: 46,
    colors: [
      { name: "Graphite", hex: "#374151" },
      { name: "Rust", hex: "#9A3412" },
      { name: "Bone", hex: "#EAE6DC" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: {
      "Graphite:M": 15,
      "Graphite:L": 18,
      "Rust:M": 4,
      "Rust:L": 3,
      "Bone:M": 21,
      "Bone:L": 16,
    },
    isCustomizable: false,
    badge: "Low Stock",
    gsm: "250 GSM",
    description:
      "Enzyme-washed ready-to-wear staple cut slightly cropped with reinforced shoulder taping for daily rotation.",
  },
];

// Composite preview helper for realistic seeded custom designs
function makeCompositePreview(
  type: "tshirt" | "hoodie" | "tote",
  colorHex: string,
  side: "front" | "back",
  overlaySvg: string
): string {
  const baseGarment = garmentSvgToDataUrl(type, colorHex, side);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 520" width="1000" height="1040">
    <image href="${baseGarment}" x="0" y="0" width="500" height="520" />
    ${overlaySvg}
  </svg>`;
  return svgToDataUrl(svg);
}

const seedStarburst = STICKER_LIBRARY.find((s) => s.id === "stk-starburst")!;
const seedBarcode = STICKER_LIBRARY.find((s) => s.id === "stk-barcode")!;
const seedGlobe = STICKER_LIBRARY.find((s) => s.id === "stk-globe")!;

const sampleCustomUploadSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="1200" height="1200">
  <rect x="20" y="20" width="320" height="320" rx="28" fill="#111111" stroke="#CCFF00" stroke-width="10"/>
  <circle cx="180" cy="148" r="76" fill="#CCFF00"/>
  <path d="M104 148 Q180 72 256 148 Q180 224 104 148 Z" fill="#111111"/>
  <circle cx="180" cy="148" r="24" fill="#FFFFFF"/>
  <circle cx="180" cy="148" r="10" fill="#111111"/>
  <text x="180" y="274" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="38" fill="#FFFFFF" letter-spacing="4" text-anchor="middle">NIGHT</text>
  <text x="180" y="310" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="#CCFF00" letter-spacing="9" text-anchor="middle">VISION 09</text>
</svg>`;

const sampleCustomUploadUrl = svgToDataUrl(sampleCustomUploadSvg);

export const SEED_CUSTOM_DESIGNS: CustomDesign[] = [
  {
    id: "dsn-seed-001",
    name: "Night Vision Tour Tee",
    userId: "usr-customer-1",
    productId: "prod-tee-01",
    garmentType: "tshirt",
    garmentColor: { name: "Obsidian", hex: "#141414" },
    size: "L",
    hasFrontPrint: true,
    hasBackPrint: true,
    unitPrice: 42 + 12 + 14,
    notes: "Please use matte white discharge ink on back barcode so it breathes well.",
    frontCanvasJSON: JSON.stringify({
      version: "6.5.4",
      objects: [
        {
          type: "image",
          left: 190,
          top: 175,
          scaleX: 0.34,
          scaleY: 0.34,
          angle: 0,
          name: "night-vision-emblem.svg",
        },
        {
          type: "i-text",
          text: "KINETIK LABS",
          left: 192,
          top: 315,
          fontFamily: "Syne",
          fontSize: 20,
          fontWeight: "800",
          fill: "#CCFF00",
          textAlign: "center",
        },
      ],
    }),
    backCanvasJSON: JSON.stringify({
      version: "6.5.4",
      objects: [
        {
          type: "image",
          left: 185,
          top: 185,
          scaleX: 0.42,
          scaleY: 0.42,
          angle: 0,
          name: "acid-starburst.svg",
        },
        {
          type: "i-text",
          text: "LOS ANGELES · 2026",
          left: 176,
          top: 320,
          fontFamily: "Inter",
          fontSize: 16,
          fontWeight: "700",
          fill: "#FFFFFF",
          textAlign: "center",
        },
      ],
    }),
    frontPreviewUrl: makeCompositePreview(
      "tshirt",
      "#141414",
      "front",
      `<image href="${sampleCustomUploadUrl}" x="190" y="175" width="120" height="120"/>
       <text x="250" y="322" font-family="Arial Black, sans-serif" font-weight="800" font-size="16" letter-spacing="2.5" fill="#CCFF00" text-anchor="middle">KINETIK LABS</text>`
    ),
    backPreviewUrl: makeCompositePreview(
      "tshirt",
      "#141414",
      "back",
      `<image href="${seedStarburst.dataUrl}" x="192" y="180" width="116" height="116"/>
       <text x="250" y="326" font-family="Arial, sans-serif" font-weight="700" font-size="13" letter-spacing="2" fill="#FFFFFF" text-anchor="middle">LOS ANGELES · 2026</text>`
    ),
    rawAssets: [
      {
        id: "ast-101",
        name: "night-vision-emblem.svg",
        side: "front",
        type: "upload",
        url: sampleCustomUploadUrl,
        mimeType: "image/svg+xml",
        widthPx: 1200,
        heightPx: 1200,
        position: { left: 190, top: 175, scaleX: 0.34, scaleY: 0.34, angle: 0 },
      },
      {
        id: "ast-102",
        name: "Front Headline Text",
        side: "front",
        type: "text",
        widthPx: 820,
        heightPx: 120,
        position: { left: 192, top: 315, scaleX: 1, scaleY: 1, angle: 0 },
        textSpec: {
          text: "KINETIK LABS",
          fontFamily: "Syne",
          fontSize: 20,
          fontWeight: "800",
          fontStyle: "normal",
          fill: "#CCFF00",
          textAlign: "center",
        },
      },
      {
        id: "ast-103",
        name: "acid-starburst.svg",
        side: "back",
        type: "sticker",
        url: seedStarburst.dataUrl,
        mimeType: "image/svg+xml",
        widthPx: 600,
        heightPx: 600,
        position: { left: 192, top: 180, scaleX: 0.42, scaleY: 0.42, angle: 0 },
      },
      {
        id: "ast-104",
        name: "Back Subtext",
        side: "back",
        type: "text",
        widthPx: 760,
        heightPx: 90,
        position: { left: 176, top: 320, scaleX: 1, scaleY: 1, angle: 0 },
        textSpec: {
          text: "LOS ANGELES · 2026",
          fontFamily: "Inter",
          fontSize: 16,
          fontWeight: "700",
          fontStyle: "normal",
          fill: "#FFFFFF",
          textAlign: "center",
        },
      },
    ],
    createdAt: "2026-12-20T11:20:00.000Z",
  },
  {
    id: "dsn-seed-002",
    name: "Studio Archive Hoodie",
    userId: "usr-customer-1",
    productId: "prod-hoodie-01",
    garmentType: "hoodie",
    garmentColor: { name: "Washed Ash", hex: "#D4D4D8" },
    size: "XL",
    hasFrontPrint: true,
    hasBackPrint: true,
    unitPrice: 88 + 12 + 14,
    notes: "Align barcode strictly 2.5 inches below hood seam.",
    frontCanvasJSON: JSON.stringify({
      version: "6.5.4",
      objects: [
        {
          type: "i-text",
          text: "FORM // 04",
          left: 196,
          top: 222,
          fontFamily: "Syne",
          fontSize: 22,
          fontWeight: "800",
          fill: "#111111",
          textAlign: "center",
        },
      ],
    }),
    backCanvasJSON: JSON.stringify({
      version: "6.5.4",
      objects: [
        {
          type: "image",
          left: 195,
          top: 185,
          scaleX: 0.44,
          scaleY: 0.44,
          angle: 0,
          name: "wireframe-globe.svg",
        },
        {
          type: "image",
          left: 182,
          top: 308,
          scaleX: 0.45,
          scaleY: 0.45,
          angle: 0,
          name: "industrial-barcode.svg",
        },
      ],
    }),
    frontPreviewUrl: makeCompositePreview(
      "hoodie",
      "#D4D4D8",
      "front",
      `<text x="250" y="242" font-family="Arial Black, sans-serif" font-weight="900" font-size="20" letter-spacing="2" fill="#111111" text-anchor="middle">FORM // 04</text>
       <rect x="200" y="250" width="100" height="4" fill="#2563EB"/>`
    ),
    backPreviewUrl: makeCompositePreview(
      "hoodie",
      "#D4D4D8",
      "back",
      `<image href="${seedGlobe.dataUrl}" x="195" y="182" width="110" height="110"/>
       <image href="${seedBarcode.dataUrl}" x="180" y="302" width="140" height="60"/>`
    ),
    rawAssets: [
      {
        id: "ast-201",
        name: "Chest Wordmark",
        side: "front",
        type: "text",
        widthPx: 620,
        heightPx: 110,
        position: { left: 196, top: 222, scaleX: 1, scaleY: 1, angle: 0 },
        textSpec: {
          text: "FORM // 04",
          fontFamily: "Syne",
          fontSize: 22,
          fontWeight: "800",
          fontStyle: "normal",
          fill: "#111111",
          textAlign: "center",
        },
      },
      {
        id: "ast-202",
        name: "wireframe-globe.svg",
        side: "back",
        type: "sticker",
        url: seedGlobe.dataUrl,
        mimeType: "image/svg+xml",
        widthPx: 600,
        heightPx: 600,
        position: { left: 195, top: 182, scaleX: 0.44, scaleY: 0.44, angle: 0 },
      },
      {
        id: "ast-203",
        name: "industrial-barcode.svg",
        side: "back",
        type: "sticker",
        url: seedBarcode.dataUrl,
        mimeType: "image/svg+xml",
        widthPx: 750,
        heightPx: 325,
        position: { left: 180, top: 302, scaleX: 0.45, scaleY: 0.45, angle: 0 },
      },
    ],
    createdAt: "2026-12-22T09:15:00.000Z",
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: "ord-1042",
    orderNumber: "KNTK-1042",
    userId: "usr-customer-1",
    customerName: "Maya Lin",
    customerEmail: "maya@customer.demo",
    shippingAddress: "742 Arts District Way, Apt 4B, Los Angeles, CA 90013",
    orderType: "Custom Print",
    status: "In Printing",
    notes: "Please use matte white discharge ink on back barcode so it breathes well.",
    items: [
      {
        id: "item-1",
        productId: "prod-tee-01",
        title: "Night Vision Tour Tee (Custom)",
        type: "tshirt",
        color: { name: "Obsidian", hex: "#141414" },
        size: "L",
        quantity: 2,
        unitPrice: 68,
        isCustom: true,
        customDesignId: "dsn-seed-001",
        customDesign: SEED_CUSTOM_DESIGNS[0],
      },
    ],
    totalAmount: 136,
    createdAt: "2026-12-21T14:30:00.000Z",
    updatedAt: "2026-12-22T18:10:00.000Z",
  },
  {
    id: "ord-1043",
    orderNumber: "KNTK-1043",
    userId: "usr-customer-1",
    customerName: "Maya Lin",
    customerEmail: "maya@customer.demo",
    shippingAddress: "742 Arts District Way, Apt 4B, Los Angeles, CA 90013",
    orderType: "Custom Print",
    status: "Pending",
    notes: "Align barcode strictly 2.5 inches below hood seam.",
    items: [
      {
        id: "item-2",
        productId: "prod-hoodie-01",
        title: "Studio Archive Hoodie (Custom)",
        type: "hoodie",
        color: { name: "Washed Ash", hex: "#D4D4D8" },
        size: "XL",
        quantity: 1,
        unitPrice: 114,
        isCustom: true,
        customDesignId: "dsn-seed-002",
        customDesign: SEED_CUSTOM_DESIGNS[1],
      },
    ],
    totalAmount: 114,
    createdAt: "2026-12-22T16:45:00.000Z",
    updatedAt: "2026-12-22T16:45:00.000Z",
  },
  {
    id: "ord-1039",
    orderNumber: "KNTK-1039",
    userId: "usr-customer-1",
    customerName: "Maya Lin",
    customerEmail: "maya@customer.demo",
    shippingAddress: "742 Arts District Way, Apt 4B, Los Angeles, CA 90013",
    orderType: "Standard Stock",
    status: "Shipped",
    trackingNumber: "1Z999AA10123456784",
    items: [
      {
        id: "item-3",
        productId: "prod-cap-01",
        title: "Structured 6-Panel Twill Cap",
        type: "cap",
        color: { name: "Obsidian", hex: "#141414" },
        size: "OS",
        quantity: 1,
        unitPrice: 32,
        isCustom: false,
      },
      {
        id: "item-4",
        productId: "prod-tote-01",
        title: "14 oz Heavy Canvas Carryall Tote",
        type: "tote",
        color: { name: "Raw Ecru", hex: "#EDE8DD" },
        size: "OS",
        quantity: 1,
        unitPrice: 28,
        isCustom: false,
      },
    ],
    totalAmount: 60,
    createdAt: "2026-12-16T08:12:00.000Z",
    updatedAt: "2026-12-18T11:00:00.000Z",
  },
];

export function createSeedSnapshot(): StoreSnapshot {
  return {
    users: structuredClone(SEED_USERS),
    products: structuredClone(SEED_PRODUCTS),
    customDesigns: structuredClone(SEED_CUSTOM_DESIGNS),
    orders: structuredClone(SEED_ORDERS),
  };
}
