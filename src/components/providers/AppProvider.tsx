"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createSeedSnapshot } from "@/lib/seed";
import { calculateIndianTotals } from "@/lib/commerce";
import type {
  CartItem,
  ColorOption,
  CustomDesign,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductSize,
  User,
  UserRole,
} from "@/lib/types";

interface ToastMessage {
  id: string;
  message: string;
  tone: "default" | "accent" | "error";
}

interface AppContextValue {
  hydrated: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;

  // Auth
  users: User[];
  currentUser: User | null;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  loginAsRole: (role: UserRole) => void;
  loginWithEmail: (email: string) => boolean;
  registerCustomer: (name: string, email: string) => void;
  logout: () => void;

  // Catalog & Data
  products: Product[];
  customDesigns: CustomDesign[];
  orders: Order[];
  upsertProduct: (product: Product) => Promise<void>;
  saveDesign: (design: CustomDesign) => Promise<void>;
  updateOrder: (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string
  ) => Promise<void>;

  // Cart & Checkout
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: {
    product: Product;
    color: ColorOption;
    size: ProductSize;
    quantity?: number;
  }) => void;
  addCustomDesignToCart: (design: CustomDesign, quantity?: number) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  placeOrder: (details: {
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
    city?: string;
    state?: string;
    pincode?: string;
    paymentMethod?: PaymentMethod;
    upiId?: string;
    notes?: string;
  }) => Promise<Order>;

  // Feedback
  notify: (message: string, tone?: "default" | "accent" | "error") => void;
}

