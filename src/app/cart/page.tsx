"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    storeId,
    storeName,
    totalItems,
    totalPrice,
    increase,
    decrease,
    removeItem,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-green-700">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">
          Pick a supermarket and add some groceries.
        </p>
        <Link
          href="/stores"
          className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
        >
          Browse Supermarkets
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-green-700">Your Cart</h1>
      <p className="mt-1 text-gray-600">
        Ordering from{" "}
        <Link
          href={`/stores/${storeId}`}
          className="font-semibold text-green-700 hover:underline"
        >
          {storeName}
        </Link>
      </p>

      <ul className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {items.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-gray-500">
                {product.unit} · ₹{product.price} each
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decrease(product.id)}
                className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200"
                aria-label={`Decrease ${product.name}`}
              >
                −
              </button>
              <span className="w-6 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => increase(product.id)}
                className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200"
                aria-label={`Increase ${product.name}`}
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-4">
              <p className="w-20 text-right font-bold text-green-700">
                ₹{product.price * quantity}
              </p>
              <button
                onClick={() => removeItem(product.id)}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl bg-green-50 p-5">
        <div className="flex justify-between text-sm text-gray-700">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>
        <div className="mt-2 flex justify-between text-xl font-bold">
          <span>Total</span>
          <span className="text-green-700">₹{totalPrice}</span>
        </div>

        <button
          disabled
          className="mt-4 w-full cursor-not-allowed rounded-lg bg-gray-300 py-3 font-semibold text-white"
        >
          Checkout (coming in Phase 6)
        </button>
        <button
          onClick={clearCart}
          className="mt-3 w-full text-sm text-red-600 hover:underline"
        >
          Clear cart
        </button>
      </div>
    </div>
  );
}
