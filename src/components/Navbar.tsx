import Link from "next/link";
import CartLink from "@/components/CartLink";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-green-700">
          QuickCart
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/stores" className="hover:text-green-700">
            Supermarkets
          </Link>
          <CartLink />
          <Link href="/login" className="hover:text-green-700">
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}