export type UserRole = "customer" | "producer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarInitials: string;
  password?: string;
}

export type GarmentType = "tshirt" | "hoodie" | "longsleeve" | "tote" | "cap";

export interface ColorOption {
  name: string;
  hex: string;
}

export type ProductSize = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "OS";

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  type: GarmentType;
  basePrice: number;
  customBasePrice?: number;
  colors: ColorOption[];
  sizes: ProductSize[];
  stock: Record<string, number>;
  isCustomizable: boolean;
  badge?: string;
  gsm?: string;
  description: string;
  featured?: boolean;
}

export interface RawAsset {
  id: string;
  name: string;
  side: "front" | "back";
  type: "upload" | "sticker" | "text";
  url?: string;
  mimeType?: string;
  widthPx: number;
  heightPx: number;
  position: {
    left: number;
    top: number;
    scaleX: number;
    scaleY: number;
    angle: number;
  };
  textSpec?: {
    text: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: string;
    fontStyle: string;
    fill: string;
    textAlign: string;
  };
}

export interface CustomDesign {
  id: string;
  name: string;
  userId: string;
  productId: string;
  garmentType: GarmentType;
  garmentColor: ColorOption;
  size: ProductSize;
  frontCanvasJSON: string | null;
  backCanvasJSON: string | null;
  frontPreviewUrl: string | null;
  backPreviewUrl: string | null;
  rawAssets: RawAsset[];
  hasFrontPrint: boolean;
  hasBackPrint: boolean;
  hasSleevePrint?: boolean;
  unitPrice: number;
  notes?: string;
  createdAt: string;
}

export type OrderStatus =
  | "Pending"
  | "In Printing"
  | "Quality Check"
  | "Packaged"
  | "Shipped";

export type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  type: GarmentType;
  color: ColorOption;
  size: ProductSize;
  quantity: number;
  unitPrice: number;
  isCustom: boolean;
  customDesignId?: string;
  customDesign?: CustomDesign;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  city?: string;
  state?: string;
  pincode?: string;
  paymentMethod?: PaymentMethod;
  upiId?: string;
  shippingFee?: number;
  codFee?: number;
  gstAmount?: number;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  trackingNumber?: string;
  notes?: string;
  orderType: "Custom Print" | "Standard Stock";
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  type: GarmentType;
  color: ColorOption;
  size: ProductSize;
  quantity: number;
  unitPrice: number;
  isCustom: boolean;
  customDesign?: CustomDesign;
}

export interface StoreSnapshot {
  users: User[];
  products: Product[];
  customDesigns: CustomDesign[];
  orders: Order[];
}
