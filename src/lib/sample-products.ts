export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  inStock: boolean;
};

const catalog: Product[] = [
  { id: "p1", name: "Sona Masoori Rice", category: "Rice & Grains", price: 62, unit: "1 kg", inStock: true },
  { id: "p2", name: "Basmati Rice", category: "Rice & Grains", price: 120, unit: "1 kg", inStock: true },
  { id: "p3", name: "Toor Dal", category: "Rice & Grains", price: 145, unit: "1 kg", inStock: false },
  { id: "p4", name: "Sunflower Oil", category: "Cooking Oil", price: 135, unit: "1 L", inStock: true },
  { id: "p5", name: "Gingelly Oil", category: "Cooking Oil", price: 380, unit: "1 L", inStock: true },
  { id: "p6", name: "Full Cream Milk", category: "Dairy", price: 33, unit: "500 ml", inStock: true },
  { id: "p7", name: "Curd", category: "Dairy", price: 30, unit: "400 g", inStock: true },
  { id: "p8", name: "Sugar-Free Biscuits", category: "Snacks", price: 45, unit: "200 g", inStock: true },
  { id: "p9", name: "Potato Chips", category: "Snacks", price: 20, unit: "50 g", inStock: true },
  { id: "p10", name: "Tea Powder", category: "Beverages", price: 110, unit: "250 g", inStock: true },
  { id: "p11", name: "Filter Coffee Powder", category: "Beverages", price: 160, unit: "200 g", inStock: false },
  { id: "p12", name: "Oats", category: "Breakfast", price: 95, unit: "500 g", inStock: true },
];

// For now every store sells the same catalog.
// In Phase 4, each store will have its own products from the database.
export function getProductsForStore(storeId: string): Product[] {
  void storeId;
  return catalog;
}