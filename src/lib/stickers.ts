export interface StickerItem {
  id: string;
  label: string;
  category: "Streetwear" | "Badges" | "Geometric" | "Typography";
  svg: string;
  dataUrl: string;
}

function toDataUrl(svg: string): string {
  const encoded =
    typeof window !== "undefined"
      ? window.btoa(unescape(encodeURIComponent(svg)))
      : Buffer.from(svg, "utf-8").toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}

const rawStickers: Omit<StickerItem, "dataUrl">[] = [
  {
    id: "stk-globe",
    label: "Wireframe Globe",
    category: "Geometric",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600">
      <g fill="none" stroke="#111111" stroke-width="6" stroke-linecap="round">
        <circle cx="120" cy="120" r="96"/>
        <ellipse cx="120" cy="120" rx="48" ry="96"/>
        <line x1="24" y1="120" x2="216" y2="120"/>
        <path d="M36 74 Q120 96 204 74"/>
        <path d="M36 166 Q120 144 204 166"/>
        <line x1="120" y1="24" x2="120" y2="216"/>
      </g>
    </svg>`,
  },
  {
    id: "stk-starburst",
    label: "Acid Starburst",
    category: "Streetwear",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600">
      <path d="M120 10 L138 82 L208 48 L156 104 L230 120 L156 136 L208 192 L138 158 L120 230 L102 158 L32 192 L84 136 L10 120 L84 104 L32 48 L102 82 Z" fill="#CCFF00" stroke="#111111" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="120" cy="120" r="18" fill="#111111"/>
    </svg>`,
  },
  {
    id: "stk-badge-01",
    label: "Studio Stamp 01",
    category: "Badges",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140" width="800" height="350">
      <rect x="6" y="6" width="308" height="128" rx="64" fill="#111111"/>
      <rect x="16" y="16" width="288" height="108" rx="54" fill="none" stroke="#CCFF00" stroke-width="4" stroke-dasharray="10 6"/>
      <text x="160" y="64" font-family="Arial, sans-serif" font-weight="900" font-size="26" letter-spacing="5" fill="#CCFF00" text-anchor="middle">LIMITED</text>
      <text x="160" y="98" font-family="Arial, sans-serif" font-weight="700" font-size="20" letter-spacing="7" fill="#FFFFFF" text-anchor="middle">EDITION · 01</text>
    </svg>`,
  },
  {
    id: "stk-barcode",
    label: "Industrial Barcode",
    category: "Typography",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 130" width="750" height="325">
      <rect width="300" height="130" fill="none"/>
      <g fill="#111111">
        <rect x="20" y="16" width="8" height="72"/>
        <rect x="34" y="16" width="4" height="72"/>
        <rect x="44" y="16" width="12" height="72"/>
        <rect x="64" y="16" width="4" height="72"/>
        <rect x="76" y="16" width="6" height="72"/>
        <rect x="90" y="16" width="14" height="72"/>
        <rect x="112" y="16" width="4" height="72"/>
        <rect x="122" y="16" width="8" height="72"/>
        <rect x="138" y="16" width="12" height="72"/>
        <rect x="158" y="16" width="4" height="72"/>
        <rect x="168" y="16" width="8" height="72"/>
        <rect x="184" y="16" width="4" height="72"/>
        <rect x="196" y="16" width="14" height="72"/>
        <rect x="218" y="16" width="6" height="72"/>
        <rect x="232" y="16" width="10" height="72"/>
        <rect x="248" y="16" width="4" height="72"/>
        <rect x="260" y="16" width="10" height="72"/>
        <rect x="276" y="16" width="4" height="72"/>
      </g>
      <text x="150" y="114" font-family="monospace" font-weight="700" font-size="16" letter-spacing="5" fill="#111111" text-anchor="middle">KNTK-2026-0091</text>
    </svg>`,
  },
  {
    id: "stk-bolt",
    label: "Voltage Emblem",
    category: "Streetwear",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 260" width="550" height="650">
      <polygon points="130,10 26,144 106,144 86,250 194,106 114,106" fill="#2563EB" stroke="#111111" stroke-width="8" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: "stk-crosshair",
    label: "Target Grid",
    category: "Geometric",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600">
      <g fill="none" stroke="#111111" stroke-width="6">
        <circle cx="120" cy="120" r="80"/>
        <circle cx="120" cy="120" r="36" stroke-dasharray="10 8"/>
        <line x1="120" y1="12" x2="120" y2="228"/>
        <line x1="12" y1="120" x2="228" y2="120"/>
        <rect x="104" y="104" width="32" height="32" fill="#CCFF00" stroke="#111111" stroke-width="4"/>
      </g>
    </svg>`,
  },
  {
    id: "stk-arch-badge",
    label: "Atelier Seal",
    category: "Badges",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600">
      <circle cx="120" cy="120" r="106" fill="none" stroke="#111111" stroke-width="8"/>
      <circle cx="120" cy="120" r="88" fill="none" stroke="#111111" stroke-width="3"/>
      <text x="120" y="96" font-family="Arial, sans-serif" font-weight="900" font-size="22" letter-spacing="4" fill="#111111" text-anchor="middle">HEAVY</text>
      <text x="120" y="132" font-family="Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="2" fill="#111111" text-anchor="middle">480</text>
      <text x="120" y="160" font-family="Arial, sans-serif" font-weight="700" font-size="16" letter-spacing="5" fill="#111111" text-anchor="middle">GSM CLUB</text>
    </svg>`,
  },
  {
    id: "stk-type-future",
    label: "Form Follows Type",
    category: "Typography",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 160" width="900" height="400">
      <text x="18" y="62" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="52" fill="#111111" letter-spacing="-1">SYSTEMS</text>
      <text x="18" y="116" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="52" fill="none" stroke="#111111" stroke-width="3" letter-spacing="-1">IN MOTION</text>
      <rect x="18" y="132" width="320" height="10" fill="#CCFF00"/>
    </svg>`,
  },
];

export const STICKER_LIBRARY: StickerItem[] = rawStickers.map((s) => ({
  ...s,
  dataUrl: toDataUrl(s.svg),
}));
