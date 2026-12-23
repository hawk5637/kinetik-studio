/**
 * Indian Commerce & INR Localization Helpers
 */

export const INDIAN_STATES = [
  "Tamil Nadu",
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Telangana",
  "Kerala",
  "Gujarat",
  "West Bengal",
  "Rajasthan",
  "Uttar Pradesh",
  "Punjab",
  "Haryana",
  "Madhya Pradesh",
  "Andhra Pradesh",
  "Odisha",
  "Assam",
  "Goa",
  "Bihar",
  "Jharkhand",
  "Chhattisgarh",
] as const;

export const WAREHOUSE_STATE = "Tamil Nadu";
export const FREE_SHIPPING_THRESHOLD = 999;
export const FLAT_SHIPPING_FEE = 79;
export const COD_HANDLING_FEE = 49;
export const GST_RATE = 0.12; // 12% GST on apparel

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format number in Indian numbering system, e.g., 14999 → ₹14,999 */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export interface PincodeEstimate {
  valid: boolean;
  serviceable: boolean;
  eta: string;
  courier: string;
  codAvailable: boolean;
  regionHint?: string;
}

export function checkIndianPincode(pincode: string): PincodeEstimate {
  const clean = pincode.replace(/\D/g, "");
  if (clean.length !== 6) {
    return {
      valid: false,
      serviceable: false,
      eta: "",
      courier: "",
      codAvailable: false,
    };
  }

  const first = clean[0];
  if (first === "0" || first === "9") {
    return {
      valid: true,
      serviceable: false,
      eta: "Not serviceable",
      courier: "",
      codAvailable: false,
    };
  }

  if (first === "6") {
    return {
      valid: true,
      serviceable: true,
      eta: "2–3 business days",
      courier: "Delhivery Express / BlueDart",
      codAvailable: true,
      regionHint: "South Hub (Chennai Dispatch)",
    };
  }
  if (first === "5" || first === "4") {
    return {
      valid: true,
      serviceable: true,
      eta: "3–5 business days",
      courier: "BlueDart Air / Delhivery",
      codAvailable: true,
      regionHint: "West / South Metro Lane",
    };
  }
  if (first === "1" || first === "2" || first === "3") {
    return {
      valid: true,
      serviceable: true,
      eta: "4–6 business days",
      courier: "Delhivery / BlueDart",
      codAvailable: true,
      regionHint: "North / NCR Corridor",
    };
  }
  return {
    valid: true,
    serviceable: true,
    eta: "5–7 business days",
    courier: "Delhivery Surface / Xpressbees",
    codAvailable: true,
    regionHint: "East & Extended Network",
  };
}

export interface IndianPriceBreakdown {
  subtotal: number;
  shipping: number;
  codFee: number;
  taxableValue: number;
  gstTotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  isIntraState: boolean;
  grandTotal: number;
  amountToFreeShipping: number;
}

/**
 * Computes GST-inclusive breakdown (12% GST) for Indian apparel orders.
 * Intra-state (Tamil Nadu) splits into CGST 6% + SGST 6%; inter-state uses IGST 12%.
 */
export function calculateIndianTotals(
  subtotal: number,
  options: { state?: string; paymentMethod?: string } = {}
): IndianPriceBreakdown {
  const shipping =
    subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const codFee = options.paymentMethod === "cod" ? COD_HANDLING_FEE : 0;
  const preTotal = subtotal + shipping + codFee;

  // Tax-inclusive extraction for transparent D2C invoice breakdown
  const taxableValue = Math.round(subtotal / (1 + GST_RATE));
  const gstTotal = Math.max(0, subtotal - taxableValue);
  const isIntraState = (options.state ?? WAREHOUSE_STATE) === WAREHOUSE_STATE;
  const cgst = isIntraState ? Math.round(gstTotal / 2) : 0;
  const sgst = isIntraState ? gstTotal - cgst : 0;
  const igst = isIntraState ? 0 : gstTotal;

  return {
    subtotal,
    shipping,
    codFee,
    taxableValue,
    gstTotal,
    cgst,
    sgst,
    igst,
    isIntraState,
    grandTotal: preTotal,
    amountToFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
}
