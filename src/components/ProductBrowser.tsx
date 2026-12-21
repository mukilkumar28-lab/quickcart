"use client";

import Link from "next/link";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/sample-products";

type ProductBrowserProps = {
  products: Product[];
  storeId: string;
  storeName: string;
};

export default function ProductBrowser({
  products,
  storeId,
  storeName,
}: ProductBrowserProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { addItem, totalItems } = useCart();

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          placeholder="Search products, for example rice"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-green-600 focus:outline-none sm:max-w-sm"
        />
        <Link
          href="/cart"
          className="rounded-lg bg-green-50 px-4 py-2 text-center text-sm font-semibold text-green-800 hover:bg-green-100"
        >
          Items in cart: {totalItems}
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            onClick={() => setCategory(name)}
            className={`rounded-full px-4 py-1 text-sm font-medium ${
              category === name
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="mt-10 text-center text-gray-500">
          No products found. Try a different search.
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={() => addItem(product, storeId, storeName)}
            />
          ))}
        </div>
      )}
    </div>
  );
}