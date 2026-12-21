export type OrderStatus =
  | "New"
  | "Accepted"
  | "Packing"
  | "Ready"
  | "Collected"
  | "Rejected";

export type Order = {
  id: string;
  customer: string;
  itemCount: number;
  total: number;
  pickupTime: string;
  status: OrderStatus;
};

export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorderLevel: number;
};

// Fake data for building the UI. Replaced by real database data in Phase 4.
export const sampleOrders: Order[] = [
  { id: "QC-1001", customer: "Arun K", itemCount: 5, total: 482, pickupTime: "5:30 PM", status: "New" },
  { id: "QC-1002", customer: "Meena S", itemCount: 3, total: 215, pickupTime: "6:00 PM", status: "New" },
  { id: "QC-1003", customer: "Ravi P", itemCount: 8, total: 940, pickupTime: "6:15 PM", status: "Accepted" },
  { id: "QC-1004", customer: "Divya R", itemCount: 2, total: 98, pickupTime: "4:45 PM", status: "Packing" },
  { id: "QC-1005", customer: "Karthik M", itemCount: 6, total: 560, pickupTime: "4:00 PM", status: "Ready" },
  { id: "QC-1006", customer: "Lakshmi N", itemCount: 4, total: 330, pickupTime: "11:30 AM", status: "Collected" },
];

export const sampleInventory: InventoryItem[] = [
  { id: "p1", name: "Sona Masoori Rice", category: "Rice & Grains", price: 62, stock: 120, reorderLevel: 30 },
  { id: "p2", name: "Basmati Rice", category: "Rice & Grains", price: 120, stock: 18, reorderLevel: 25 },
  { id: "p3", name: "Toor Dal", category: "Rice & Grains", price: 145, stock: 0, reorderLevel: 20 },
  { id: "p4", name: "Sunflower Oil", category: "Cooking Oil", price: 135, stock: 64, reorderLevel: 20 },
  { id: "p5", name: "Full Cream Milk", category: "Dairy", price: 33, stock: 9, reorderLevel: 40 },
  { id: "p6", name: "Sugar-Free Biscuits", category: "Snacks", price: 45, stock: 52, reorderLevel: 15 },
  { id: "p7", name: "Tea Powder", category: "Beverages", price: 110, stock: 40, reorderLevel: 15 },
  { id: "p8", name: "Oats", category: "Breakfast", price: 95, stock: 27, reorderLevel: 10 },
];

export const statusColor: Record<OrderStatus, "green" | "red" | "gray" | "yellow"> = {
  New: "yellow",
  Accepted: "gray",
  Packing: "gray",
  Ready: "green",
  Collected: "green",
  Rejected: "red",
};
