import { createSeedSnapshot } from "./seed";
import type { CustomDesign, Order, OrderStatus, Product, StoreSnapshot } from "./types";

const globalForStore = globalThis as unknown as {
  __kinetikStore?: StoreSnapshot;
};

export function getServerStore(): StoreSnapshot {
  if (!globalForStore.__kinetikStore) {
    globalForStore.__kinetikStore = createSeedSnapshot();
  }
  return globalForStore.__kinetikStore;
}

export function resetServerStore(): StoreSnapshot {
  globalForStore.__kinetikStore = createSeedSnapshot();
  return globalForStore.__kinetikStore;
}

export function addOrUpdateProduct(product: Product): Product[] {
  const store = getServerStore();
  const idx = store.products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    store.products[idx] = product;
  } else {
    store.products.unshift(product);
  }
  return store.products;
}

export function saveCustomDesign(design: CustomDesign): CustomDesign[] {
  const store = getServerStore();
  const idx = store.customDesigns.findIndex((d) => d.id === design.id);
  if (idx >= 0) {
    store.customDesigns[idx] = design;
  } else {
    store.customDesigns.unshift(design);
  }
  return store.customDesigns;
}

export function createOrder(order: Order): Order[] {
  const store = getServerStore();
  store.orders.unshift(order);
  return store.orders;
}

export function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  trackingNumber?: string
): Order | null {
  const store = getServerStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) return null;
  order.status = status;
  if (trackingNumber !== undefined) {
    order.trackingNumber = trackingNumber;
  }
  order.updatedAt = new Date().toISOString();
  return order;
}
