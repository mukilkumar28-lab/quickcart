import Badge from "@/components/Badge";
import StatCard from "@/components/StatCard";
import {
  sampleApplications,
  samplePlatform,
  storeStatusColor,
} from "@/lib/sample-admin";

export default function AdminOverviewPage() {
  const approved = sampleApplications.filter((s) => s.status === "Approved").length;
  const pending = sampleApplications.filter((s) => s.status === "Pending");
  const commission = Math.round(
    samplePlatform.weeklyOrderValue * samplePlatform.commissionRate
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Platform Overview</h1>
      <p className="mt-1 text-gray-600">Sample numbers for now.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Customers" value={samplePlatform.totalCustomers} />
        <StatCard label="Approved stores" value={approved} />
        <StatCard label="Waiting for approval" value={pending.length} />
        <StatCard
          label="Commission this week"
          value={`₹${commission}`}
          hint={`${samplePlatform.commissionRate * 100}% of ₹${samplePlatform.weeklyOrderValue} orders`}
        />
      </div>

      <h2 className="mt-10 text-xl font-semibold">Stores waiting for approval</h2>
      {pending.length === 0 ? (
        <p className="mt-3 text-gray-500">No pending applications.</p>
      ) : (
        <ul className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
          {pending.map((store) => (
            <li
              key={store.id}
              className="flex flex-wrap items-center justify-between gap-2 p-4"
            >
              <div>
                <p className="font-semibold">{store.name}</p>
                <p className="text-sm text-gray-600">
                  {store.ownerName} · {store.area} · applied {store.appliedOn}
                </p>
              </div>
              <Badge color={storeStatusColor[store.status]}>{store.status}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}