import Badge from "@/components/Badge";
import RegisterStoreForm from "@/components/RegisterStoreForm";
import { createClient } from "@/lib/supabase/server";
import {
  storeStatusColor,
  storeStatusLabel,
  storeStatusMessage,
  type StoreStatus,
} from "@/lib/store-status";

type OwnerStore = {
  id: string;
  name: string;
  area: string;
  address: string | null;
  opens_at: string;
  closes_at: string;
  status: StoreStatus;
};

export default async function OwnerStorePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  // Start from the owner's own staff link, so we only get THEIR store.
  const { data: links } = await supabase
    .from("supermarket_staff")
    .select(
      "supermarkets(id, name, area, address, opens_at, closes_at, status)"
    )
    .eq("user_id", user.id)
    .limit(1);

  const raw = links?.[0]?.supermarkets as unknown;
  const store = (Array.isArray(raw) ? raw[0] : raw) as OwnerStore | undefined;

  if (!store) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-green-700">Register your store</h1>
        <p className="mt-1 text-gray-600">
          Tell us about your supermarket. An admin will review it before it goes
          live.
        </p>
        <RegisterStoreForm />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">My Store</h1>

      <div className="mt-6 max-w-lg rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-semibold">{store.name}</h2>
          <Badge color={storeStatusColor[store.status]}>
            {storeStatusLabel[store.status]}
          </Badge>
        </div>

        <dl className="mt-4 space-y-2 text-sm text-gray-700">
          <div>
            <dt className="font-medium">Area</dt>
            <dd>{store.area}</dd>
          </div>
          {store.address && (
            <div>
              <dt className="font-medium">Address</dt>
              <dd>{store.address}</dd>
            </div>
          )}
          <div>
            <dt className="font-medium">Opening hours</dt>
            <dd>
              {store.opens_at.slice(0, 5)} to {store.closes_at.slice(0, 5)}
            </dd>
          </div>
        </dl>

        <p className="mt-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
          {storeStatusMessage[store.status]}
        </p>
      </div>
    </div>
  );
}
