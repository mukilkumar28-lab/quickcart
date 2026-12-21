import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import ProductBrowser from "@/components/ProductBrowser";
import { sampleStores } from "@/lib/sample-data";
import { getProductsForStore } from "@/lib/sample-products";

export default async function StoreDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const store = sampleStores.find((s) => s.id === id);
  if (!store) {
    notFound();
  }

  const products = getProductsForStore(store.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/stores" className="text-sm text-green-700 hover:underline">
        ← Back to supermarkets
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold text-green-700">{store.name}</h1>
        <Badge color={store.isOpen ? "green" : "red"}>
          {store.isOpen ? "Open" : "Closed"}
        </Badge>
      </div>
      <p className="mt-1 text-gray-600">
        {store.area} · {store.distanceKm} km away · {store.opensAt} to{" "}
        {store.closesAt}
      </p>

      <div className="mt-8">
        <ProductBrowser
          products={products}
          storeId={store.id}
          storeName={store.name}
        />
      </div>
    </div>
  );
}