"use client";

import { createContext, useContext, useState } from "react";
import type { Product } from "@/lib/sample-products";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  storeId: string | null;
  storeName: string | null;
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product, storeId: string, storeName: string) => void;
  increase: (productId: string) => void;
  decrease: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [storeName, setStoreName] = useState<string | null>(null);

  function addItem(product: Product, newStoreId: string, newStoreName: string) {
    // Cart already has items from a different store
    if (items.length > 0 && storeId && storeId !== newStoreId) {
      const ok = window.confirm(
        `Your cart has items from ${storeName}. Start a new cart with ${newStoreName}?`
      );
      if (!ok) return;
      setItems([{ product, quantity: 1 }]);
      setStoreId(newStoreId);
      setStoreName(newStoreName);
      return;
    }

    setStoreId(newStoreId);
    setStoreName(newStoreName);
    setItems((previous) => {
      const existing = previous.find((item) => item.product.id === product.id);
      if (existing) {
        return previous.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...previous, { product, quantity: 1 }];
    });
  }

  function increase(productId: string) {
    setItems((previous) =>
      previous.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decrease(productId: string) {
    setItems((previous) =>
      previous
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(productId: string) {
    setItems((previous) =>
      previous.filter((item) => item.product.id !== productId)
    );
  }

  function clearCart() {
    setItems([]);
    setStoreId(null);
    setStoreName(null);
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        storeId,
        storeName,
        totalItems,
        totalPrice,
        addItem,
        increase,
        decrease,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}