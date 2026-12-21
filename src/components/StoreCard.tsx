import Link from "next/link";
import Badge from "@/components/Badge";
import type { Store } from "@/lib/sample-data";

export default function StoreCard({ store }: { store: Store }) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{store.name}</h3>
        <Badge color={store.isOpen ? "green" : "red"}>
          {store.isOpen ? "Open" : "Closed"}
        </Badge>
      </div>

      <p className="mt-1 text-sm text-gray-600">{store.area}</p>

      <div className="mt-4 space-y-1 text-sm text-gray-700">
        <p>{store.distanceKm} km away</p>
        <p>
          {store.opensAt} to {store.closesAt}
        </p>
        <p>
          {store.isOpen
            ? `${store.pickupSlotsLeft} pickup slots left today`
            : "Not taking orders now"}
        </p>
      </div>

      <Link
        href={`/stores/${store.id}`}
        className="mt-5 rounded-lg bg-green-600 py-2 text-center font-semibold text-white hover:bg-green-700"
      >
        View Store
      </Link>
    </div>
  );
}