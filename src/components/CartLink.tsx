"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartLink() {
  const { totalItems } = useCart();

  return (
    <Link href="/cart" className="relative hover:text-green-700">
      Cart
      {totalItems > 0 && (
        <span className="ml-1 rounded-full bg-green-600 px-2 py-0.5 text-xs font-bold text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}