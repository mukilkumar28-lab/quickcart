import Badge from "@/components/Badge";
import StoreStatusButtons from "@/components/StoreStatusButtons";
import { createClient } from "@/lib/supabase/server";
import {
  storeStatusColor,
  storeStatusLabel,
  type StoreStatus,
} from "@/lib/store-status";

type OwnerProfile = { full_name: string };

type StoreRow = {
  id: string;
  name: string;
  area: string;
  status: StoreStatus;
  created_at: string;
  supermarket_staff: {
    staff_role: string;
    profiles: OwnerProfile | OwnerProfile[] | null;
  }[];
};

function ownerName(store: StoreRow) {
  const link = store.supermarket_staff?.find((s) => s.staff_role === "owner");
  const profile = Array.isArray(link?.profiles) ? link?.profiles[0] : link?.profiles;
  return profile?.full_name ?? "Unknown";
}

export default async function AdminStoresPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("supermarkets")
    .select(
      "id, name, area, status, created_at, supermarket_staff(staff_role, profiles(full_name))"
    )
    .order("created_at", { ascending: false });

  const stores = (data ?? []) as unknown as StoreRow[];

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Supermarkets</h1>
      <p className="mt-1 text-gray-600">
        Approve new stores and suspend rule breakers.
      </p>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Could not load stores: {error.message}
        </p>
      )}

      {stores.length === 0 && !error ? (
        <p className="mt-6 text-gray-500">No stores yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Store</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Area</th>
                <th className="px-4 py-3 font-medium">Applied</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stores.map((store) => (
                <tr key={store.id}>
                  <td className="px-4 py-3 font-medium">{store.name}</td>
                  <td className="px-4 py-3">{ownerName(store)}</td>
                  <td className="px-4 py-3">{store.area}</td>
                  <td className="px-4 py-3">
                    {new Date(store.created_at).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <Badge color={storeStatusColor[store.status]}>
                      {storeStatusLabel[store.status]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <StoreStatusButtons storeId={store.id} status={store.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