const STORAGE_KEY = "kinetik_state_v2_inr";
const THEME_KEY = "kinetik_theme_v1";

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [darkMode, setDarkModeState] = useState(false);

  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [customDesigns, setCustomDesigns] = useState<CustomDesign[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback(
    (message: string, tone: "default" | "accent" | "error" = "default") => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  // Hydrate theme + state from localStorage & API
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark") {
      setDarkModeState(true);
      document.documentElement.classList.add("dark");
    }

    const seed = createSeedSnapshot();
    let localLoaded = false;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setUsers(parsed.users?.length ? parsed.users : seed.users);
        setCurrentUser(parsed.currentUser ?? null);
        setProducts(parsed.products?.length ? parsed.products : seed.products);
        setCustomDesigns(
          parsed.customDesigns?.length ? parsed.customDesigns : seed.customDesigns
        );
        setOrders(parsed.orders?.length ? parsed.orders : seed.orders);
        setCart(parsed.cart ?? []);
        localLoaded = true;
      }
    } catch {
      // Fallback to seed below
    }

    if (!localLoaded) {
      setUsers(seed.users);
      setProducts(seed.products);
      setCustomDesigns(seed.customDesigns);
      setOrders(seed.orders);
      fetch("/api/store")
        .then((r) => (r.ok ? r.json() : null))
        .then((snap) => {
          if (!snap) return;
          if (snap.users?.length) setUsers(snap.users);
          if (snap.products?.length) setProducts(snap.products);
          if (snap.customDesigns?.length) setCustomDesigns(snap.customDesigns);
          if (snap.orders?.length) setOrders(snap.orders);
        })
        .catch(() => {});
    }

    setHydrated(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          users,
          currentUser,
          products,
          customDesigns,
          orders,
          cart,
        })
      );
    } catch {
      // Storage quota guard for very large uploaded PNGs
    }
  }, [hydrated, users, currentUser, products, customDesigns, orders, cart]);

  const setDarkMode = useCallback((value: boolean) => {
    setDarkModeState(value);
    localStorage.setItem(THEME_KEY, value ? "dark" : "light");
    if (value) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode, setDarkMode]);

  const loginAsRole = useCallback(
    (role: UserRole) => {
      const target = users.find((u) => u.role === role);
      if (target) {
        setCurrentUser(target);
        setAuthModalOpen(false);
        notify(
          role === "producer"
            ? `Signed in to Producer Ops as ${target.name}`
            : `Welcome back, ${target.name}`,
          "accent"
        );
      }
    },
    [users, notify]
  );

  const loginWithEmail = useCallback(
    (email: string) => {
      const match = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!match) return false;
      setCurrentUser(match);
      setAuthModalOpen(false);
      notify(`Signed in as ${match.name}`, "accent");
      return true;
    },
    [users, notify]
  );

  const registerCustomer = useCallback(
    (name: string, email: string) => {
      const initials = name
        .trim()
        .split(/\s+/)
        .map((p) => p[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: "customer",
        avatarInitials: initials || "CU",
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      setAuthModalOpen(false);
      notify(`Account created for ${newUser.name}`, "accent");
    },
    [notify]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    notify("Signed out");
  }, [notify]);

  const upsertProduct = useCallback(
    async (product: Product) => {
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === product.id);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = product;
          return copy;
        }
        return [product, ...prev];
      });
      try {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
      } catch {
        // Offline / client state already updated
      }
      notify(`Saved "${product.title}"`, "accent");
    },
    [notify]
  );

  const saveDesign = useCallback(async (design: CustomDesign) => {
    setCustomDesigns((prev) => {
      const idx = prev.findIndex((d) => d.id === design.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = design;
        return copy;
      }
      return [design, ...prev];
    });
    try {
      await fetch("/api/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(design),
      });
    } catch {
      // Client state preserved
    }
  }, []);

  const updateOrder = useCallback(
    async (orderId: string, status: OrderStatus, trackingNumber?: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                trackingNumber:
                  trackingNumber !== undefined ? trackingNumber : o.trackingNumber,
                updatedAt: new Date().toISOString(),
              }
            : o
        )
      );
      try {
        await fetch("/api/orders", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, status, trackingNumber }),
        });
      } catch {
        // Client state updated
      }
      notify(`Order updated → ${status}`, "accent");
    },
    [notify]
  );

  const addToCart = useCallback(
    ({
      product,
      color,
      size,
      quantity = 1,
    }: {
      product: Product;
      color: ColorOption;
      size: ProductSize;
      quantity?: number;
    }) => {
      setCart((prev) => {
        const key = `${product.id}-${color.name}-${size}`;
        const existing = prev.find((c) => c.id === key && !c.isCustom);
        if (existing) {
          return prev.map((c) =>
            c.id === key ? { ...c, quantity: c.quantity + quantity } : c
          );
        }
        return [
          ...prev,
          {
            id: key,
            productId: product.id,
            title: product.title,
            type: product.type,
            color,
            size,
            quantity,
            unitPrice: product.basePrice,
            isCustom: false,
          },
        ];
      });
      setCartOpen(true);
      notify(`Added ${product.title} (${size}) to bag`);
    },
    [notify]
  );

  const addCustomDesignToCart = useCallback(
    (design: CustomDesign, quantity = 1) => {
      const cartItem: CartItem = {
        id: `custom-${design.id}-${Date.now()}`,
        productId: design.productId,
        title: `${design.name} (Custom)`,
        type: design.garmentType,
        color: design.garmentColor,
        size: design.size,
        quantity,
        unitPrice: design.unitPrice,
        isCustom: true,
        customDesign: design,
      };
      setCart((prev) => [...prev, cartItem]);
      setCartOpen(true);
      notify(`Saved "${design.name}" & added to bag`, "accent");
    },
    [notify]
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === cartItemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== cartItemId));
  }, []);

  const placeOrder = useCallback(
    async ({
      customerName,
      customerEmail,
      shippingAddress,
      city,
      state,
      pincode,
      paymentMethod = "upi",
      upiId,
      notes,
    }: {
      customerName: string;
      customerEmail: string;
      shippingAddress: string;
      city?: string;
      state?: string;
      pincode?: string;
      paymentMethod?: PaymentMethod;
      upiId?: string;
      notes?: string;
    }): Promise<Order> => {
      const hasCustom = cart.some((item) => item.isCustom);
      const subtotal = cart.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );
      const totals = calculateIndianTotals(subtotal, { state, paymentMethod });
      const seq = 1044 + orders.length;
      const now = new Date().toISOString();
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `KNTK-${seq}`,
        userId: currentUser?.id ?? "usr-customer-1",
        customerName,
        customerEmail,
        shippingAddress,
        city,
        state,
        pincode,
        paymentMethod,
        upiId,
        shippingFee: totals.shipping,
        codFee: totals.codFee,
        gstAmount: totals.gstTotal,
        notes,
        orderType: hasCustom ? "Custom Print" : "Standard Stock",
        status: "Pending",
        items: cart.map((item) => ({
          id: `oi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          productId: item.productId,
          title: item.title,
          type: item.type,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          isCustom: item.isCustom,
          customDesignId: item.customDesign?.id,
          customDesign: item.customDesign,
        })),
        totalAmount: totals.grandTotal,
        createdAt: now,
        updatedAt: now,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setCartOpen(false);
      try {
        await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newOrder),
        });
      } catch {
        // Already in client state
      }
      notify(`Order ${newOrder.orderNumber} sent to production!`, "accent");
      return newOrder;
    },
    [cart, orders.length, currentUser, notify]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  return (
    <AppContext.Provider
      value={{
        hydrated,
        darkMode,
        toggleDarkMode,
        setDarkMode,
        users,
        currentUser,
        authModalOpen,
        setAuthModalOpen,
        loginAsRole,
        loginWithEmail,
        registerCustomer,
        logout,
        products,
        customDesigns,
        orders,
        upsertProduct,
        saveDesign,
        updateOrder,
        cart,
        cartOpen,
        setCartOpen,
        cartCount,
        cartSubtotal,
        addToCart,
        addCustomDesignToCart,
        updateCartQuantity,
        removeCartItem,
        placeOrder,
        notify,
      }}
    >
      {children}

      {/* Floating Toasts */}
      <div className="fixed bottom-20 md:bottom-6 right-4 z-[90] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide shadow-lg border animate-fade-up ${
              toast.tone === "accent"
                ? "bg-[#CCFF00] text-[#111111] border-[#111111]/10"
                : toast.tone === "error"
                ? "bg-red-600 text-white border-red-700"
                : "bg-[#111111] text-white dark:bg-white dark:text-[#111111] border-white/10"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
