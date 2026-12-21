import Badge from "@/components/Badge";
import StatCard from "@/components/StatCard";
import { sampleInventory, sampleOrders, statusColor } from "@/lib/sample-owner";

export default function OwnerOverviewPage() {
  const validOrders = sampleOrders.filter((o) => o.status !== "Rejected");
  const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
  const pending = sampleOrders.filter(
    (o) => o.status === "New" || o.status === "Accepted" || o.status === "Packing"
  ).length;
  const lowStock = sampleInventory.filter(
    (item) => item.stock <= item.reorderLevel
  ).length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Overview</h1>
      <p className="mt-1 text-gray-600">Fresh Basket Mart · today</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Orders today" value={sampleOrders.length} />
        <StatCard label="Revenue today" value={`₹${revenue}`} />
        <StatCard label="Orders to prepare" value={pending} hint="New, accepted or packing" />
        <StatCard label="Low-stock items" value={lowStock} hint="At or below reorder level" />
      </div>

      <h2 className="mt-10 text-xl font-semibold">Recent orders</h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Pickup</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sampleOrders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-3 font-medium">{order.id}</td>
                <td className="px-4 py-3">{order.customer}</td>
                <td className="px-4 py-3">{order.pickupTime}</td>
                <td className="px-4 py-3">₹{order.total}</td>
                <td className="px-4 py-3">
                  <Badge color={statusColor[order.status]}>{order.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}