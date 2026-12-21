import StoreCard from "@/components/StoreCard";
import { sampleStores } from "@/lib/sample-data";

export default function StoresPage() {
  const stores = [...sampleStores].sort((a, b) => a.distanceKm - b.distanceKm);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-green-700">Nearby Supermarkets</h1>
      <p className="mt-2 text-gray-600">
        {stores.length} supermarkets found. Choose one to start shopping.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <StoreCard key={store.id} store={store} />
        ))}
      </div>
    </div>
  );
}